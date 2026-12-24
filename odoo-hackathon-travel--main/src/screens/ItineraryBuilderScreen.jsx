import React, { useState } from 'react';
import {
  Plus, MapPin, ArrowUp, ArrowDown, Trash2, Edit,
  Clock, DollarSign, Calendar, Check, X, Navigation, Layers, PieChart, Users, Copy, Share2
} from 'lucide-react';

export default function ItineraryBuilderScreen({ trip, onUpdateTrip, showToast }) {
  const [showAddStopModal, setShowAddStopModal] = useState(false);
  const [activeStopForActivity, setActiveStopForActivity] = useState(null);
  const [mobileTab, setMobileTab] = useState('canvas'); // 'sequence' | 'canvas' | 'summary'
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteCopied, setInviteCopied] = useState(false);

  const [newStopData, setNewStopData] = useState({
    cityName: '',
    code: '',
    country: '',
    nights: 2,
    transportType: 'Direct Flight'
  });

  const [newActivityData, setNewActivityData] = useState({
    title: '',
    category: 'Sightseeing',
    cost: 2500,
    time: '10:00',
    duration: '2h',
    day: 1,
    location: '',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=400&q=80'
  });

  if (!trip) return null;

  // Reorder city stops up/down
  const moveStop = (index, direction) => {
    const newStops = [...trip.stops];
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= newStops.length) return;
    const temp = newStops[index];
    newStops[index] = newStops[targetIdx];
    newStops[targetIdx] = temp;

    onUpdateTrip({
      ...trip,
      stops: newStops,
      routeCodes: newStops.map(s => s.code)
    });
    if (showToast) showToast('City stops reordered', 'success');
  };

  const removeStop = (stopId) => {
    const updatedStops = trip.stops.filter(s => s.id !== stopId);
    onUpdateTrip({
      ...trip,
      stops: updatedStops,
      routeCodes: updatedStops.map(s => s.code)
    });
    if (showToast) showToast('Stop removed from route', 'info');
  };

  const handleAddStopSubmit = (e) => {
    e.preventDefault();
    if (!newStopData.cityName.trim()) return;

    const code = newStopData.code.trim().toUpperCase() || newStopData.cityName.substring(0, 3).toUpperCase();
    const newStop = {
      id: `stop-${Date.now()}`,
      cityName: newStopData.cityName,
      code,
      country: newStopData.country || 'Destination',
      nights: Number(newStopData.nights),
      transportType: newStopData.transportType,
      activities: []
    };

    const updatedStops = [...trip.stops, newStop];
    onUpdateTrip({
      ...trip,
      stops: updatedStops,
      routeCodes: updatedStops.map(s => s.code)
    });

    setNewStopData({ cityName: '', code: '', country: '', nights: 2, transportType: 'Direct Flight' });
    setShowAddStopModal(false);
    if (showToast) showToast('New destination stop added!', 'success');
  };

  const handleAddActivitySubmit = (e) => {
    e.preventDefault();
    if (!newActivityData.title.trim() || !activeStopForActivity) return;

    const newAct = {
      id: `act-${Date.now()}`,
      title: newActivityData.title,
      category: newActivityData.category,
      cost: Number(newActivityData.cost),
      time: newActivityData.time,
      duration: newActivityData.duration,
      day: Number(newActivityData.day),
      completed: false,
      location: newActivityData.location || 'City Center',
      image: newActivityData.image
    };

    const updatedStops = trip.stops.map(stop => {
      if (stop.id === activeStopForActivity) {
        return {
          ...stop,
          activities: [...(stop.activities || []), newAct]
        };
      }
      return stop;
    });

    onUpdateTrip({ ...trip, stops: updatedStops });
    setNewActivityData({ title: '', category: 'Sightseeing', cost: 2500, time: '10:00', duration: '2h', day: 1, location: '', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=400&q=80' });
    setActiveStopForActivity(null);
    if (showToast) showToast('Activity added to itinerary!', 'success');
  };

  const removeActivity = (stopId, actId) => {
    const updatedStops = trip.stops.map(stop => {
      if (stop.id === stopId) {
        return {
          ...stop,
          activities: stop.activities.filter(a => a.id !== actId)
        };
      }
      return stop;
    });
    onUpdateTrip({ ...trip, stops: updatedStops });
    if (showToast) showToast('Activity deleted', 'info');
  };

  // Calculations for Right Summary Panel
  const totalDays = trip.stops?.reduce((sum, s) => sum + (s.nights || 0), 0) || 0;
  const totalActivitiesCount = trip.stops?.reduce((sum, s) => sum + (s.activities?.length || 0), 0) || 0;
  const totalEstimatedCost = trip.stops?.reduce((sum, s) => sum + (s.activities?.reduce((acc, a) => acc + (a.cost || 0), 0) || 0), 0) || 0;

  return (
    <div className="space-y-6 sm:space-y-8 pb-16 min-w-0">

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="badge-ocean text-[10px]">INTERACTIVE ENGINE</span>
            <span className="text-xs font-mono text-slate-500">{trip.stops.length} CITIES LINKED</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0F172A]">
            Itinerary Builder — {trip.name}
          </h1>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 self-start sm:self-auto">
          <button
            onClick={() => setShowInviteModal(true)}
            className="px-4 py-2 sm:py-3 bg-purple-50 text-purple-700 hover:bg-purple-100 font-heading font-bold rounded-xl flex items-center gap-2 border border-purple-200 transition-colors shadow-sm"
          >
            <Users className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>Invite</span>
          </button>
          <button
            onClick={() => setShowAddStopModal(true)}
            className="btn-ocean flex items-center justify-center gap-2 text-xs sm:text-sm font-bold shadow-md touch-target"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">+ Add Destination Stop</span>
            <span className="sm:hidden">Add Stop</span>
          </button>
        </div>
      </div>

      {/* Flight Route Visualizer Map */}
      <section className="saas-card overflow-hidden bg-slate-900 text-white relative min-h-[160px] sm:min-h-[200px] flex items-center justify-center border-slate-800">
        <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#475569 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></div>
          <span className="text-[10px] font-mono font-bold tracking-widest text-slate-300">LIVE ROUTE RADAR</span>
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-center gap-2 sm:gap-6 p-8 w-full max-w-4xl mx-auto">
          {trip.stops.map((stop, idx) => (
            <React.Fragment key={stop.id}>
              <div className="flex flex-col items-center gap-2 group">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-cyan-400 bg-slate-800 flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.4)] group-hover:scale-110 transition-transform">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400" />
                </div>
                <span className="text-xs sm:text-sm font-heading font-bold text-slate-200">{stop.code}</span>
              </div>
              {idx < trip.stops.length - 1 && (
                <div className="flex-1 min-w-[30px] sm:min-w-[50px] mx-1 sm:mx-2 relative flex items-center justify-center">
                  <div className="absolute w-full h-[2px] bg-slate-700"></div>
                  <div className="absolute w-full h-[2px] bg-cyan-400 opacity-50" style={{ background: 'linear-gradient(90deg, transparent, #22d3ee, transparent)', animation: 'slide-right 2s infinite linear' }}></div>
                  <Navigation className="w-3 h-3 sm:w-4 sm:h-4 text-cyan-400 rotate-90 relative z-10 animate-float" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* Segmented Mobile / Tablet View Switcher (<1024px) */}
      <div className="lg:hidden flex items-center bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
        <button
          onClick={() => setMobileTab('sequence')}
          className={`flex-1 py-2 rounded-xl text-xs font-heading font-bold transition-all text-center touch-target ${mobileTab === 'sequence'
            ? 'bg-[#0284C7] text-white shadow-sm'
            : 'text-slate-600 hover:text-[#0F172A]'
            }`}
        >
          Route Sequence
        </button>
        <button
          onClick={() => setMobileTab('canvas')}
          className={`flex-1 py-2 rounded-xl text-xs font-heading font-bold transition-all text-center touch-target ${mobileTab === 'canvas'
            ? 'bg-[#0284C7] text-white shadow-sm'
            : 'text-slate-600 hover:text-[#0F172A]'
            }`}
        >
          Itinerary ({totalActivitiesCount})
        </button>
        <button
          onClick={() => setMobileTab('summary')}
          className={`flex-1 py-2 rounded-xl text-xs font-heading font-bold transition-all text-center touch-target ${mobileTab === 'summary'
            ? 'bg-[#0284C7] text-white shadow-sm'
            : 'text-slate-600 hover:text-[#0F172A]'
            }`}
        >
          Summary
        </button>
      </div>

      {/* 3-Column Layout on Desktop, Controlled Tabs on Mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">

        {/* Left Sidebar (3 Cols): City Route Sequence */}
        <div className={`lg:col-span-3 space-y-4 ${mobileTab === 'sequence' ? 'block' : 'hidden lg:block'}`}>
          <div className="saas-card p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h3 className="font-heading font-bold text-base text-[#0F172A]">City Route Sequence</h3>
              <span className="badge-ocean text-[10px]">{trip.stops.length} STOPS</span>
            </div>

            <div className="space-y-3">
              {trip.stops.map((stop, index) => (
                <div
                  key={stop.id}
                  className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-6 h-6 rounded-full bg-[#0284C7] text-white font-mono text-xs font-bold flex items-center justify-center flex-shrink-0">
                      {index + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="font-heading font-bold text-sm text-[#0F172A] truncate">{stop.cityName}</div>
                      <div className="text-[10px] font-mono text-slate-500">{stop.code} • {stop.nights} Nights</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button
                      onClick={() => moveStop(index, -1)}
                      disabled={index === 0}
                      className="p-1.5 rounded-lg bg-white hover:bg-slate-200 text-slate-700 disabled:opacity-30 border border-slate-200 touch-target"
                      title="Move Up"
                      aria-label="Move Up"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => moveStop(index, 1)}
                      disabled={index === trip.stops.length - 1}
                      className="p-1.5 rounded-lg bg-white hover:bg-slate-200 text-slate-700 disabled:opacity-30 border border-slate-200 touch-target"
                      title="Move Down"
                      aria-label="Move Down"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowAddStopModal(true)}
              className="w-full py-2.5 rounded-xl border border-dashed border-[#0284C7] text-[#0284C7] font-heading font-semibold text-xs hover:bg-[#0284C7]/5 transition-colors flex items-center justify-center gap-1 touch-target"
            >
              <Plus className="w-4 h-4" />
              <span>Add Stop</span>
            </button>
          </div>
        </div>

        {/* Main Canvas (6 Cols): Day-by-Day Activity Builder */}
        <div className={`lg:col-span-6 space-y-6 ${mobileTab === 'canvas' ? 'block' : 'hidden lg:block'}`}>
          {trip.stops.map((stop, sIdx) => {
            const stopCost = (stop.activities || []).reduce((sum, a) => sum + (a.cost || 0), 0);

            return (
              <div key={stop.id} className="saas-card p-5 sm:p-6 space-y-4">

                {/* City Header */}
                <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="badge-ocean text-[10px]">STOP {sIdx + 1}: {stop.code}</span>
                      <span className="text-xs font-mono text-slate-500">{stop.nights} Nights • {stop.country}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-heading font-bold text-[#0F172A] mt-0.5">
                      {stop.cityName}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 self-start xs:self-auto">
                    <span className="font-mono font-bold text-xs sm:text-sm text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                      {trip.currency}{stopCost.toLocaleString()}
                    </span>
                    {trip.stops.length > 1 && (
                      <button
                        onClick={() => removeStop(stop.id)}
                        className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 touch-target"
                        title="Remove Stop"
                        aria-label="Remove Stop"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Hotel & Transit Bar */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200/80 text-xs font-mono text-slate-700">
                  <div>
                    <span className="text-slate-400 block text-[10px]">HOTEL</span>
                    <span className="font-bold">{stop.accommodation || 'City Center Resort'}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">TRANSIT</span>
                    <span className="font-bold text-[#0284C7]">{stop.transportType}</span>
                  </div>
                </div>

                {/* Day-by-Day Activity List */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                    <span>ACTIVITIES ({stop.activities?.length || 0})</span>
                    <span className="hidden sm:inline">DRAG OR EDIT ACTIVITIES</span>
                  </div>

                  {(!stop.activities || stop.activities.length === 0) ? (
                    <div className="p-5 rounded-2xl border-2 border-dashed border-slate-200 text-center text-xs text-slate-500 font-mono">
                      No activities added yet. Click "+ Add Activity" to customize your day.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {stop.activities.map((act) => (
                        <div
                          key={act.id}
                          className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-[#0284C7] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                        >
                          <div className="flex items-start gap-3">
                            <img
                              src={act.image}
                              alt={act.title}
                              className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl object-cover flex-shrink-0"
                            />
                            <div className="space-y-1 min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${act.category === 'Meals' ? 'bg-amber-100 text-amber-800' :
                                  act.category === 'Transport' ? 'bg-blue-100 text-blue-800' :
                                    act.category === 'Adventure' ? 'bg-emerald-100 text-emerald-800' : 'bg-purple-100 text-purple-800'
                                  }`}>
                                  {act.category}
                                </span>
                                <span className="text-xs font-mono text-slate-500 flex items-center gap-1">
                                  <Clock className="w-3 h-3 text-[#0284C7]" /> {act.time} ({act.duration})
                                </span>
                              </div>

                              <h4 className="font-heading font-bold text-sm sm:text-base text-[#0F172A] leading-snug">
                                {act.title}
                              </h4>
                              <p className="text-xs text-slate-500 font-mono truncate">{act.location || stop.cityName}</p>
                            </div>
                          </div>

                          <div className="flex items-center justify-between sm:flex-col sm:items-end gap-2 border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-100">
                            <span className="font-mono font-bold text-sm text-[#0F172A]">
                              {trip.currency}{act.cost.toLocaleString()}
                            </span>

                            <button
                              onClick={() => removeActivity(stop.id, act.id)}
                              className="text-slate-400 hover:text-red-600 transition-colors p-2 touch-target"
                              title="Delete Activity"
                              aria-label="Delete Activity"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Add Activity Button */}
                <button
                  onClick={() => setActiveStopForActivity(stop.id)}
                  className="w-full py-2.5 rounded-xl border border-dashed border-[#0284C7] bg-[#0284C7]/5 text-[#0284C7] hover:bg-[#0284C7]/10 font-heading font-bold text-xs transition-colors flex items-center justify-center gap-1.5 touch-target"
                >
                  <Plus className="w-4 h-4" />
                  <span>+ Add Activity to {stop.cityName}</span>
                </button>

              </div>
            );
          })}
        </div>

        {/* Right Sidebar (3 Cols): Trip Summary Box */}
        <div className={`lg:col-span-3 space-y-4 ${mobileTab === 'summary' ? 'block' : 'hidden lg:block'}`}>
          <div className="saas-card p-5 sm:p-6 space-y-4 lg:sticky lg:top-28">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="font-heading font-bold text-lg text-[#0F172A]">Trip Summary</h3>
              <span className="badge-ocean text-[10px]">TOTAL EXPENSE AUDIT</span>
            </div>

            <div className="space-y-3 text-xs font-mono">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500">TOTAL DAYS</span>
                <span className="font-bold text-[#0F172A]">{totalDays} Days</span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500">CITIES LINKED</span>
                <span className="font-bold text-[#0284C7]">{trip.stops.length} Cities</span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500">ACTIVITIES</span>
                <span className="font-bold text-[#0F172A]">{totalActivitiesCount} Experiences</span>
              </div>

              <div className="border-t border-slate-100 pt-3 flex items-center justify-between">
                <span className="text-slate-500">ESTIMATED COST</span>
                <span className="font-mono font-extrabold text-base sm:text-lg text-emerald-600">₹{totalEstimatedCost.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={() => onNavigate('itinerary-view')}
              className="w-full btn-ocean py-2.5 font-heading text-xs font-bold text-center touch-target"
            >
              View Full Timeline →
            </button>
          </div>
        </div>

      </div>

      {/* Modal: Add Destination Stop */}
      {showAddStopModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full rounded-3xl p-5 sm:p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95 border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-heading font-bold text-lg text-[#0F172A]">Add Stop to Route</h3>
              <button onClick={() => setShowAddStopModal(false)} className="p-2 rounded-lg hover:bg-slate-100 touch-target" aria-label="Close">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddStopSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-heading font-bold text-slate-700 uppercase mb-1">City Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Kyoto"
                  value={newStopData.cityName}
                  onChange={(e) => setNewStopData({ ...newStopData, cityName: e.target.value })}
                  className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 font-heading text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-heading font-bold text-slate-700 uppercase mb-1">Airport Code</label>
                  <input
                    type="text"
                    maxLength="3"
                    placeholder="UKY"
                    value={newStopData.code}
                    onChange={(e) => setNewStopData({ ...newStopData, code: e.target.value.toUpperCase() })}
                    className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 font-mono font-bold text-center text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-heading font-bold text-slate-700 uppercase mb-1">Country</label>
                  <input
                    type="text"
                    placeholder="Japan"
                    value={newStopData.country}
                    onChange={(e) => setNewStopData({ ...newStopData, country: e.target.value })}
                    className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-heading font-bold text-slate-700 uppercase mb-1">Nights Stay</label>
                  <input
                    type="number"
                    min="1"
                    value={newStopData.nights}
                    onChange={(e) => setNewStopData({ ...newStopData, nights: e.target.value })}
                    className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 font-mono text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-heading font-bold text-slate-700 uppercase mb-1">Transport</label>
                  <select
                    value={newStopData.transportType}
                    onChange={(e) => setNewStopData({ ...newStopData, transportType: e.target.value })}
                    className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono"
                  >
                    <option value="Direct Flight">Direct Flight</option>
                    <option value="Bullet Train">Bullet Train</option>
                    <option value="Express Train">Express Train</option>
                    <option value="Private Car">Private Car</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddStopModal(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 font-heading text-xs font-bold text-slate-700 touch-target"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-ocean text-xs font-bold touch-target">
                  Add Stop
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Add Activity */}
      {activeStopForActivity && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full rounded-3xl p-5 sm:p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95 border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-heading font-bold text-lg text-[#0F172A]">Add Activity</h3>
              <button onClick={() => setActiveStopForActivity(null)} className="p-2 rounded-lg hover:bg-slate-100 touch-target" aria-label="Close">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddActivitySubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-heading font-bold text-slate-700 uppercase mb-1">Activity Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Louvre Priority Guided Walk"
                  value={newActivityData.title}
                  onChange={(e) => setNewActivityData({ ...newActivityData, title: e.target.value })}
                  className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 font-heading text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-heading font-bold text-slate-700 uppercase mb-1">Category</label>
                  <select
                    value={newActivityData.category}
                    onChange={(e) => setNewActivityData({ ...newActivityData, category: e.target.value })}
                    className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-heading font-bold"
                  >
                    <option value="Sightseeing">Sightseeing</option>
                    <option value="Food">Food & Meals</option>
                    <option value="Adventure">Adventure</option>
                    <option value="Culture">Culture</option>
                    <option value="Hotel">Hotel</option>
                    <option value="Transport">Transport</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-heading font-bold text-slate-700 uppercase mb-1">Cost (₹)</label>
                  <input
                    type="number"
                    step="100"
                    value={newActivityData.cost}
                    onChange={(e) => setNewActivityData({ ...newActivityData, cost: e.target.value })}
                    className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 font-mono font-bold text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-xs font-heading font-bold text-slate-700 uppercase mb-1">Time</label>
                  <input
                    type="time"
                    value={newActivityData.time}
                    onChange={(e) => setNewActivityData({ ...newActivityData, time: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 font-mono text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-heading font-bold text-slate-700 uppercase mb-1">Duration</label>
                  <input
                    type="text"
                    placeholder="2h"
                    value={newActivityData.duration}
                    onChange={(e) => setNewActivityData({ ...newActivityData, duration: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 font-mono text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-heading font-bold text-slate-700 uppercase mb-1">Day #</label>
                  <input
                    type="number"
                    min="1"
                    value={newActivityData.day}
                    onChange={(e) => setNewActivityData({ ...newActivityData, day: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 font-mono text-xs"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setActiveStopForActivity(null)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 font-heading text-xs font-bold text-slate-700 touch-target"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-ocean text-xs font-bold touch-target">
                  Add Activity
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 4) INVITE COLLABORATORS MODAL */}
      {showInviteModal && (
        <div className="fixed inset-0 z-[60] bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-heading font-extrabold text-[#0F172A] flex items-center gap-2">
                  <Users className="w-5 h-5 text-purple-600" /> Invite Collaborators
                </h2>
                <button onClick={() => setShowInviteModal(false)} className="text-slate-400 hover:text-slate-600">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <p className="text-sm text-slate-500 font-mono">
                Share this trip with your friends to let them view, edit, and collaborate in real-time.
              </p>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between gap-3 overflow-hidden">
                <span className="font-mono text-sm text-slate-600 truncate">https://globetrotter.io/invite/x8j92k</span>
                <button
                  onClick={() => {
                    setInviteCopied(true);
                    setTimeout(() => setInviteCopied(false), 2000);
                  }}
                  className="p-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg flex-shrink-0 transition-colors"
                >
                  {inviteCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div>
                <h3 className="text-xs font-bold text-slate-400 mb-3 uppercase tracking-wider">Active Collaborators</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-xl border border-purple-100">
                    <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-xs ring-2 ring-purple-200">
                      M
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-slate-900">You</p>
                      <p className="text-xs text-slate-500">Owner (Editing)</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <img src="https://i.pravatar.cc/150?u=rohit" alt="Rohit" className="w-8 h-8 rounded-full ring-2 ring-emerald-200 object-cover" />
                    <div className="flex-1">
                      <p className="text-sm font-bold text-slate-900">Rohit S.</p>
                      <p className="text-xs text-emerald-600 font-mono">● Online</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}

