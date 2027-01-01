'use client';

import React from 'react';
import { Calendar, BellRing, MessageSquare, ExternalLink, ShieldAlert } from 'lucide-react';
import { MaintenanceNotice, RwaCommunityMessage } from '@/types/gridpulse';

interface RwaFeedCardProps {
  notices: MaintenanceNotice[];
  messages: RwaCommunityMessage[];
}

export const RwaFeedCard: React.FC<RwaFeedCardProps> = ({ notices, messages }) => {
  const [activeTab, setActiveTab] = React.useState<'rwa' | 'discom'>('rwa');

  return (
    <div className="glass-panel rounded-2xl p-4 sm:p-5 flex flex-col justify-between hover:shadow-lg transition-all border border-slate-200">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-800 border border-indigo-200">
              Live Relays
            </span>
            <h3 className="font-extrabold text-sm sm:text-base text-slate-900 mt-1">
              RWA & DISCOM Bulletins
            </h3>
          </div>

          {/* Tab Selector */}
          <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs font-semibold">
            <button
              onClick={() => setActiveTab('rwa')}
              className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                activeTab === 'rwa' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              RWA ({messages.length})
            </button>
            <button
              onClick={() => setActiveTab('discom')}
              className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                activeTab === 'discom' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Notices ({notices.length})
            </button>
          </div>
        </div>

        {/* List Content */}
        <div className="space-y-2.5 max-h-52 overflow-y-auto pr-1">
          {activeTab === 'rwa' ? (
            messages.map((msg) => (
              <div
                key={msg.id}
                className="p-2.5 rounded-xl bg-slate-50/90 border border-slate-200/70 text-xs"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-slate-900">{msg.author}</span>
                  <span className="text-[10px] text-slate-400">{msg.timeAgo}</span>
                </div>
                <p className="text-[10px] font-semibold text-sky-700 mb-1">{msg.role}</p>
                <p className="text-slate-600 leading-relaxed text-[11px]">{msg.message}</p>
              </div>
            ))
          ) : (
            notices.map((n) => (
              <div
                key={n.id}
                className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200/80 text-xs"
              >
                <div className="flex items-start justify-between gap-1 mb-1">
                  <span className="font-bold text-amber-900 text-[11px]">{n.title}</span>
                  <span className="text-[9px] bg-amber-200 text-amber-900 px-1.5 py-0.5 rounded font-medium shrink-0">
                    Planned Cut
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-700 font-medium text-[11px] mt-1">
                  <Calendar className="w-3.5 h-3.5 text-amber-600" />
                  <span>{n.scheduledDate} • {n.timeWindow}</span>
                </div>
                <p className="text-[10px] text-slate-500 mt-1">
                  Feeders: {n.affectedFeeders.join(', ')}
                </p>
              </div>
            ))
          )}
        </div>
      </div>

      {/* WhatsApp Fallback Alert Hook */}
      <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
        <span className="flex items-center gap-1">
          <BellRing className="w-3.5 h-3.5 text-emerald-600" />
          <span>WhatsApp Cut Alerts Active</span>
        </span>
        <button
          onClick={() => alert('WhatsApp subscription verified for Pincode 201309.')}
          className="text-sky-600 hover:text-sky-700 font-semibold cursor-pointer underline"
        >
          Manage Alerts
        </button>
      </div>
    </div>
  );
};

