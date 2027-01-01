import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { phoneNumber, messageType, pincode, clusterName } = body;

    // Simulate WhatsApp Cloud API / Twilio payload dispatch
    const payload = {
      channel: 'whatsapp_cloud_api',
      recipient: phoneNumber || '+9198XXXXXXXX',
      template: 'gridpulse_outage_alert_v1',
      parameters: {
        event: messageType || 'OUTAGE_TRIGGERED',
        cluster: clusterName || 'Sector 62 Cluster',
        pincode: pincode || '201309',
        estRestoration: '1h 35m',
        actionUrl: 'https://gridpulse.app/track/sec62',
      },
      dispatchedAt: new Date().toISOString(),
      status: 'DELIVERED_FALLBACK_ACTIVE',
    };

    return NextResponse.json({
      success: true,
      message: 'Multi-channel fallback notification dispatched successfully via WhatsApp Cloud API',
      dispatchDetails: payload,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message || 'Notification failed' },
      { status: 500 }
    );
  }
}

