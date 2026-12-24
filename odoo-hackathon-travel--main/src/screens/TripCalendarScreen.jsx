import React, { useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus, Clock, MapPin, List, Navigation } from 'lucide-react';

export default function TripCalendarScreen({ trip, onNavigate }) {
  const [calendarView, setCalendarView] = useState('Timeline'); // 'Month' | 'Timeline' | 'List'

  if (!trip) return null;

  const daysInMonth = Array.from({ length: 31 }, (_, i) => i + 1);

  // Extract agenda timeline items from trip stops
  const agendaList = [];
  (trip.stops || []).forEach((stop, idx) => {
    (stop.activities || []).forEach(act => {
      agendaList.push({
        id: act.id,
        dayNum: act.day || (idx + 1),
        cityName: stop.cityName,
        time: act.time || '10:00',
        title: act.title,
        category: act.category || 'Sightseeing',
        cost: act.cost || 0,
        location: act.location || stop.cityName
      });
    });
  });

  return (
    <div className="space-y-6 sm:space-y-8 pb-16 min-w-0">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="badge-ocean text-[10px]">CALENDAR SCHEDULER</span>
            <span className="text-xs font-mono text-slate-500">{trip.name}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-heading font-extrabold text-[#0F172A]">
            Trip Calendar
          </h1>
        </div>

        {/* View Switch */}
        <div className="flex items-center bg-slate-100 p-1.5 rounded-2xl border border-slate-200 self-start sm:self-auto">
          {[
            { id: 'Month', label: 'Calendar' },
            { id: 'Timeline', label: 'Timeline' },
            { id: 'List', label: 'List' }
          ].map((v) => (
            <button
              key={v.id}
              onClick={() => setCalendarView(v.id)}
              className={`px-3 sm:px-4 py-2 rounded-xl text-xs font-heading font-bold transition-all touch-target ${
                calendarView === v.id
                  ? 'bg-[#0284C7] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>
      </div>

      {/* Month Navigation & Category Legend */}
      <div className="saas-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3 font-heading font-bold text-base sm:text-lg text-[#0F172A]">
          <button className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 touch-target" aria-label="Previous Month">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span>October 2026</span>
          <button className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 touch-target" aria-label="Next Month">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
          <span className="px-2 py-0.5 rounded bg-[#0284C7] text-white">#Sightseeing</span>
          <span className="px-2 py-0.5 rounded bg-amber-500 text-white">#Meals</span>
          <span className="px-2 py-0.5 rounded bg-blue-600 text-white">#Transport</span>
          <span className="px-2 py-0.5 rounded bg-purple-600 text-white">#Hotel</span>
        </div>
      </div>

      {/* VIEW MODE 1: MONTH CALENDAR (Desktop / Tablet, scrollable mobile fallback) */}
      {calendarView === 'Month' && (
        <div className="saas-card p-4 sm:p-6 space-y-4 overflow-x-auto no-scrollbar">
          
          {/* Days of Week Header */}
          <div className="grid grid-cols-7 text-center font-mono font-bold text-xs text-slate-500 border-b border-slate-100 pb-2 min-w-[500px]">
            <span>SUN</span>
            <span>MON</span>
            <span>TUE</span>
            <span>WED</span>
            <span>THU</span>
            <span>FRI</span>
            <span>SAT</span>
          </div>

          {/* 31-Day Grid */}
          <div className="grid grid-cols-7 gap-1.5 sm:gap-2 min-w-[500px]">
            {daysInMonth.map((dayNum) => {
              const isTravelDay = dayNum >= 12 && dayNum <= 22;
              const hasActivity = dayNum === 12 || dayNum === 14 || dayNum === 16 || dayNum === 18;

              return (
                <div
                  key={dayNum}
                  className={`min-h-[85px] sm:min-h-[100px] p-1.5 sm:p-2 rounded-2xl border transition-all flex flex-col justify-between ${
                    isTravelDay ? 'bg-[#0284C7]/5 border-[#0284C7]/30' : 'bg-slate-50 border-slate-200/80'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className={`font-bold ${isTravelDay ? 'text-[#0284C7]' : 'text-slate-500'}`}>
                      {dayNum}
                    </span>
                    {isTravelDay && <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />}
                  </div>

                  {hasActivity && (
                    <div className="space-y-1 my-1">
                      <div className="p-1 rounded bg-[#0284C7] text-white text-[9px] sm:text-[10px] font-mono font-bold truncate">
                        DEL → Food Walk
                      </div>
                      {dayNum === 14 && (
                        <div className="p-1 rounded bg-purple-600 text-white text-[9px] sm:text-[10px] font-mono font-bold truncate">
                          AGR → Taj Sunrise
                        </div>
                      )}
                    </div>
                  )}

                  <button
                    onClick={() => onNavigate('builder')}
                    className="text-[9px] font-mono font-bold text-slate-400 hover:text-[#0284C7] text-right"
                  >
                    + Event
                  </button>
                </div>
              );
            })}
          </div>

        </div>
      )}

      {/* VIEW MODE 2: TIMELINE / AGENDA VIEW (Mobile-Optimized) */}
      {calendarView === 'Timeline' && (
        <div className="space-y-4">
          <div className="saas-card p-4 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-heading font-bold text-lg text-[#0F172A]">Day-by-Day Agenda View</h3>
              <span className="badge-ocean text-[10px]">{agendaList.length} SCHEDULED EVENTS</span>
            </div>

            {agendaList.length === 0 ? (
              <div className="p-8 text-center text-xs font-mono text-slate-500">
                No events scheduled yet. Open the Itinerary Builder to add activities.
              </div>
            ) : (
              <div className="space-y-3">
                {agendaList.map((item, idx) => (
                  <div
                    key={`${item.id}-${idx}`}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col xs:flex-row xs:items-center justify-between gap-3 hover:border-[#0284C7] transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-[#0284C7]/10 border border-[#0284C7]/20 text-[#0284C7] flex flex-col items-center justify-center flex-shrink-0 font-mono">
                        <span className="text-[10px] uppercase">DAY</span>
                        <span className="text-sm font-bold leading-none">{item.dayNum}</span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold text-[#0284C7] flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {item.time}
                          </span>
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-white border border-slate-200 text-slate-700">
                            {item.category}
                          </span>
                        </div>
                        <h4 className="font-heading font-bold text-base text-[#0F172A] mt-0.5">
                          {item.title}
                        </h4>
                        <span className="text-xs text-slate-500 font-mono flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-slate-400" /> {item.location}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between xs:flex-col xs:items-end border-t xs:border-t-0 pt-2 xs:pt-0 border-slate-200/60">
                      <span className="font-mono font-bold text-sm text-emerald-600">₹{item.cost.toLocaleString()}</span>
                      <button onClick={() => onNavigate('builder')} className="text-xs font-mono text-[#0284C7] hover:underline font-bold">
                        Edit →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* VIEW MODE 3: COMPACT LIST VIEW */}
      {calendarView === 'List' && (
        <div className="saas-card p-4 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-heading font-bold text-lg text-[#0F172A]">Scheduled Activity List</h3>
            <span className="badge-ocean text-[10px]">COMPACT MATRIX</span>
          </div>

          <div className="divide-y divide-slate-100">
            {agendaList.map((item, idx) => (
              <div key={`list-${item.id}-${idx}`} className="py-3 flex items-center justify-between gap-3 text-xs font-mono">
                <div className="flex items-center gap-3">
                  <span className="font-bold text-[#0284C7]">DAY {item.dayNum}</span>
                  <span className="text-slate-500">{item.time}</span>
                  <span className="font-heading font-bold text-[#0F172A]">{item.title}</span>
                </div>
                <span className="font-bold text-emerald-600 flex-shrink-0">₹{item.cost.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}

