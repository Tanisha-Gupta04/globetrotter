import React, { useState } from 'react';
import html2pdf from 'html2pdf.js';
import {
  Calendar as CalendarIcon, List, Clock, MapPin,
  Navigation, Camera, Utensils, Hotel, Compass, ArrowRight, Printer, Download, Sparkles
} from 'lucide-react';

export default function ItineraryViewScreen({ trip, onNavigate }) {
  const [viewMode, setViewMode] = useState('timeline'); // 'timeline' | 'calendar' | 'list'
  const [isExporting, setIsExporting] = useState(false);

  if (!trip) return null;

  let allDaysMap = {};
  let currentDayCounter = 1;

  trip.stops.forEach((stop) => {
    for (let d = 0; d < stop.nights; d++) {
      const dayNum = currentDayCounter++;
      const dayActs = (stop.activities || []).filter(a => Number(a.day) === dayNum || (stop.nights === 1 && a.day <= 3));
      allDaysMap[dayNum] = {
        dayNumber: dayNum,
        city: stop.cityName,
        code: stop.code,
        country: stop.country,
        accommodation: stop.accommodation,
        transport: stop.transportType,
        activities: dayActs
      };
    }
  });

  const totalDays = Object.keys(allDaysMap).length || 10;
  const daysList = Array.from({ length: totalDays }, (_, i) => i + 1);

  const categoryIcons = {
    Sightseeing: <Camera className="w-4 h-4 text-[#0284C7]" />,
    Food: <Utensils className="w-4 h-4 text-amber-600" />,
    Meals: <Utensils className="w-4 h-4 text-amber-600" />,
    Hotel: <Hotel className="w-4 h-4 text-purple-600" />,
    Transport: <Navigation className="w-4 h-4 text-blue-600" />,
    Adventure: <Compass className="w-4 h-4 text-emerald-600" />
  };

  const handleExportPDF = () => {
    setIsExporting(true);
    const element = document.getElementById('itinerary-export-content');

    // Expand to Timeline before exporting to make it look best
    setViewMode('timeline');

    // Small delay to let Timeline render
    setTimeout(() => {
      const opt = {
        margin: 10,
        filename: `${trip.name.replace(/\s+/g, '_')}_Brochure.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };

      html2pdf().set(opt).from(element).save().then(() => {
        setIsExporting(false);
      });
    }, 500);
  };

  return (
    <div className="space-y-6 sm:space-y-8 pb-16 min-w-0">

      {/* Header & Toggle Switch */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="badge-ocean text-[10px]">VISUAL GRAPH ENGINE</span>
            <span className="text-xs font-mono text-slate-500">{totalDays} DAYS TOTAL</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-heading font-extrabold text-[#0F172A]">
            {trip.name} — Itinerary View
          </h1>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 self-start sm:self-auto">
          {/* View Mode Switch Pill */}
          <div className="flex items-center bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
            <button
              onClick={() => setViewMode('timeline')}
              className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs font-heading font-bold transition-all touch-target ${viewMode === 'timeline'
                ? 'bg-[#0284C7] text-white shadow-sm'
                : 'text-slate-600 hover:text-[#0F172A]'
                }`}
            >
              <Navigation className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Timeline</span>
            </button>

            <button
              onClick={() => setViewMode('calendar')}
              className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs font-heading font-bold transition-all touch-target ${viewMode === 'calendar'
                ? 'bg-[#0284C7] text-white shadow-sm'
                : 'text-slate-600 hover:text-[#0F172A]'
                }`}
            >
              <CalendarIcon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Calendar</span>
            </button>

            <button
              onClick={() => setViewMode('list')}
              className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs font-heading font-bold transition-all touch-target ${viewMode === 'list'
                ? 'bg-[#0284C7] text-white shadow-sm'
                : 'text-slate-600 hover:text-[#0F172A]'
                }`}
            >
              <List className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">List</span>
            </button>
          </div>

          <button
            onClick={handleExportPDF}
            disabled={isExporting}
            className={`flex items-center gap-2 text-xs py-2.5 px-4 rounded-xl font-heading font-bold transition-all shadow-md print:hidden w-full sm:w-auto justify-center
              ${isExporting ? 'bg-fuchsia-500 text-white animate-pulse' : 'bg-gradient-to-r from-fuchsia-600 to-purple-600 hover:from-purple-600 hover:to-fuchsia-600 text-white hover:-translate-y-0.5'}`}
          >
            {isExporting ? <Sparkles className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
            <span>{isExporting ? 'Generating PDF...' : 'Download Brochure'}</span>
          </button>
        </div>
      </div>

      <div id="itinerary-export-content" className="bg-slate-50/50 p-2 sm:p-4 rounded-3xl">

        {/* PDF Only Header (Hidden normally) */}
        <div className="hidden print:block mb-8 border-b-2 border-[#0284C7] pb-4">
          <h1 className="text-4xl font-black text-[#0F172A]">{trip.name}</h1>
          <p className="text-slate-500 font-mono text-lg mt-2">GlobeTrotter Exclusive Itinerary • {totalDays} Days</p>
        </div>


        {/* Category Indicators Legend */}
        <div className="saas-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono">
          <span className="font-bold text-slate-500">EVENT CATEGORY INDICATORS:</span>
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-blue-50 text-blue-800 border border-blue-200">
              <Navigation className="w-3.5 h-3.5" /> Travel
            </span>
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-purple-50 text-purple-800 border border-purple-200">
              <Hotel className="w-3.5 h-3.5" /> Hotel
            </span>
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-amber-50 text-amber-800 border border-amber-200">
              <Utensils className="w-3.5 h-3.5" /> Food
            </span>
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#0284C7]/10 text-[#0284C7] border border-[#0284C7]/20">
              <Camera className="w-3.5 h-3.5" /> Sightseeing
            </span>
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200">
              <Compass className="w-3.5 h-3.5" /> Adventure
            </span>
          </div>
        </div >

        {/* VIEW MODE 1: VISUAL NODE TIMELINE */}
        {
          viewMode === 'timeline' && (
            <div className="space-y-6 sm:space-y-8">
              {daysList.map((dayNum) => {
                const dayData = allDaysMap[dayNum] || { city: 'Destination', code: 'DEST', activities: [] };

                return (
                  <div key={dayNum} className="saas-card p-5 sm:p-8 space-y-6">

                    {/* Node Path: City -> Day */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-[#0284C7] text-white font-mono font-bold text-sm sm:text-base flex items-center justify-center shadow-md flex-shrink-0">
                          D{dayNum}
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="badge-ocean text-[10px]">{dayData.code}</span>
                            <span className="font-heading font-bold text-xl sm:text-2xl text-[#0F172A]">{dayData.city}</span>
                          </div>
                          <span className="text-xs font-mono text-slate-500 block truncate">{dayData.country} • Stay: {dayData.accommodation || 'Selected Resort'}</span>
                        </div>
                      </div>

                      <div className="text-xs font-mono text-slate-500 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200 self-start sm:self-auto">
                        CONNECTING TRANSIT: <strong className="text-[#0284C7]">{dayData.transport}</strong>
                      </div>
                    </div>

                    {/* Activity Nodes Chain: Day -> Activity -> Time */}
                    {(!dayData.activities || dayData.activities.length === 0) ? (
                      <div className="p-4 rounded-xl bg-slate-50 border border-dashed border-slate-200 text-xs font-mono text-slate-500 text-center">
                        Leisure day. No scheduled activities.
                      </div>
                    ) : (
                      <div className="relative pl-4 sm:pl-6 space-y-4 sm:space-y-6 border-l-2 border-[#0284C7]">
                        {dayData.activities.map((act) => (
                          <div key={act.id} className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-sm hover:border-[#0284C7] transition-all">

                            {/* Bullet Node */}
                            <div className="absolute -left-[23px] sm:-left-[31px] top-6 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-white border-4 border-[#0284C7]" />

                            <div className="flex items-start gap-3">
                              <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex-shrink-0">
                                {categoryIcons[act.category] || <Camera className="w-4 h-4 text-[#0284C7]" />}
                              </div>
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2 mb-1">
                                  <span className="font-mono text-xs font-bold text-[#0284C7]">{act.time}</span>
                                  <span className="text-xs text-slate-400 font-mono">({act.duration})</span>
                                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-white border border-slate-200 text-slate-700">
                                    {act.category}
                                  </span>
                                </div>
                                <h4 className="font-heading font-bold text-sm sm:text-base text-[#0F172A] leading-snug">
                                  {act.title}
                                </h4>
                                <p className="text-xs text-slate-500 font-mono truncate">{act.location || dayData.city}</p>
                              </div>
                            </div>

                            <div className="flex items-center justify-between sm:flex-col sm:items-end border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-200/60">
                              <span className="text-[10px] font-mono text-slate-400">ESTIMATED COST</span>
                              <span className="font-mono font-bold text-sm sm:text-base text-emerald-600">
                                {trip.currency}{act.cost.toLocaleString()}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                  </div>
                );
              })}
            </div>
          )
        }

        {/* VIEW MODE 2 & 3: CALENDAR & LIST FALLBACKS */}
        {
          viewMode !== 'timeline' && (
            <div className="saas-card p-6 text-center space-y-4">
              <h3 className="font-heading font-bold text-xl text-[#0F172A]">Full Interactive {viewMode.toUpperCase()} Mode</h3>
              <p className="text-xs text-slate-500 font-mono">You can also access the dedicated calendar module for drag-and-drop planning.</p>
              <button onClick={() => onNavigate('calendar')} className="btn-ocean text-xs touch-target">
                Open Travel Calendar Module →
              </button>
            </div>
          )
        }

      </div>

    </div>
  );
}
