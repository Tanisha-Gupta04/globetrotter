import React, { useState } from 'react';
import { Compass, Plus, MapPin, Calendar, PieChart, Share2, Menu, X, ChevronDown } from 'lucide-react';

export default function Header({ activeTab, setActiveTab, trips, activeTripId, setActiveTripId }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Compass },
    { id: 'create-trip', label: 'Plan New Trip', icon: Plus },
    { id: 'builder', label: 'Route Builder', icon: MapPin },
    { id: 'itinerary', label: 'Itinerary View', icon: Calendar },
    { id: 'budget', label: 'Budget & Cost', icon: PieChart },
    { id: 'public', label: 'Public View', icon: Share2 },
  ];

  return (
    <header className="bg-[#FFF8F0] border-b-2 border-[#2B2118]/12 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Playful Travel Journal Stamp */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="w-11 h-11 rounded-2xl bg-[#FF6B4A] text-white flex items-center justify-center font-heading font-bold text-xl shadow-sm transform transition-transform hover:rotate-6">
              {/* Custom Plane Icon */}
              <svg className="w-6 h-6 fill-current -rotate-12" viewBox="0 0 24 24">
                <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-heading font-bold text-2xl tracking-tight text-[#2B2118]">
                  Globe<span className="text-[#FF6B4A]">Trotter</span>
                </span>
                <span className="badge-yellow">
                  TRAVEL JOURNAL
                </span>
              </div>
              <p className="text-xs font-mono text-[#2B2118]/60">
                PERSONAL ITINERARY NOTEBOOK
              </p>
            </div>
          </div>

          {/* Active Trip Rounded Selector */}
          <div className="hidden lg:flex items-center bg-white border-2 border-[#2B2118]/15 rounded-xl px-3.5 py-1.5 gap-2 shadow-sm">
            <span className="text-xs font-mono font-bold text-[#2B2118]/60 uppercase">ACTIVE TRIP:</span>
            <div className="relative">
              <select
                value={activeTripId}
                onChange={(e) => setActiveTripId(e.target.value)}
                className="bg-transparent font-heading font-bold text-base text-[#2B2118] focus:outline-none cursor-pointer pr-6 appearance-none"
                aria-label="Select Active Trip"
              >
                {trips.map(trip => (
                  <option key={trip.id} value={trip.id} className="bg-[#FFF8F0] text-[#2B2118]">
                    {trip.name} ({trip.stops.length} stops)
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-[#FF6B4A] absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              if (item.id === 'create-trip') {
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className="btn-journal-coral flex items-center gap-2 ml-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Plan New Trip</span>
                  </button>
                );
              }

              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl font-heading text-base transition-all ${
                    isActive
                      ? 'bg-[#2B2118] text-[#FFF8F0] font-bold shadow-sm'
                      : 'text-[#2B2118]/80 hover:text-[#2B2118] hover:bg-white'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#FFC857]' : 'text-[#2B2118]'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Mobile Menu Toggle Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-white border border-[#2B2118]/15 text-[#2B2118]"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FFF8F0] border-b-2 border-[#2B2118]/15 px-4 pt-3 pb-6 space-y-3">
          <div>
            <label className="text-xs font-mono font-bold uppercase text-[#2B2118]/60 block mb-1">Select Trip:</label>
            <select
              value={activeTripId}
              onChange={(e) => {
                setActiveTripId(e.target.value);
                setMobileMenuOpen(false);
              }}
              className="w-full bg-white text-[#2B2118] font-heading font-bold text-base p-2.5 rounded-xl border border-[#2B2118]/15"
            >
              {trips.map(trip => (
                <option key={trip.id} value={trip.id} className="bg-[#FFF8F0] text-[#2B2118]">
                  {trip.name} ({trip.stops.length} stops)
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left font-heading text-lg ${
                    item.id === 'create-trip'
                      ? 'btn-journal-coral w-full mt-2'
                      : isActive
                      ? 'bg-[#2B2118] text-[#FFF8F0] font-bold'
                      : 'text-[#2B2118] bg-white border border-[#2B2118]/10'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${item.id !== 'create-trip' && isActive ? 'text-[#FFC857]' : ''}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
