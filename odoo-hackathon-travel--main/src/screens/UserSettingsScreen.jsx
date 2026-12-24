import React, { useState } from 'react';
import { 
  User, Mail, Shield, Bell, Globe, Heart, 
  Trash2, Save, CheckCircle2, Lock 
} from 'lucide-react';

export default function UserSettingsScreen({ user, onUpdateUser, onDeleteAccount, showToast }) {
  const [activeTab, setActiveTab] = useState('profile');
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [language, setLanguage] = useState(user.language || 'English (US)');
  const [currency, setCurrency] = useState(user.currency || '₹');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    onUpdateUser({ name, email, language, currency });
    setSavedSuccess(true);
    if (showToast) showToast('Profile settings saved!', 'success');
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleDeleteAccountClick = () => {
    if (window.confirm('Are you sure you want to delete your account? All saved trips, timelines, and financial data will be purged permanently.')) {
      if (onDeleteAccount) {
        onDeleteAccount();
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8 pb-16 min-w-0">
      
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <span className="badge-ocean text-[10px]">ACCOUNT & PREFERENCES</span>
        <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0F172A] mt-1">
          User Profile & Settings
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Manage your personal profile, travel preferences, and account security.
        </p>
      </div>

      {/* Tabs Bar */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3 overflow-x-auto no-scrollbar">
        {[
          { id: 'profile', label: 'Personal Info', icon: User },
          { id: 'preferences', label: 'Travel Preferences', icon: Globe },
          { id: 'destinations', label: 'Saved Cities', icon: Heart },
          { id: 'notifications', label: 'Privacy & Alerts', icon: Bell },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-heading font-bold transition-all flex-shrink-0 touch-target ${
                activeTab === t.id
                  ? 'bg-[#0284C7] text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Tab Form Content */}
      <div className="saas-card p-5 sm:p-8 space-y-6">
        
        {/* Profile Card Header */}
        <div className="flex items-center gap-4 border-b border-slate-100 pb-6">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-[#0284C7] shadow-md flex-shrink-0"
          />
          <div className="min-w-0">
            <h3 className="font-heading font-bold text-lg sm:text-xl text-[#0F172A] truncate">{user.name}</h3>
            <span className="text-xs font-mono text-slate-500 block truncate">{user.email} • {user.role}</span>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          
          {/* TAB 1: Personal Information */}
          {activeTab === 'profile' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-heading font-bold text-slate-700 uppercase mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 font-heading text-sm focus:bg-white focus:ring-2 focus:ring-[#0284C7]"
                />
              </div>

              <div>
                <label className="block text-xs font-heading font-bold text-slate-700 uppercase mb-1">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 font-body text-sm focus:bg-white focus:ring-2 focus:ring-[#0284C7]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-heading font-bold text-slate-700 uppercase mb-1">Preferred Language</label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 font-heading text-sm"
                  >
                    <option value="English (US)">English (US)</option>
                    <option value="French">French</option>
                    <option value="Japanese">Japanese</option>
                    <option value="Spanish">Spanish</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-heading font-bold text-slate-700 uppercase mb-1">Currency Symbol</label>
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 font-mono font-bold text-sm"
                  >
                    <option value="₹">₹ (INR)</option>
                    <option value="$">$ (USD)</option>
                    <option value="€">€ (EUR)</option>
                    <option value="¥">¥ (JPY)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Travel Preferences */}
          {activeTab === 'preferences' && (
            <div className="space-y-4">
              <h4 className="font-heading font-bold text-base text-[#0F172A]">Default Travel Style</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-heading text-xs font-semibold">
                {['Backpacker / Budget', 'Comfortable / Moderate', 'Luxury / High-End', 'Adventure / Nature'].map((style, idx) => (
                  <label key={style} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between cursor-pointer touch-target">
                    <span>{style}</span>
                    <input type="radio" name="travelStyle" defaultChecked={idx === 1} className="text-[#0284C7]" />
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: Saved Destinations */}
          {activeTab === 'destinations' && (
            <div className="space-y-3">
              <h4 className="font-heading font-bold text-base text-[#0F172A]">Wishlist Cities</h4>
              <div className="flex flex-wrap gap-2">
                {user.savedDestinations?.map(city => (
                  <span key={city} className="px-3 py-1.5 rounded-xl bg-[#0284C7]/10 text-[#0284C7] font-mono text-xs font-bold border border-[#0284C7]/20 flex items-center gap-2">
                    <Heart className="w-3.5 h-3.5 fill-current" />
                    <span>{city}</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: Notifications */}
          {activeTab === 'notifications' && (
            <div className="space-y-3 font-heading text-xs font-semibold">
              {['Email notifications for budget alerts', 'Weekly travel inspiration digest', 'Public link view analytics'].map(opt => (
                <label key={opt} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between cursor-pointer touch-target">
                  <span>{opt}</span>
                  <input type="checkbox" defaultChecked className="rounded text-[#0284C7]" />
                </label>
              ))}
            </div>
          )}

          {/* Save Action */}
          <div className="flex items-center justify-end border-t border-slate-100 pt-4">
            <button type="submit" className="btn-ocean flex items-center gap-2 text-xs font-bold touch-target">
              <Save className="w-4 h-4" />
              <span>{savedSuccess ? 'Settings Saved!' : 'Save Settings'}</span>
            </button>
          </div>

        </form>

        {/* Danger Zone: Delete Account */}
        <div className="border border-red-200 bg-red-50/60 p-5 rounded-2xl space-y-3 mt-6">
          <div className="flex items-center gap-2 text-red-600">
            <Trash2 className="w-5 h-5 flex-shrink-0 text-red-600" />
            <h4 className="font-heading font-bold text-sm sm:text-base text-red-600">
              Danger Zone
            </h4>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 font-mono leading-relaxed">
            Deleting your account will permanently purge all saved trips, daily timelines, and financial data.
          </p>

          <button
            type="button"
            onClick={handleDeleteAccountClick}
            className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-heading font-bold text-xs transition-colors touch-target shadow-sm"
          >
            Delete Account
          </button>
        </div>

      </div>

    </div>
  );
}

