import React, { useState } from 'react';
import {
  Globe, Compass, MapPin, Calendar, PieChart, Share2,
  User, Shield, Bell, Plus, Menu, X, ChevronDown, LogOut, Package, Map
} from 'lucide-react';

export default function Navbar({
  activeTab,
  setActiveTab,
  trips = [],
  activeTripId,
  setActiveTripId,
  user,
  isAuthenticated,
  onLogout
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const navLinks = [
    { id: 'dashboard', label: 'Home', icon: Compass },
    { id: 'builder', label: 'Itinerary', icon: Map },
    { id: 'my-trips', label: 'Trips', icon: MapPin, hideOnDesktop: true },
    { id: 'explore', label: 'Explore', icon: Globe, hideOnDesktop: true },
    { id: 'activity-search', label: 'Activities', icon: Compass, hideOnDesktop: true },
    { id: 'calendar', label: 'Calendar', icon: Calendar, hideOnDesktop: true },
    { id: 'budget', label: 'Budget', icon: PieChart },
    { id: 'packing-list', label: 'Packing', icon: Package },
    { id: 'shared-view', label: 'Shared', icon: Share2, hideOnDesktop: true },
    { id: 'admin', label: 'Admin', icon: Shield, hideOnDesktop: true },
  ];

  return (
    <>
      {/* Top Navigation Bar (Desktop & Tablet) */}
      <header className="fixed top-0 left-0 right-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-subtle transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">

            {/* Brand Logo & Tagline */}
            <div className="flex items-center gap-2.5 sm:gap-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr from-[#0284C7] to-[#0EA5E9] text-white flex items-center justify-center shadow-md transform transition-transform hover:scale-105">
                <Globe className="w-5 h-5 sm:w-6 sm:h-6 animate-pulse-glow" />
              </div>
              <div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="font-heading font-extrabold text-xl sm:text-2xl tracking-tight text-[#0F172A]">
                    Globe<span className="text-[#0284C7]">Trotter</span>
                  </span>
                  <span className="badge-ocean text-[9px] sm:text-[10px] hidden xs:inline-block">SAAS v2.5</span>
                </div>
                <p className="text-[10px] sm:text-[11px] font-mono text-slate-500 tracking-wider hidden sm:block">
                  DREAM. PLAN. EXPLORE.
                </p>
              </div>
            </div>

            {/* Active Trip Quick Selector (Desktop & Large Tablet) */}
            {isAuthenticated && trips.length > 0 && (
              <div className="hidden lg:flex items-center bg-slate-100/80 border border-slate-200 rounded-xl px-3 py-1.5 gap-2">
                <span className="text-[11px] font-mono font-bold text-slate-500 uppercase">ACTIVE TRIP:</span>
                <div className="relative">
                  <select
                    value={activeTripId}
                    onChange={(e) => setActiveTripId(e.target.value)}
                    className="bg-transparent font-heading font-bold text-xs sm:text-sm text-[#0F172A] focus:outline-none cursor-pointer pr-6 appearance-none max-w-[180px] truncate"
                    aria-label="Select Active Trip"
                  >
                    {trips.map(trip => (
                      <option key={trip.id} value={trip.id} className="bg-white text-[#0F172A]">
                        {trip.name} ({trip.stops.length} stops)
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#0284C7] absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            )}

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 overflow-x-hidden">
              {navLinks.filter(l => !l.hideOnDesktop).map((link) => {
                const Icon = link.icon;
                const isActive = activeTab === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => setActiveTab(link.id)}
                    className={`flex items-center gap-1 xl:gap-1.5 px-2 py-1.5 xl:px-2.5 xl:py-2 rounded-xl text-[11px] xl:text-xs font-semibold whitespace-nowrap transition-all ${isActive
                      ? 'bg-[#0284C7]/10 text-[#0284C7] border-b-2 border-[#0284C7]'
                      : 'text-slate-600 hover:text-[#0F172A] hover:bg-slate-100/60'
                      }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-[#0284C7]' : ''}`} />
                    <span>{link.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Right Actions: Admin + Plan New Trip CTA + Notifications + Profile Avatar */}
            <div className="flex items-center gap-2 xl:gap-3 shrink-0">
              {isAuthenticated && user?.role === 'Admin' && (
                <button
                  onClick={() => setActiveTab('admin')}
                  className="hidden lg:flex items-center gap-1.5 p-2 rounded-xl text-slate-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors touch-target shrink-0 font-bold text-xs"
                  title="Admin Dashboard"
                >
                  <Shield className="w-4 h-4 text-[#0D9488]" />
                  <span className="hidden xl:inline text-[#0D9488]">Admin</span>
                </button>
              )}

              <button
                onClick={() => setActiveTab('create-trip')}
                className="hidden sm:flex items-center gap-1.5 btn-ocean font-heading font-bold text-[11px] xl:text-xs py-2 px-3 xl:px-4 whitespace-nowrap shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>+ Plan New Trip</span>
              </button>

              {/* Notification Indicator */}
              <button
                onClick={() => setActiveTab('settings')}
                className="p-2 sm:p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 relative transition-colors touch-target"
                aria-label="Notifications"
              >
                <Bell className="w-5 h-5" />
                <span className="w-2 h-2 rounded-full bg-[#0284C7] absolute top-2 right-2 border-2 border-white" />
              </button>

              {/* User Profile Avatar Dropdown OR Login Button */}
              {isAuthenticated && user ? (
                <div className="relative">
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-2 p-1 rounded-full border border-slate-200 hover:border-[#0284C7] transition-all touch-target"
                    aria-label="User Menu"
                  >
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover"
                    />
                  </button>

                  {userDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-card-hover border border-slate-200 py-2 z-50 animate-in fade-in zoom-in-95">
                      <div className="px-4 py-2 border-b border-slate-100">
                        <div className="font-heading font-bold text-sm text-[#0F172A]">{user.name}</div>
                        <div className="text-xs text-slate-500 font-mono truncate">{user.email}</div>
                      </div>

                      <button
                        onClick={() => {
                          setActiveTab('settings');
                          setUserDropdownOpen(false);
                        }}
                        className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2 font-medium"
                      >
                        <User className="w-4 h-4 text-[#0284C7]" />
                        <span>Profile & Settings</span>
                      </button>

                      {user?.role === 'Admin' && (
                        <button
                          onClick={() => {
                            setActiveTab('admin');
                            setUserDropdownOpen(false);
                          }}
                          className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2 font-medium"
                        >
                          <Shield className="w-4 h-4 text-[#0D9488]" />
                          <span>Admin Analytics</span>
                        </button>
                      )}

                      <div className="border-t border-slate-100 my-1" />

                      <button
                        onClick={() => {
                          onLogout();
                          setUserDropdownOpen(false);
                        }}
                        className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 font-medium"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Log Out</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => setActiveTab('login')}
                  className="btn-ocean py-2 px-6 rounded-xl font-heading font-bold text-sm"
                >
                  Sign In
                </button>
              )}

              {/* Mobile / Tablet Drawer Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 touch-target"
                aria-label="Toggle Mobile Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>

            </div>
          </div>
        </div>
      </header>
      {/* Spacer to compensate for fixed header */}
      <div className="h-16 sm:h-20" />

      {/* Slide-out Mobile & Tablet Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex justify-end">
          {/* Backdrop Overlay */}
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm animate-fade-in"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer Content Container */}
          <aside className="relative w-4/5 max-w-sm bg-white h-full shadow-2xl flex flex-col justify-between z-50 animate-drawer-in overflow-y-auto">
            <div className="p-6 space-y-6">
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-[#0284C7] text-white flex items-center justify-center font-bold">
                    <Globe className="w-4 h-4" />
                  </div>
                  <span className="font-heading font-extrabold text-xl text-[#0F172A]">
                    Globe<span className="text-[#0284C7]">Trotter</span>
                  </span>
                </div>

                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200"
                  aria-label="Close Menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Active Trip Quick Switcher in Drawer */}
              <div className="space-y-1.5 bg-slate-50 p-3 rounded-2xl border border-slate-200">
                <label className="text-[11px] font-mono font-bold text-slate-500 uppercase block">ACTIVE TRIP:</label>
                <select
                  value={activeTripId}
                  onChange={(e) => {
                    setActiveTripId(e.target.value);
                    setMobileMenuOpen(false);
                  }}
                  className="w-full bg-white text-[#0F172A] font-heading font-bold text-sm p-2.5 rounded-xl border border-slate-200 shadow-sm"
                >
                  {trips.map(trip => (
                    <option key={trip.id} value={trip.id}>
                      {trip.name} ({trip.stops.length} stops)
                    </option>
                  ))}
                </select>
              </div>

              {/* Drawer Navigation Links */}
              <div className="space-y-1.5">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  const isActive = activeTab === link.id;
                  return (
                    <button
                      key={link.id}
                      onClick={() => {
                        setActiveTab(link.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-sm font-heading font-semibold transition-all ${isActive
                        ? 'bg-[#0284C7] text-white font-bold shadow-md'
                        : 'text-slate-700 hover:bg-slate-100'
                        }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{link.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Plan New Trip CTA Button in Drawer */}
              <div className="pt-2">
                <button
                  onClick={() => {
                    setActiveTab('create-trip');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full btn-ocean font-heading font-bold text-sm py-3 flex items-center justify-center gap-2 shadow-lg"
                >
                  <Plus className="w-5 h-5" />
                  <span>+ Plan New Trip</span>
                </button>
              </div>
            </div>

            {/* Drawer User Info Footer */}
            <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover border border-slate-200" />
                <div className="text-left">
                  <div className="font-heading font-bold text-sm text-[#0F172A]">{user.name}</div>
                  <div className="text-[11px] font-mono text-slate-500 truncate max-w-[140px]">{user.email}</div>
                </div>
              </div>

              <button
                onClick={() => {
                  onLogout();
                  setMobileMenuOpen(false);
                }}
                className="p-2 rounded-xl text-red-600 hover:bg-red-50"
                aria-label="Log Out"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Responsive Mobile Bottom Navigation Bar (<768px) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200 px-4 py-2 shadow-2xl flex items-center justify-around">
        {[
          { id: 'dashboard', label: 'Home', icon: Compass },
          { id: 'my-trips', label: 'Trips', icon: MapPin },
          { id: 'create-trip', label: 'Plan', icon: Plus, highlight: true },
          { id: 'explore', label: 'Explore', icon: Globe },
          { id: 'settings', label: 'Profile', icon: User },
        ].map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          if (item.highlight) {
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className="w-12 h-12 rounded-full bg-[#0284C7] text-white flex items-center justify-center shadow-lg -mt-5 border-4 border-white active:scale-95 transition-transform"
                aria-label="Plan New Trip"
              >
                <Plus className="w-6 h-6" />
              </button>
            );
          }

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-0.5 text-[10px] font-medium transition-colors touch-target ${isActive ? 'text-[#0284C7] font-bold' : 'text-slate-500 hover:text-[#0F172A]'
                }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}

