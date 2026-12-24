import React, { useState } from 'react';
import { Calendar, CheckCircle2, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function CreateTripScreen({ onCreateTrip, onNavigate }) {
  const [formData, setFormData] = useState({
    name: '',
    startDate: '2026-11-01',
    endDate: '2026-11-10',
    description: '',
    totalBudget: 150000,
    coverTheme: 'sunset',
    startingCity: 'New Delhi (DEL)'
  });

  const [publishedStatus, setPublishedStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    confetti({
      particleCount: 75,
      spread: 65,
      origin: { y: 0.6 }
    });

    // Button label and confirmation text match exactly ("Publish trip" -> "Trip published!")
    setPublishedStatus('Trip published!');

    setTimeout(() => {
      const newTrip = onCreateTrip(formData);
      onNavigate('builder');
    }, 1200);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-16">
      
      {/* Screen Header */}
      <div className="text-center space-y-2 border-b-2 border-[#2B2118]/10 pb-6">
        <span className="badge-yellow">NEW ADVENTURE</span>
        <h1 className="text-3xl sm:text-4xl font-heading text-[#2B2118]">
          Let's Plan Your Next Trip!
        </h1>
        <p className="text-sm font-mono text-[#2B2118]/70 max-w-md mx-auto">
          Start with the basics. You can add cities, transport, and fun activities next.
        </p>
      </div>

      {/* Journal Form Container */}
      <div className="journal-card p-6 sm:p-10 shadow-crisp">
        <div className="flex items-center justify-between border-b border-[#2B2118]/10 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <span className="badge-pink">STEP 1 OF 2</span>
            <span className="font-mono text-xs font-bold text-[#2B2118]">TRIP DETAILS</span>
          </div>
          <span className="font-heading text-xl text-[#FF6B4A]">TRAVEL JOURNAL</span>
        </div>

        {publishedStatus ? (
          <div className="py-12 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#3D9A8B] text-white flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h2 className="text-3xl font-heading text-[#2B2118]">
              {publishedStatus}
            </h2>
            <p className="text-sm font-mono text-[#2B2118]/70">
              Taking you to the horizontal route builder...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Trip Name with Conversational Helper Text */}
            <div>
              <label htmlFor="trip-name" className="block text-base font-heading text-[#2B2118] mb-1">
                What should we call this trip? <span className="text-[#FF6B4A]">*</span>
              </label>
              <input
                id="trip-name"
                type="text"
                required
                placeholder="e.g. European Summer Expedition"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-[#FFF8F0] border-2 border-[#2B2118]/15 text-[#2B2118] font-heading text-lg placeholder-[#2B2118]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B4A]"
              />
            </div>

            {/* Dates Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="start-date" className="block text-base font-heading text-[#2B2118] mb-1">
                  Start Date <span className="text-[#FF6B4A]">*</span>
                </label>
                <div className="relative">
                  <input
                    id="start-date"
                    type="date"
                    required
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-[#FFF8F0] border-2 border-[#2B2118]/15 text-[#2B2118] font-mono focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B4A]"
                  />
                  <Calendar className="w-4 h-4 text-[#2B2118]/50 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label htmlFor="end-date" className="block text-base font-heading text-[#2B2118] mb-1">
                  End Date <span className="text-[#FF6B4A]">*</span>
                </label>
                <div className="relative">
                  <input
                    id="end-date"
                    type="date"
                    required
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-[#FFF8F0] border-2 border-[#2B2118]/15 text-[#2B2118] font-mono focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B4A]"
                  />
                  <Calendar className="w-4 h-4 text-[#2B2118]/50 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Estimated Total Budget */}
            <div>
              <label htmlFor="total-budget" className="block text-base font-heading text-[#2B2118] mb-1">
                Estimated Total Budget (₹)
              </label>
              <input
                id="total-budget"
                type="number"
                step="1000"
                min="5000"
                value={formData.totalBudget}
                onChange={(e) => setFormData({ ...formData, totalBudget: Number(e.target.value) })}
                className="w-full px-4 py-3 rounded-2xl bg-[#FFF8F0] border-2 border-[#2B2118]/15 text-[#FF6B4A] font-mono font-bold text-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B4A]"
              />
              <p className="text-xs font-mono text-[#2B2118]/60 mt-1">
                We will track stay, transport, activities, and meals automatically.
              </p>
            </div>

            {/* Description */}
            <div>
              <label htmlFor="trip-desc" className="block text-base font-heading text-[#2B2118] mb-1">
                Trip Notes & Highlights
              </label>
              <textarea
                id="trip-desc"
                rows="3"
                placeholder="What are you most excited about for this journey?"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-[#FFF8F0] border-2 border-[#2B2118]/15 text-[#2B2118] font-body focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B4A]"
              />
            </div>

            {/* Form Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#2B2118]/10">
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="px-5 py-3 rounded-2xl bg-[#FFF8F0] text-[#2B2118] font-heading text-base border border-[#2B2118]/15 hover:bg-white transition-colors"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="btn-journal-coral flex items-center gap-2 text-base"
              >
                <span>Publish trip</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </form>
        )}
      </div>

    </div>
  );
}
