import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { POPULAR_DESTINATIONS } from '../data/mockData';
import {
  Plus, Compass, MapPin, Calendar, DollarSign,
  ArrowRight, Star, Plane, Clock, TrendingUp, Package,
  CloudSun, Trophy, Award, Hexagon, Play, X
} from 'lucide-react';

export default function DashboardScreen({ user, trips = [], activeTripId, setActiveTripId, onNavigate, isAuthenticated }) {
  const [showDemoModal, setShowDemoModal] = useState(false);
  const activeTrip = trips.length > 0 ? (trips.find(t => t.id === activeTripId) || trips[0]) : null;

  const totalSpent = trips.length > 0 ? trips.reduce((acc, t) => acc + (t.spentBudget || t.totalBudget), 0) : 0;
  const totalDaysCount = trips.length > 0 ? trips.reduce((acc, t) => acc + (t.stops?.reduce((s, st) => s + (st.nights || 0), 0) || 0), 0) : 0;

  return (
    <div className="space-y-6 sm:space-y-8 pb-16 min-w-0">

      {/* MAX LEVEL Full-Screen Cinematic Hero Section */}
      <section className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] -mt-8 mb-12 h-[75vh] min-h-[500px] flex items-center justify-center overflow-hidden group">

        {/* Deep Zoom Background Video */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?auto=format&fit=crop&w=2560&q=100"
            className="w-full h-full object-cover transform scale-110 group-hover:scale-100 transition-transform duration-[12s] ease-out brightness-[0.85]"
          >
            <source src="https://cdn.coverr.co/videos/coverr-a-beautiful-sunset-on-the-beach-3058/1080p.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-900/40 to-[#F8FAFC]" />
        </div>

        {/* Floating Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#0284C7]/20 rounded-full blur-[120px] pointer-events-none z-0" />

        {/* Content Container */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 flex flex-col items-center justify-center text-center space-y-6 sm:space-y-8">

          {isAuthenticated && user && (
            <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-400"></span>
              </span>
              <span className="text-[10px] sm:text-xs font-mono font-bold text-slate-200 tracking-[0.2em] uppercase">WELCOME BACK, {user?.name?.split(' ')[0] || 'User'}</span>
            </div>
          )}

          {!isAuthenticated && (
            <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
              <span className="text-[10px] sm:text-xs font-mono font-bold text-slate-200 tracking-[0.2em] uppercase">THE #1 AI TRAVEL COMPANION</span>
            </div>
          )}

          <h1 className="text-5xl sm:text-7xl lg:text-[5.5rem] font-heading font-extrabold text-white leading-[1.1] tracking-tight drop-shadow-2xl">
            Design Your Next <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400">
              Masterpiece.
            </span>
          </h1>

          <p className="text-base sm:text-xl text-slate-300 max-w-2xl font-medium drop-shadow-lg leading-relaxed">
            Experience the world's most breathtaking destinations. Plan, execute, and track your global expeditions with our intelligent travel engine.
          </p>

          <div className="flex flex-col flex-wrap sm:flex-row items-center gap-4 sm:gap-6 pt-4 w-full justify-center">
            <button
              onClick={() => isAuthenticated ? onNavigate('create-trip') : onNavigate('login')}
              className="w-full sm:w-auto h-14 sm:h-[64px] px-8 sm:px-10 rounded-2xl bg-gradient-to-tr from-[#0284C7] to-cyan-500 hover:from-cyan-500 hover:to-[#0284C7] border border-transparent text-white font-heading font-bold text-sm sm:text-base transition-all shadow-[0_0_40px_rgba(2,132,199,0.4)] hover:shadow-[0_0_60px_rgba(34,211,238,0.6)] hover:-translate-y-1 flex items-center justify-center gap-3 touch-target"
            >
              <Plus className="w-5 h-5 flex-shrink-0" />
              <span>{isAuthenticated ? 'Plan Epic Voyage' : 'Sign In to Plan'}</span>
            </button>
            <button
              onClick={() => setShowDemoModal(true)}
              className="w-full sm:w-auto h-14 sm:h-[64px] px-8 sm:px-10 rounded-2xl bg-fuchsia-500/10 hover:bg-fuchsia-500/20 backdrop-blur-md border border-fuchsia-400/50 text-white font-heading font-bold text-sm sm:text-base transition-all hover:-translate-y-1 flex items-center justify-center gap-3 touch-target"
            >
              <Play className="w-5 h-5 text-fuchsia-400 fill-fuchsia-400 flex-shrink-0 animate-pulse" />
              <span>Watch Demo</span>
            </button>
            <button
              onClick={() => onNavigate('explore')}
              className="w-full sm:w-auto h-14 sm:h-[64px] px-8 sm:px-10 rounded-2xl bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/20 text-white font-heading font-bold text-sm sm:text-base transition-all hover:-translate-y-1 flex items-center justify-center gap-3 touch-target"
            >
              <Compass className="w-5 h-5 text-cyan-400 flex-shrink-0" />
              <span>Explore Destinations</span>
            </button>
          </div>
        </div>


      </section>

      {isAuthenticated && (
        <>
          {/* Gamification & Weather Widgets Grid */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 stagger-1">
            {/* Weather Widget */}
            <div className="saas-card-hover p-4 sm:p-5 flex items-center justify-between bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-amber-500 animate-float">
                  <CloudSun className="w-7 h-7" />
                </div>
                <div>
                  <p className="font-heading font-bold text-[#0F172A] text-lg">24°C Sunny</p>
                  <p className="text-xs font-mono text-slate-500 mt-0.5">Forecast for {trips[0]?.stops?.[0]?.cityName || 'Upcoming Trip'}</p>
                </div>
              </div>
              <div className="text-right hidden sm:block">
                <span className="badge-ocean bg-blue-100 text-blue-700 text-[10px]">LIVE</span>
              </div>
            </div>

            {/* Gamification Profile Status */}
            <div className="md:col-span-2 saas-card-hover p-4 sm:p-5 flex items-center justify-between border-[#0284C7]/20 bg-gradient-to-r from-white to-sky-50">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full border-2 border-[#0284C7] p-0.5">
                    <img src={user?.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=Tanisha&backgroundColor=e2e8f0"} alt="Avatar" className="w-full h-full rounded-full bg-slate-200" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-amber-400 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                    <Star className="w-3 h-3 text-white fill-white" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-heading font-bold text-[#0F172A] text-base">Level {Math.floor((trips.length * 600) / 1000) + 1} Explorer</h3>
                    <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-700 font-mono text-[10px] font-bold">{trips.length * 600} XP</span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    {trips.length > 0 ? (
                      <>
                        <span className="flex items-center gap-1 text-[10px] sm:text-xs font-bold text-slate-600 bg-white px-2 py-1 rounded shadow-sm border border-slate-100"><Trophy className="w-3 h-3 text-amber-500" /> Early Planner</span>
                        <span className="flex items-center gap-1 text-[10px] sm:text-xs font-bold text-slate-600 bg-white px-2 py-1 rounded shadow-sm border border-slate-100"><Hexagon className="w-3 h-3 text-emerald-500" /> Budget Saver</span>
                        {trips.length > 1 && <span className="flex items-center gap-1 text-[10px] sm:text-xs font-bold text-slate-600 bg-white px-2 py-1 rounded shadow-sm border border-slate-100"><Award className="w-3 h-3 text-purple-500" /> Frequent Flyer</span>}
                      </>
                    ) : (
                      <span className="flex items-center gap-1 text-[10px] sm:text-xs font-bold text-slate-600 bg-white px-2 py-1 rounded shadow-sm border border-slate-100">
                        <MapPin className="w-3 h-3 text-cyan-500" /> New Traveler
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Metrics Stat Cards Grid (4 Desktop, 2 Tablet, 1 Mobile) */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">

            {/* Metric 1 */}
            <div className="saas-card p-4 sm:p-5 space-y-3 stagger-1">
              <div className="flex items-center justify-between text-slate-500 text-[11px] sm:text-xs font-mono">
                <span>UPCOMING TRIP</span>
                <Plane className="w-4 h-4 text-[#0284C7]" />
              </div>
              <div className="text-xl sm:text-2xl font-heading font-bold text-[#0F172A] truncate">
                {activeTrip ? activeTrip.name : 'No Active Trip'}
              </div>
              <div className="text-[11px] sm:text-xs text-slate-500 font-mono truncate">
                {activeTrip ? `${activeTrip.stops.length} Cities • ${activeTrip.startDate}` : 'Plan a trip to begin'}
              </div>
            </div>

            <div className="saas-card p-4 sm:p-5 space-y-1">
              <div className="flex items-center justify-between text-slate-500 text-[11px] sm:text-xs font-mono">
                <span>TOTAL EXPEDITIONS</span>
                <MapPin className="w-4 h-4 text-[#0D9488]" />
              </div>
              <div className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0F172A]">
                {trips.length} Trips
              </div>
              <div className="text-[11px] sm:text-xs text-slate-500 font-mono">
                Across 12 global cities
              </div>
            </div>

            <div className="saas-card p-4 sm:p-5 space-y-1">
              <div className="flex items-center justify-between text-slate-500 text-[11px] sm:text-xs font-mono">
                <span>TRAVEL DAYS</span>
                <Calendar className="w-4 h-4 text-[#F59E0B]" />
              </div>
              <div className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0F172A]">
                {totalDaysCount} Days
              </div>
              <div className="text-[11px] sm:text-xs text-slate-500 font-mono">
                Planned itinerary duration
              </div>
            </div>

            <div className="saas-card p-4 sm:p-5 space-y-1">
              <div className="flex items-center justify-between text-slate-500 text-[11px] sm:text-xs font-mono">
                <span>TOTAL SPENDING</span>
                <DollarSign className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="text-2xl sm:text-3xl font-mono font-extrabold text-[#0F172A] truncate">
                ₹{totalSpent.toLocaleString()}
              </div>
              <div className="text-[11px] sm:text-xs text-slate-500 font-mono">
                Estimated budget total
              </div>
            </div>

          </section>

          {/* Featured Upcoming Trip Hero Card */}
          {activeTrip && (
            <section className="saas-card p-5 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 border-b border-slate-100 pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="badge-ocean text-[10px]">FEATURED UPCOMING TRIP</span>
                    <span className="text-[11px] sm:text-xs font-mono text-slate-500">{activeTrip.startDate} → {activeTrip.endDate}</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#0F172A]">
                    {activeTrip.name}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => {
                      setActiveTripId(activeTrip.id);
                      onNavigate('builder');
                    }}
                    className="btn-ocean px-3.5 py-2 text-xs font-heading font-bold flex items-center gap-1"
                  >
                    Itinerary
                  </button>

                  <button
                    onClick={() => {
                      setActiveTripId(activeTrip.id);
                      onNavigate('packing-list');
                    }}
                    className="px-3.5 py-2 rounded-xl bg-purple-100 text-purple-700 font-heading text-xs font-bold hover:bg-purple-200 transition-colors flex items-center gap-1 min-h-[44px]"
                  >
                    <Package className="w-3.5 h-3.5" />
                    <span>Packing</span>
                  </button>

                  <button
                    onClick={() => {
                      setActiveTripId(activeTrip.id);
                      onNavigate('itinerary-view');
                    }}
                    className="px-3.5 py-2 rounded-xl bg-slate-100 text-slate-700 font-heading text-xs font-bold hover:bg-slate-200 transition-colors flex items-center gap-1 min-h-[44px]"
                  >
                    <span>View Timeline</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-1 rounded-2xl overflow-hidden h-44 sm:h-full relative min-h-[160px]">
                  <img
                    src={activeTrip.coverImage}
                    alt={activeTrip.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent" />
                  <div className="absolute bottom-3 left-3 text-white font-mono text-xs font-bold">
                    {activeTrip.stops.length} CITIES LINKED
                  </div>
                </div>

                <div className="md:col-span-2 space-y-4 flex flex-col justify-between">
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {activeTrip.description}
                  </p>

                  {/* Stops Progress Bar */}
                  <div className="space-y-2 bg-slate-50 p-3.5 sm:p-4 rounded-2xl border border-slate-200/80">
                    <div className="flex items-center justify-between text-xs font-mono text-slate-600">
                      <span>ITINERARY PROGRESS</span>
                      <span className="font-bold text-[#0284C7]">{activeTrip.progress}% COMPLETE</span>
                    </div>
                    <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                      <div className="bg-[#0284C7] h-full transition-all" style={{ width: `${activeTrip.progress}%` }} />
                    </div>
                  </div>

                  {/* City Stop Chips */}
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                    {activeTrip.stops.map(stop => (
                      <span key={stop.id} className="px-2.5 py-1 rounded-xl bg-slate-100 text-[#0F172A] font-mono text-[11px] sm:text-xs font-bold border border-slate-200 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#0284C7]" />
                        {stop.cityName} ({stop.code})
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}
        </>
      )}

      {/* Explore Popular Destinations Grid (4 Desktop, 2 Tablet, 1 Mobile) */}
      <section className="space-y-4 sm:space-y-6">
        <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#0F172A]">
              Explore Popular Destinations
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Hand-picked global destinations for your next multi-city trip.
            </p>
          </div>

          <button
            onClick={() => onNavigate('explore')}
            className="text-xs font-heading font-bold text-[#0284C7] hover:underline flex items-center gap-1 self-start xs:self-auto"
          >
            <span>View All Destinations</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {POPULAR_DESTINATIONS.slice(0, 4).map((dest) => (
            <div
              key={dest.id}
              className="saas-card-hover overflow-hidden group cursor-pointer flex flex-col justify-between"
              onClick={() => onNavigate('explore')}
            >
              <div>
                <div className="relative h-44 sm:h-48 overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.cityName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-slate-900/70 backdrop-blur-md text-white font-mono text-xs font-bold flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-current" />
                    <span>{dest.popularity}</span>
                  </div>
                  <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-white/90 backdrop-blur-sm text-[10px] font-mono font-bold text-slate-900">
                    <span className="text-[#0284C7]">POPULAR</span>
                  </div>
                </div>

                <div className="p-4 sm:p-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-heading font-bold text-lg sm:text-xl text-[#0F172A]">
                      {dest.cityName}
                    </h3>
                    <span className="font-mono text-xs font-bold text-[#0284C7]">{dest.costIndex}</span>
                  </div>
                  <p className="text-xs text-slate-500 font-mono">{dest.country}</p>
                  <p className="text-xs text-slate-600 line-clamp-2 mt-1">
                    {dest.description}
                  </p>
                </div>
              </div>

              <div className="p-4 sm:p-5 pt-0">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onNavigate('explore');
                  }}
                  className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-[#0284C7] hover:text-white text-[#0F172A] font-heading font-bold text-xs transition-colors flex items-center justify-center gap-1.5 touch-target"
                >
                  <span>Explore Destination</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Demo Video Modal */}
      {showDemoModal && createPortal(
        <div className="fixed inset-0 z-[9999] bg-slate-950/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-300">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-6xl rounded-3xl shadow-2xl overflow-hidden flex flex-col relative animate-in zoom-in-95 duration-300">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 px-6 border-b border-slate-800 bg-slate-900">
              <div className="flex items-center gap-3">
                <Play className="w-5 h-5 text-fuchsia-400" />
                <h3 className="font-heading font-bold text-white text-lg">Platform Demo Walkthrough</h3>
              </div>
              <button
                onClick={() => setShowDemoModal(false)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors touch-target outline-none"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Video Player Container */}
            <div className="relative w-full h-[50vh] sm:h-[65vh] min-h-[250px] bg-black flex items-center justify-center rounded-b-3xl overflow-hidden">
              <video
                src="/demo-video.mp4"
                controls
                autoPlay
                className="w-full h-full object-contain"
                poster="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80"
              >
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>,
        document.body
      )}

    </div>
  );
}

