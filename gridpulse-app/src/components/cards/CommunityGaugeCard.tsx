'use client';

import React from 'react';
import { Users, AlertTriangle, ShieldCheck, HelpCircle } from 'lucide-react';

interface CommunityGaugeCardProps {
  affectedCount: number;
  totalPopulation: number;
  onVerifyPrompt: () => void;
  verifiedFeedbackState?: 'yes' | 'no' | null;
}

export const CommunityGaugeCard: React.FC<CommunityGaugeCardProps> = ({
  affectedCount,
  totalPopulation,
  onVerifyPrompt,
  verifiedFeedbackState,
}) => {
  const percentage = Math.min(100, Math.round((affectedCount / totalPopulation) * 100));

  // Circular gauge calculations
  const strokeWidth = 10;
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  // Semi-circle or 75% arc:
  const arcLength = circumference * 0.75;
  const strokeDashoffset = arcLength - (arcLength * percentage) / 100;

  return (
    <div className="glass-panel rounded-2xl p-4 sm:p-5 flex flex-col justify-between hover:shadow-lg transition-all border border-slate-200">
      <div>
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-rose-100 text-rose-800 border border-rose-200">
              Community Impact
            </span>
            <h3 className="font-extrabold text-sm sm:text-base text-slate-900 mt-1">
              Neighborhood Blackout Dial
            </h3>
            <p className="text-xs text-slate-500">Sector 62 RWA Jurisdiction</p>
          </div>
          <span className="text-right text-xs font-bold text-rose-600 bg-rose-50 px-2 py-1 rounded-lg border border-rose-100">
            {percentage}% Impact
          </span>
        </div>

        {/* Circular Radial Gauge */}
        <div className="flex items-center justify-center py-2">
          <div className="relative flex items-center justify-center">
            <svg className="w-28 h-28 transform -rotate-135" viewBox="0 0 100 100">
              {/* Background Arc */}
              <circle
                cx="50"
                cy="50"
                r={radius}
                fill="none"
                stroke="#e2e8f0"
                strokeWidth={strokeWidth}
                strokeDasharray={`${arcLength} ${circumference}`}
                strokeLinecap="round"
              />
              {/* Value Arc */}
              <circle
                cx="50"
                cy="50"
                r={radius}
                fill="none"
                stroke="#EF4444"
                strokeWidth={strokeWidth}
                strokeDasharray={`${arcLength} ${circumference}`}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-out"
              />
            </svg>

            {/* Metric overlay inside dial */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-xl font-black text-slate-900">
                {(affectedCount / 1000).toFixed(1)}k
              </span>
              <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-tight">
                Residents
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Crowdsourced Verification Prompt (from PRD Section 2.2) */}
      <div className="pt-2 border-t border-slate-100">
        <div className="bg-slate-50 rounded-xl p-2.5 border border-slate-200/80">
          <div className="flex items-center justify-between gap-1 mb-1.5">
            <div className="flex items-center gap-1 text-[11px] font-bold text-slate-800">
              <HelpCircle className="w-3.5 h-3.5 text-sky-600" />
              <span>Crowdsourced Verification</span>
            </div>
            <span className="text-[9px] bg-sky-100 text-sky-800 px-1.5 py-0.2 rounded font-medium">
              Push Prompt
            </span>
          </div>

          <p className="text-[11px] text-slate-600 mb-2">
            Is power currently OFF at your flat/shop?
          </p>

          <div className="flex gap-2">
            <button
              onClick={onVerifyPrompt}
              className={`flex-1 py-1 px-2 rounded-lg text-xs font-semibold cursor-pointer transition-all border ${
                verifiedFeedbackState === 'yes'
                  ? 'bg-rose-600 text-white border-rose-600'
                  : 'bg-white hover:bg-rose-50 text-rose-700 border-rose-200'
              }`}
            >
              ⚡ Yes, No Power
            </button>
            <button
              onClick={() => alert('Thank you! Restoration feedback recorded.')}
              className="flex-1 py-1 px-2 rounded-lg text-xs font-semibold bg-white hover:bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-pointer transition-all"
            >
              🟢 Power Restored
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

