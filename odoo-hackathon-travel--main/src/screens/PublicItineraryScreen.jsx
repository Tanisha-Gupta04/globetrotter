import React, { useState } from 'react';
import { 
  Globe, Share2, Copy, Check, Heart, Sparkles, 
  MapPin, Calendar, DollarSign 
} from 'lucide-react';
import confetti from 'canvas-confetti';


export default function PublicItineraryScreen({ trip, onCopyTrip, showToast }) {
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedTrip, setCopiedTrip] = useState(false);

  if (!trip) return null;

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedLink(true);
    if (showToast) showToast('Share link copied to clipboard!', 'info');
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleCopyTrip = () => {
    confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
    setCopiedTrip(true);
    if (onCopyTrip) onCopyTrip(trip);
    if (showToast) showToast('Trip copied to your personal dashboard!', 'success');
    setTimeout(() => setCopiedTrip(false), 3000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 sm:space-y-8 pb-16 min-w-0">
      
      {/* Top Banner */}
      <div className="saas-card p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#0284C7] text-white flex items-center justify-center font-bold flex-shrink-0">
            <Heart className="w-5 h-5 fill-current" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="badge-ocean text-[10px]">PUBLIC ADVENTURE PAGE</span>
              <span className="text-xs font-mono text-slate-500">SHARED BY RAVI</span>
            </div>
            <p className="text-xs sm:text-sm font-heading font-bold text-[#0F172A] mt-0.5 leading-snug">
              Ravi shared this multi-city itinerary with you — copy it to your account to customize!
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={handleCopyLink}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 text-slate-700 font-mono text-xs font-bold hover:bg-slate-200 transition-colors touch-target"
          >
            {copiedLink ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4 text-[#0284C7]" />}
            <span>{copiedLink ? 'Copied!' : 'Share'}</span>
          </button>

          <button
            onClick={handleCopyTrip}
            className="btn-ocean flex items-center gap-2 text-xs font-bold touch-target"
          >
            {copiedTrip ? <Check className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
            <span>{copiedTrip ? 'Trip Copied!' : 'Copy Trip'}</span>
          </button>
        </div>
      </div>

      {/* Hero Header Card */}
      <div className="saas-card overflow-hidden">
        <div className="relative h-64 sm:h-80 lg:h-96">
          <img
            src={trip.coverImage}
            alt={trip.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent" />

          <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 text-white space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-mono font-bold bg-[#0284C7] text-white">
                GLOBETROTTER FEATURED
              </span>
              <span className="text-[10px] sm:text-xs font-mono text-slate-300">{trip.startDate} → {trip.endDate}</span>
            </div>
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-white">
              {trip.name}
            </h1>
            <p className="text-xs sm:text-sm text-slate-200 max-w-2xl line-clamp-2">
              {trip.description}
            </p>
          </div>
        </div>

        {/* Details Summary Bar */}
        <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 font-mono text-xs text-slate-700">
          <div>
            <span className="text-slate-400 block text-[10px]">CREATOR</span>
            <span className="font-bold text-[#0F172A]">Ravi Kumar</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px]">CITIES VISITED</span>
            <span className="font-bold text-[#0284C7]">{trip.stops?.length || 0} Cities</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px]">TOTAL DAYS</span>
            <span className="font-bold text-[#0F172A]">{trip.stops?.reduce((s, st) => s + (st.nights || 0), 0) || 0} Days</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px]">ESTIMATED BUDGET</span>
            <span className="font-bold text-emerald-600">₹{trip.totalBudget.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Public Day-by-Day Timeline */}
      <div className="saas-card p-5 sm:p-8 space-y-6">
        <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#0F172A] border-b border-slate-100 pb-3">
          Route Timeline Highlights
        </h2>

        <div className="space-y-4 sm:space-y-6">
          {trip.stops?.map((stop, idx) => (
            <div key={stop.id} className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/80 pb-2">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#0284C7] text-white font-mono font-bold text-xs flex items-center justify-center flex-shrink-0">
                    {idx + 1}
                  </span>
                  <div>
                    <h3 className="font-heading font-bold text-lg sm:text-xl text-[#0F172A]">{stop.cityName}, {stop.country}</h3>
                    <span className="text-xs font-mono text-slate-500">{stop.nights} Nights • Transit: {stop.transportType}</span>
                  </div>
                </div>
                <span className="badge-ocean text-[10px] self-start sm:self-auto">STOP {stop.code}</span>
              </div>

              {stop.activities && stop.activities.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                  {stop.activities.map(act => (
                    <div key={act.id} className="p-3 bg-white rounded-xl border border-slate-200 text-xs">
                      <div className="font-heading font-bold text-[#0F172A]">{act.title}</div>
                      <div className="font-mono text-[10px] text-slate-500 flex items-center justify-between mt-1">
                        <span>{act.time} ({act.duration})</span>
                        <span className="font-bold text-[#0284C7]">₹{act.cost.toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Social Sharing CTAs */}
      <div className="saas-card p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="text-xs font-mono text-slate-500">
          LIKE THIS ITINERARY? SHARE WITH YOUR FRIENDS:
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button onClick={handleCopyLink} className="p-2.5 rounded-xl bg-blue-50 text-blue-600 font-bold hover:bg-blue-100 touch-target" title="Share on Facebook">
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
          </button>
          <button onClick={handleCopyLink} className="p-2.5 rounded-xl bg-sky-50 text-sky-500 font-bold hover:bg-sky-100 touch-target" title="Share on X / Twitter">
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
          </button>
          <button onClick={handleCopyLink} className="p-2.5 rounded-xl bg-blue-100 text-blue-800 font-bold hover:bg-blue-200 touch-target" title="Share on LinkedIn">
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
          </button>

          <button onClick={handleCopyTrip} className="btn-ocean text-xs font-bold sm:ml-2 touch-target">
            Copy Trip to My Account
          </button>
        </div>

      </div>

    </div>
  );
}

