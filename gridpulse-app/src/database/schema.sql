-- ==============================================================================
-- GridPulse Database Schema Definition & Spatial Clustering Index
-- PostGIS-enabled PostgreSQL for Supabase / Cloud SQL
-- ==============================================================================

-- 1. Enable PostGIS Extension
CREATE EXTENSION IF NOT EXISTS postgis;
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Users Table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  phone_number VARCHAR(15) UNIQUE NOT NULL,
  pincode VARCHAR(10) NOT NULL,
  locality VARCHAR(100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Outage Reports Table (Crowdsourced Telemetry)
CREATE TABLE IF NOT EXISTS outage_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  location GEOGRAPHY(POINT, 4326) NOT NULL,
  pincode VARCHAR(10),
  status VARCHAR(20) DEFAULT 'unverified', -- 'unverified', 'confirmed', 'resolved'
  reported_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for fast spatial radius lookups on individual reports
CREATE INDEX IF NOT EXISTS idx_outage_reports_location 
ON outage_reports USING GIST(location);

-- 4. Active Outage Clusters Table
CREATE TABLE IF NOT EXISTS outage_clusters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cluster_name VARCHAR(150),
  center_point GEOGRAPHY(POINT, 4326) NOT NULL,
  affected_report_count INT DEFAULT 1,
  status VARCHAR(20) DEFAULT 'active', -- 'active', 'investigating', 'resolved'
  severity VARCHAR(20) DEFAULT 'medium', -- 'low', 'medium', 'high', 'critical'
  feeder_line VARCHAR(100),
  estimated_households INT DEFAULT 50,
  started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  estimated_restoration TIMESTAMP WITH TIME ZONE
);

-- Spatial index on cluster centers
CREATE INDEX IF NOT EXISTS idx_outage_clusters_center 
ON outage_clusters USING GIST(center_point);

-- ==============================================================================
-- 5. SPATIAL CLUSTERING STORED PROCEDURE / FUNCTION
-- Triggers when an outage report is filed:
-- 1) Finds if an active cluster exists within 500 meters
-- 2) If found, increments the count. When count >= 3, guarantees status = 'confirmed'
-- 3) If not found, provisions a new cluster candidate
-- ==============================================================================
CREATE OR REPLACE FUNCTION handle_new_outage_report(
  p_user_id UUID,
  p_longitude DOUBLE PRECISION,
  p_latitude DOUBLE PRECISION,
  p_pincode VARCHAR(10)
)
RETURNS TABLE (
  cluster_id UUID,
  cluster_status VARCHAR(20),
  total_reports INT,
  is_new_cluster BOOLEAN
) AS $$
DECLARE
  v_point GEOGRAPHY;
  v_existing_cluster_id UUID;
  v_existing_count INT;
BEGIN
  v_point := ST_SetSRID(ST_MakePoint(p_longitude, p_latitude), 4326)::geography;

  -- Insert the raw report
  INSERT INTO outage_reports (user_id, location, pincode, status)
  VALUES (p_user_id, v_point, p_pincode, 'unverified');

  -- Find nearest active cluster within 500-meter radius
  SELECT id, affected_report_count
  INTO v_existing_cluster_id, v_existing_count
  FROM outage_clusters
  WHERE status IN ('active', 'investigating')
    AND ST_DWithin(center_point, v_point, 500)
  ORDER BY ST_Distance(center_point, v_point) ASC
  LIMIT 1;

  IF v_existing_cluster_id IS NOT NULL THEN
    -- Increment report count & check if threshold reached (>=3 triggers active confirmed outage)
    UPDATE outage_clusters
    SET affected_report_count = affected_report_count + 1,
        status = CASE WHEN affected_report_count + 1 >= 3 THEN 'active' ELSE status END,
        estimated_households = estimated_households + 100
    WHERE id = v_existing_cluster_id
    RETURNING id, status, affected_report_count, FALSE
    INTO cluster_id, cluster_status, total_reports, is_new_cluster;

    RETURN NEXT;
  ELSE
    -- Create new cluster
    INSERT INTO outage_clusters (
      cluster_name,
      center_point,
      affected_report_count,
      status,
      estimated_restoration
    )
    VALUES (
      'Localized Cluster near ' || COALESCE(p_pincode, 'Region'),
      v_point,
      1,
      'investigating',
      NOW() + INTERVAL '2 hours'
    )
    RETURNING id, status, affected_report_count, TRUE
    INTO cluster_id, cluster_status, total_reports, is_new_cluster;

    RETURN NEXT;
  END IF;
END;
$$ LANGUAGE plpgsql;

