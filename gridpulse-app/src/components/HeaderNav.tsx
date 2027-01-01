'use client';

import React from 'react';
import { Search, Zap, SlidersHorizontal, MapPin } from 'lucide-react';

interface HeaderNavProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedFilter: string;
  setSelectedFilter: (f: string) => void;
  activeFaultCount: number;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  searchQuery,
  setSearchQuery,
  selectedFilter,
  setSelectedFilter,
  activeFaultCount,
}) => {
  return (
    <header className="w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 py-3 sticky top-0 z-40 transition-all shadow-xs">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Brand Logo & Live Pill */}
        <div className="flex items-center justify-between w-full md:w-auto">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-sky-500/20">
              <Zap className="w-5 h-5 fill-white text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg tracking-tight text-slate-900">
                  Grid<span className="text-sky-600">Pulse</span>
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider bg-sky-100 text-sky-800 px-1.5 py-0.5 rounded-full border border-sky-200">
                  Telemetry v1.0
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">DISCOM & RWA Outage Mediator</p>
            </div>
          </div>

          {/* Quick status badge for mobile */}
          <div className="flex md:hidden items-center gap-1.5 px-2.5 py-1 bg-red-50 border border-red-200 rounded-full text-xs font-semibold text-red-600">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
            <span>{activeFaultCount} Faults Active</span>
          </div>
        </div>

        {/* Search Bar with Instant Suggestions */}
        <div className="relative w-full md:w-96 flex items-center">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Locality, Pincode (e.g. 201309), Substation..."
            className="w-full pl-9 pr-8 py-2 text-xs rounded-full bg-slate-100/90 hover:bg-slate-100 focus:bg-white border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-100 text-slate-800 placeholder-slate-400 transition-all outline-hidden"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 text-slate-400 hover:text-slate-600 text-xs font-semibold"
            >
              ×
            </button>
          )}
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
          <div className="hidden lg:flex items-center gap-1 text-slate-400 text-xs font-medium mr-1">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filter:</span>
          </div>
          {[
            { id: 'all', label: 'All Grid Zones' },
            { id: 'outage', label: '🔴 Active Cuts', highlight: 'text-red-700 bg-red-50 border-red-200' },
            { id: 'scheduled', label: '🟡 Scheduled', highlight: 'text-amber-700 bg-amber-50 border-amber-200' },
            { id: 'healthy', label: '🟢 Operational', highlight: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
          ].map((pill) => {
            const isSelected = selectedFilter === pill.id;
            return (
              <button
                key={pill.id}
                onClick={() => setSelectedFilter(pill.id)}
                className={`text-xs px-3 py-1.5 rounded-full font-medium transition-all whitespace-nowrap cursor-pointer border ${
                  isSelected
                    ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                    : 'bg-white hover:bg-slate-50 text-slate-600 border-slate-200'
                }`}
              >
                {pill.label}
              </button>
            );
          })}

          {/* Region Tag */}
          <div className="hidden xl:flex items-center gap-1 text-[11px] font-medium text-slate-600 bg-slate-100 px-2.5 py-1.5 rounded-full border border-slate-200">
            <MapPin className="w-3.5 h-3.5 text-sky-600" />
            <span>Noida Zone 1 (PVVNL)</span>
          </div>
        </div>
      </div>
    </header>
  );
};

