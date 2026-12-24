import React, { useState } from 'react';
import {
  Plus, Calendar, MapPin, DollarSign, ArrowRight,
  Trash2, Edit, CheckCircle2, Clock, Filter
} from 'lucide-react';

export default function MyTripsScreen({ trips, activeTripId, setActiveTripId, onDeleteTrip, onNavigate }) {
  const [filterStatus, setFilterStatus] = useState('All');

  const filteredTrips = trips.filter(t => {
    if (filterStatus === 'All') return true;
    return t.status === filterStatus;
  });

  return (
    <div className="space-y-6 sm:space-y-8 pb-16 min-w-0">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="badge-ocean text-[10px]">MY EXPEDITION MANIFEST</span>
            <span className="text-xs font-mono text-slate-500">{trips.length} TOTAL TRIPS</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-heading font-extrabold text-[#0F172A]">
            My Trips
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            All your adventures in one place. Easily access and manage existing or upcoming itineraries.
          </p>
        </div>

        <button
          onClick={() => onNavigate('create-trip')}
          className="btn-ocean flex items-center justify-center gap-2 text-xs sm:text-sm font-bold shadow-md self-start sm:self-auto touch-target"
        >
          <Plus className="w-4 h-4" />
          <span>+ Plan New Trip</span>
        </button>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3 overflow-x-auto no-scrollbar">
        {['All', 'Upcoming', 'Ongoing', 'Completed'].map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-3.5 py-2 rounded-xl text-xs font-heading font-bold transition-all flex-shrink-0 touch-target ${filterStatus === status
                ? 'bg-[#0284C7] text-white shadow-sm'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
          >
            {status.toUpperCase()} ({status === 'All' ? trips.length : trips.filter(t => t.status === status).length})
          </button>
        ))}
      </div>

      {/* Grid of Trip Cards */}
      {filteredTrips.length === 0 ? (
        <div className="saas-card p-8 sm:p-12 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <MapPin className="w-8 h-8" />
          </div>
          <h3 className="text-lg sm:text-xl font-heading font-bold text-[#0F172A]">No Trips Found</h3>
          <p className="text-xs text-slate-500 font-mono">Your next trip starts here. Create a new trip to build your itinerary.</p>
          <button onClick={() => onNavigate('create-trip')} className="btn-ocean text-xs touch-target">
            + Plan New Trip
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredTrips.map((trip) => {
            const isSelected = trip.id === activeTripId;
            const daysCount = trip.stops?.reduce((s, st) => s + (st.nights || 0), 0) || 0;

            return (
              <div
                key={trip.id}
                className={`saas-card-hover overflow-hidden flex flex-col justify-between cursor-pointer stagger-2 ${isSelected ? 'ring-2 ring-[#0284C7] border-[#0284C7]' : ''
                  }`}
                onClick={() => setActiveTripId(trip.id)}
              >
                <div>
                  {/* Cover Image & Status Badge */}
                  <div className="relative h-44 sm:h-48 overflow-hidden">
                    <img
                      src={trip.coverImage}
                      alt={trip.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase shadow-sm ${trip.status === 'Completed' ? 'bg-emerald-600 text-white' :
                          trip.status === 'Ongoing' ? 'bg-amber-500 text-white' : 'bg-[#0284C7] text-white'
                        }`}>
                        {trip.status}
                      </span>
                    </div>

                    <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white font-mono text-xs font-bold">
                      ₹{trip.totalBudget.toLocaleString()}
                    </div>
                  </div>

                  {/* Trip Details */}
                  <div className="p-4 sm:p-5 space-y-3">
                    <h3 className="font-heading font-bold text-lg sm:text-xl text-[#0F172A]">
                      {trip.name}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2">
                      {trip.description}
                    </p>

                    <div className="grid grid-cols-2 gap-2 text-xs font-mono text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                      <div>
                        <span className="text-slate-400 block text-[10px]">DURATION</span>
                        <span className="font-bold text-[#0F172A]">{daysCount} Days</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[10px]">CITIES</span>
                        <span className="font-bold text-[#0284C7]">{trip.stops?.length || 0} Cities</span>
                      </div>
                    </div>

                    {/* Progress Bar Indicator */}
                    <div className="space-y-1 pt-1">
                      <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                        <span>PLANNING PROGRESS</span>
                        <span className="font-bold text-[#0284C7]">{trip.progress}%</span>
                      </div>
                      <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-[#0284C7] h-full transition-all" style={{ width: `${trip.progress}%` }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Actions Footer */}
                <div className="p-4 sm:p-5 pt-0 flex items-center justify-between gap-2 border-t border-slate-100 mt-2">
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveTripId(trip.id);
                        onNavigate('builder');
                      }}
                      className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors touch-target"
                      title="Edit Itinerary"
                      aria-label="Edit Itinerary"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    {trips.length > 1 && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteTrip(trip.id);
                        }}
                        className="p-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 transition-colors touch-target"
                        title="Delete Trip"
                        aria-label="Delete Trip"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveTripId(trip.id);
                      onNavigate('itinerary-view');
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-heading font-bold text-xs transition-colors flex items-center gap-1.5 touch-target"
                  >
                    <span>View Trip</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}

