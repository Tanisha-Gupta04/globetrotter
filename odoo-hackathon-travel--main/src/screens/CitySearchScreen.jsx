import React, { useState } from 'react';
import { POPULAR_DESTINATIONS } from '../data/mockData';
import { Search, MapPin, Star, Plus, Filter, Globe, ArrowRight, Video, Grid } from 'lucide-react';

export default function CitySearchScreen({ onAddCityToTrip, showToast }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [selectedCost, setSelectedCost] = useState('All');
  const [viewMode, setViewMode] = useState('grid');

  const filteredDestinations = POPULAR_DESTINATIONS.filter(dest => {
    const matchesSearch = dest.cityName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.country.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRegion = selectedRegion === 'All' || dest.region === selectedRegion;
    const matchesCost = selectedCost === 'All' || dest.costIndex === selectedCost;
    return matchesSearch && matchesRegion && matchesCost;
  });

  return (
    <div className="space-y-6 sm:space-y-8 pb-16 min-w-0">

      {/* Search Hero Section */}
      <section className="bg-gradient-to-r from-[#0F172A] to-[#1E293B] text-white rounded-3xl p-6 sm:p-10 lg:p-12 space-y-6 shadow-2xl relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-2 sm:space-y-3">
          <span className="badge-ocean bg-[#0284C7]/20 text-[#38BDF8] border-[#38BDF8]/30 text-[10px] sm:text-xs">
            DESTINATION DISCOVERY
          </span>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-heading font-extrabold leading-tight">
            Where do you want to go?
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Search over 1,500+ global cities, explore cost indices, and add them directly to your multi-city itinerary.
          </p>
        </div>

        {/* Full-width Search Input */}
        <div className="relative z-10 w-full max-w-3xl">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search cities, countries, or regions (e.g. Kyoto, France, Bali)..."
              className="w-full pl-11 sm:pl-12 pr-4 py-3.5 sm:py-4 rounded-2xl bg-white text-[#0F172A] font-heading font-semibold text-sm sm:text-lg shadow-xl focus:outline-none focus:ring-4 focus:ring-[#0284C7]/30"
            />
            <Search className="w-5 h-5 sm:w-6 sm:h-6 text-slate-400 absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2" />
          </div>
        </div>
      </section>

      {/* Filter Options Bar */}
      <div className="saas-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-[#0284C7]" />
            <span className="font-bold text-[#0F172A]">FILTER:</span>
          </div>
          <div className="h-4 w-px bg-slate-200"></div>

          {/* Reel Mode Toggle */}
          <div className="flex items-center bg-slate-100 rounded-lg p-1">
            <button onClick={() => setViewMode('grid')} className={`p-1.5 rounded-md flex items-center gap-1 transition-colors ${viewMode === 'grid' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-400'}`}>
              <Grid className="w-4 h-4" /> Grid
            </button>
            <button onClick={() => setViewMode('reels')} className={`p-1.5 rounded-md flex items-center gap-1 transition-colors ${viewMode === 'reels' ? 'bg-purple-500 text-white shadow-sm' : 'text-slate-400'}`}>
              <Video className="w-4 h-4" /> Reels
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="text-slate-500">REGION:</span>
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="bg-slate-100 font-bold p-2 rounded-xl border border-slate-200 text-xs"
            >
              <option value="All">All Regions</option>
              <option value="Asia">Asia</option>
              <option value="Europe">Europe</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-slate-500">COST:</span>
            <select
              value={selectedCost}
              onChange={(e) => setSelectedCost(e.target.value)}
              className="bg-slate-100 font-bold p-2 rounded-xl border border-slate-200 text-xs"
            >
              <option value="All">All Costs</option>
              <option value="$$">$$ (Budget)</option>
              <option value="$$$">$$$ (Moderate)</option>
              <option value="$$$$">$$$$ (Luxury)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Destination Cards Grid (4 Desktop, 2-3 Tablet, 1 Mobile) */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#0F172A]">
            Destinations ({filteredDestinations.length})
          </h2>
          <span className="text-xs font-mono text-slate-500 uppercase">{viewMode === 'grid' ? "CLICK '+ ADD TO TRIP' TO INCLUDE" : "SWIPE UP TO EXPLORE"}</span>
        </div>

        {viewMode === 'reels' ? (
          <div className="w-full max-w-[400px] mx-auto overflow-hidden rounded-[3rem] shadow-[0_0_50px_rgba(0,0,0,0.3)] border-[8px] sm:border-[12px] border-slate-900 bg-black relative animate-in zoom-in-95 duration-500">
            {/* Fake Bezel Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-3xl z-50 flex items-center justify-center">
              <div className="w-16 h-1.5 bg-slate-800 rounded-full"></div>
            </div>

            {/* Scrollable Container */}
            <div className="w-full h-[75vh] max-h-[800px] overflow-y-scroll overflow-x-hidden snap-y snap-mandatory relative [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              {filteredDestinations.map((dest) => (
                <div key={dest.id} className="w-full h-full snap-start relative group flex-shrink-0 flex flex-col justify-end p-6 pb-8">
                  <img src={dest.image} alt={dest.cityName} className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-1000" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />

                  <div className="relative z-10 space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white font-mono text-xs font-bold shadow-sm">{dest.region}</span>
                      <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white font-mono text-xs font-bold flex items-center gap-1.5 shadow-sm"><Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> {dest.popularity}</span>
                    </div>
                    <h3 className="font-heading font-extrabold text-4xl sm:text-5xl text-white drop-shadow-xl tracking-tight leading-none">{dest.cityName}</h3>
                    <p className="text-slate-200 text-sm sm:text-base leading-snug drop-shadow-md">{dest.description}</p>

                    <button
                      onClick={() => {
                        if (onAddCityToTrip) onAddCityToTrip(dest.cityName);
                        if (showToast) showToast(`${dest.cityName} added!`, 'success');
                      }}
                      className="mt-5 w-full py-3.5 rounded-2xl bg-white text-[#0F172A] hover:bg-slate-100 font-heading font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all hover:scale-[1.02] active:scale-95"
                    >
                      <Plus className="w-5 h-5 flex-shrink-0" /> Add to Trip
                    </button>
                  </div>

                  <div className="absolute right-4 bottom-32 flex flex-col gap-4 z-20">
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-xl flex flex-col items-center justify-center border border-white/30 text-white cursor-pointer hover:bg-white/30 transition-colors shadow-lg group/btn">
                      <Star className="w-5 h-5 group-hover/btn:fill-white" />
                    </div>
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-xl flex flex-col items-center justify-center border border-white/30 text-white cursor-pointer hover:bg-white/30 transition-colors shadow-lg">
                      <Globe className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {filteredDestinations.map((dest) => (
              <div key={dest.id} className="saas-card-hover overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="relative h-44 sm:h-48 overflow-hidden">
                    <img
                      src={dest.image}
                      alt={dest.cityName}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-slate-900/70 backdrop-blur-md text-white font-mono text-xs font-bold flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-current" />
                      <span>{dest.popularity}</span>
                    </div>
                    <div className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-md bg-white/90 backdrop-blur-md text-[#0F172A] font-mono text-[10px] font-bold">
                      {dest.region}
                    </div>
                  </div>

                  <div className="p-4 sm:p-5 space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-heading font-bold text-xl text-[#0F172A]">
                        {dest.cityName}
                      </h3>
                      <span className="font-mono font-bold text-[#0284C7]">{dest.costIndex}</span>
                    </div>
                    <p className="text-xs font-mono text-slate-500">{dest.country}</p>
                    <p className="text-xs text-slate-600 line-clamp-2 mt-1">
                      {dest.description}
                    </p>

                    <div className="flex flex-wrap gap-1 pt-2">
                      {dest.tags.map(t => (
                        <span key={t} className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-mono">
                          #{t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-4 sm:p-5 pt-0">
                  <button
                    onClick={() => {
                      if (onAddCityToTrip) onAddCityToTrip(dest.cityName);
                      if (showToast) showToast(`${dest.cityName} added to your active trip!`, 'success');
                    }}
                    className="w-full btn-ocean py-2.5 font-heading text-xs font-bold flex items-center justify-center gap-1.5 touch-target"
                  >
                    <Plus className="w-4 h-4" />
                    <span>+ Add to Trip</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Trending Destinations Section */}
      <section className="saas-card p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <h3 className="font-heading font-bold text-lg sm:text-xl text-[#0F172A] flex items-center gap-2">
            <Globe className="w-5 h-5 text-[#0284C7]" />
            <span>Trending Destinations This Season</span>
          </h3>
          <span className="badge-ocean text-[10px]">COMMUNITY HIGHLIGHTS</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {POPULAR_DESTINATIONS.slice(4, 8).map(tDest => (
            <div key={tDest.id} className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-3">
              <img src={tDest.image} alt={tDest.cityName} className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
              <div className="min-w-0">
                <h4 className="font-heading font-bold text-sm text-[#0F172A] truncate">{tDest.cityName}</h4>
                <span className="text-[10px] font-mono text-slate-500 block truncate">{tDest.country}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

