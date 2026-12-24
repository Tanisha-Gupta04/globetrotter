import React, { useState } from 'react';
import { SEARCHABLE_ACTIVITIES } from '../data/mockData';
import { Search, Plus, Clock, Star, MapPin, Compass, Filter } from 'lucide-react';

export default function ActivitySearchScreen({ onAddActivityToTrip, showToast }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Sightseeing', 'Food', 'Adventure', 'Culture', 'Shopping', 'Nature', 'Entertainment'];

  const filteredActivities = SEARCHABLE_ACTIVITIES.filter(act => {
    const matchesSearch = act.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          act.city.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || act.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 sm:space-y-8 pb-16 min-w-0">
      
      {/* Header & Search Bar */}
      <div className="bg-[#0F172A] text-white rounded-3xl p-6 sm:p-10 lg:p-12 space-y-6 shadow-2xl">
        <div className="space-y-2">
          <span className="badge-ocean bg-[#0284C7]/20 text-[#38BDF8] border-[#38BDF8]/30 text-[10px] sm:text-xs">
            EXPERIENCE ENGINE
          </span>
          <h1 className="text-2xl sm:text-4xl font-heading font-extrabold">
            Find Things to Do...
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Discover thousands of hand-crafted tours, meals, and outdoor adventures to add to your itinerary.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full max-w-2xl">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search activities (e.g. Eiffel Tower, Tea Ceremony, ATV Trekking)..."
            className="w-full pl-11 sm:pl-12 pr-4 py-3 sm:py-3.5 rounded-2xl bg-white text-[#0F172A] font-heading font-semibold text-sm sm:text-base focus:outline-none focus:ring-4 focus:ring-[#0284C7]/30"
          />
          <Search className="w-5 h-5 text-slate-400 absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3.5 py-2 rounded-xl text-xs font-heading font-bold transition-all flex-shrink-0 touch-target ${
              activeCategory === cat
                ? 'bg-[#0284C7] text-white shadow-sm'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Activity Cards Grid */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#0F172A]">
            Activities ({filteredActivities.length})
          </h2>
          <span className="text-xs font-mono text-slate-500 uppercase">FILTERED BY {activeCategory.toUpperCase()}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredActivities.map((act) => (
            <div key={act.id} className="saas-card-hover overflow-hidden flex flex-col justify-between">
              <div>
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={act.image}
                    alt={act.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-slate-900/80 text-white font-mono text-xs font-bold flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-current" />
                    <span>{act.rating}</span>
                  </div>
                  <div className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-md bg-white/90 text-[#0F172A] font-mono text-[10px] font-bold">
                    {act.city}
                  </div>
                </div>

                <div className="p-4 sm:p-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-[#0284C7]/10 text-[#0284C7]">
                      {act.category}
                    </span>
                    <span className="font-mono font-bold text-[#0F172A]">₹{act.cost.toLocaleString()}</span>
                  </div>

                  <h3 className="font-heading font-bold text-base sm:text-lg text-[#0F172A] leading-snug">
                    {act.name}
                  </h3>

                  <div className="flex items-center justify-between text-xs font-mono text-slate-500 pt-1">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#0284C7]" /> {act.duration}
                    </span>
                    <span className="flex items-center gap-1 truncate">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" /> {act.city} Center
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-4 sm:p-5 pt-0">
                <button
                  onClick={() => {
                    if (onAddActivityToTrip) onAddActivityToTrip(act);
                    if (showToast) showToast(`"${act.name}" added to itinerary!`, 'success');
                  }}
                  className="w-full btn-ocean py-2.5 font-heading text-xs font-bold flex items-center justify-center gap-1.5 touch-target"
                >
                  <Plus className="w-4 h-4" />
                  <span>+ Add to Itinerary</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

