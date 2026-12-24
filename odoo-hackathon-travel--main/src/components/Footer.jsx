import React from 'react';
import { Globe, Heart, Shield, Sparkles } from 'lucide-react';

export default function Footer({ onNavigate }) {
  return (
    <footer className="bg-slate-900 text-slate-400 pt-12 pb-24 md:pb-12 mt-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand Column */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-[#0284C7] text-white flex items-center justify-center font-bold">
                <Globe className="w-5 h-5" />
              </div>
              <span className="font-heading font-extrabold text-xl text-white">
                Globe<span className="text-[#0284C7]">Trotter</span>
              </span>
            </div>
            <p className="text-xs font-mono text-[#0EA5E9] font-semibold">
              DREAM. PLAN. EXPLORE.
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              Empowering personalized multi-city travel planning across the globe. Simple, visual, and intelligent.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-2 text-xs">
            <h4 className="font-heading font-bold text-sm text-white uppercase tracking-wider mb-2">Explore Platform</h4>
            <ul className="space-y-2">
              <li><button onClick={() => onNavigate('dashboard')} className="hover:text-white transition-colors">Dashboard</button></li>
              <li><button onClick={() => onNavigate('my-trips')} className="hover:text-white transition-colors">My Trips</button></li>
              <li><button onClick={() => onNavigate('explore')} className="hover:text-white transition-colors">City Discovery</button></li>
              <li><button onClick={() => onNavigate('activity-search')} className="hover:text-white transition-colors">Activity Search</button></li>
            </ul>
          </div>

          {/* Tools & Views */}
          <div className="space-y-2 text-xs">
            <h4 className="font-heading font-bold text-sm text-white uppercase tracking-wider mb-2">Planning Tools</h4>
            <ul className="space-y-2">
              <li><button onClick={() => onNavigate('builder')} className="hover:text-white transition-colors">Itinerary Builder</button></li>
              <li><button onClick={() => onNavigate('itinerary-view')} className="hover:text-white transition-colors">Visual Timeline</button></li>
              <li><button onClick={() => onNavigate('calendar')} className="hover:text-white transition-colors">Travel Calendar</button></li>
              <li><button onClick={() => onNavigate('budget')} className="hover:text-white transition-colors">Financial Dashboard</button></li>
            </ul>
          </div>

          {/* Account & Public */}
          <div className="space-y-2 text-xs">
            <h4 className="font-heading font-bold text-sm text-white uppercase tracking-wider mb-2">Account & Shared</h4>
            <ul className="space-y-2">
              <li><button onClick={() => onNavigate('shared-view')} className="hover:text-white transition-colors">Public Shared Itinerary</button></li>
              <li><button onClick={() => onNavigate('settings')} className="hover:text-white transition-colors">User Profile & Settings</button></li>
              <li><button onClick={() => onNavigate('admin')} className="hover:text-white transition-colors">Admin Analytics</button></li>
              <li><button onClick={() => onNavigate('login')} className="hover:text-white transition-colors">Authentication</button></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
          <div className="flex items-center gap-1">
            <span>© 2026 GlobeTrotter SaaS Inc. Built with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-current" />
            <span>for Hackathon Travelers.</span>
          </div>

          <div className="flex items-center gap-4 text-slate-400">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Security</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
