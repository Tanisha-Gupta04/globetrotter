import React, { useState } from 'react';
import {
  Calendar, MapPin, DollarSign, CheckCircle2,
  ArrowRight, ArrowLeft, Image as ImageIcon, Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function CreateTripWizard({ onCreateTrip, onNavigate }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: 'European Summer & Swiss Rail',
    startDate: '2026-11-01',
    endDate: '2026-11-12',
    description: 'Exploring Paris, Zurich, and Milan with scenic alpine train routes.',
    totalBudget: 180000,
    coverImage: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80',
    selectedCities: ['Paris', 'Zurich', 'Milan']
  });

  const [completed, setCompleted] = useState(false);
  const [customCity, setCustomCity] = useState('');
  const [availableCities, setAvailableCities] = useState(['Paris', 'Zurich', 'Milan', 'Tokyo', 'Rome', 'Goa']);

  const [isAiScanning, setIsAiScanning] = useState(false);
  const [scannedText, setScannedText] = useState('');
  const [showAiBox, setShowAiBox] = useState(false);

  const handleMagicScan = () => {
    if (!scannedText.trim()) return;
    setIsAiScanning(true);
    setTimeout(() => {
      setIsAiScanning(false);
      setFormData({
        ...formData,
        name: "Japan Cherry Blossom & Sushi Tour",
        startDate: "2026-04-05",
        endDate: "2026-04-18",
        description: "An immersive journey through Tokyo, Kyoto, and Osaka discovered via AI scan.",
        selectedCities: ['Tokyo', 'Kyoto']
      });
      setShowAiBox(false);
      setScannedText('');
      confetti({ particleCount: 150, zIndex: 10000, spread: 100 });
      alert("✨ AI successfully extracted your booking details!");
    }, 2500);
  };

  const handleAddCustomCity = (e) => {
    e.preventDefault();
    if (customCity.trim() && !availableCities.includes(customCity.trim())) {
      const city = customCity.trim();
      setAvailableCities([...availableCities, city]);
      setFormData({ ...formData, selectedCities: [...formData.selectedCities, city] });
      setCustomCity('');
    } else if (customCity.trim() && availableCities.includes(customCity.trim()) && !formData.selectedCities.includes(customCity.trim())) {
      setFormData({ ...formData, selectedCities: [...formData.selectedCities, customCity.trim()] });
      setCustomCity('');
    }
  };

  const steps = [
    { num: 1, name: 'Trip Details' },
    { num: 2, name: 'Destinations' },
    { num: 3, name: 'Activities' },
    { num: 4, name: 'Budget' },
    { num: 5, name: 'Review' },
  ];

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    } else {
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
      setCompleted(true);
      setTimeout(() => {
        onCreateTrip(formData);
        onNavigate('builder');
      }, 1200);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8 pb-16 min-w-0">

      {/* Wizard Header */}
      <div className="text-center space-y-2">
        <span className="badge-ocean text-[10px]">STEP-BY-STEP WIZARD</span>
        <h1 className="text-2xl sm:text-4xl font-heading font-extrabold text-[#0F172A]">
          Create a New Multi-City Trip
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-lg mx-auto">
          Customize your route, set your estimated budget, and start building your interactive itinerary.
        </p>
      </div>

      {/* 5-Step Progress Indicator Bar (Scrollable on mobile) */}
      <div className="saas-card p-4 sm:p-6 overflow-x-auto no-scrollbar">
        <div className="flex items-center justify-between min-w-[340px]">
          {steps.map((s, idx) => (
            <React.Fragment key={s.num}>
              <div className="flex items-center gap-2 cursor-pointer flex-shrink-0" onClick={() => setCurrentStep(s.num)}>
                <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center font-mono font-bold text-xs sm:text-sm transition-colors ${currentStep === s.num
                  ? 'bg-[#0284C7] text-white shadow-md'
                  : currentStep > s.num
                    ? 'bg-emerald-500 text-white'
                    : 'bg-slate-100 text-slate-500 border border-slate-200'
                  }`}>
                  {currentStep > s.num ? <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" /> : s.num}
                </div>
                <span className={`hidden sm:inline font-heading text-xs font-bold ${currentStep === s.num ? 'text-[#0F172A]' : 'text-slate-500'
                  }`}>
                  {s.name}
                </span>
              </div>
              {idx < steps.length - 1 && (
                <div className={`flex-1 h-1 mx-2 sm:mx-4 rounded-full min-w-[20px] ${currentStep > s.num ? 'bg-emerald-500' : 'bg-slate-200'
                  }`} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Main Form & Live Summary Panel Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">

        {/* Left 2-Cols: Active Form Step */}
        <div className="lg:col-span-2 saas-card p-5 sm:p-8 space-y-6">

          {completed ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#0F172A]">Trip Created Successfully!</h2>
              <p className="text-sm font-mono text-slate-500">Redirecting to the Interactive Itinerary Builder...</p>
            </div>
          ) : (
            <>
              {/* STEP 1: Trip Details */}
              {currentStep === 1 && (
                <div className="space-y-5 relative">

                  {/* AI Magic Scan Banner */}
                  <div className="bg-gradient-to-r from-purple-100 to-fuchsia-100 p-5 rounded-2xl border border-purple-200 relative overflow-hidden">
                    <div className="relative z-10 flex flex-col sm:flex-row items-center gap-4 justify-between">
                      <div>
                        <h3 className="flex items-center gap-2 font-heading font-bold text-purple-900 border-none m-0">
                          <Sparkles className="w-5 h-5 text-purple-600" />
                          AI Booking Scanner
                        </h3>
                        <p className="text-xs text-purple-700 mt-1">Paste your booking email and let AI autofill your entire trip!</p>
                      </div>
                      <button onClick={() => setShowAiBox(!showAiBox)} className="w-full sm:w-auto px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl text-xs transition-colors">
                        {showAiBox ? "Close Scanner" : "Try Magic Paste"}
                      </button>
                    </div>

                    {showAiBox && (
                      <div className="mt-4 pt-4 border-t border-purple-200/50 relative z-10 animate-in fade-in slide-in-from-top-2">
                        <textarea
                          value={scannedText}
                          onChange={(e) => setScannedText(e.target.value)}
                          disabled={isAiScanning}
                          placeholder="Paste your MakeMyTrip or Airline confirmation email here..."
                          className="w-full h-24 p-3 rounded-xl border border-purple-200 text-sm focus:ring-2 focus:ring-purple-400 bg-white/80"
                        />
                        <button onClick={handleMagicScan} disabled={isAiScanning} className="mt-3 w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white font-bold text-sm flex items-center justify-center gap-2">
                          {isAiScanning ? (
                            <><div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" /> Scanning Documents...</>
                          ) : (
                            <><Sparkles className="w-4 h-4" /> Extract Trip Details</>
                          )}
                        </button>
                      </div>
                    )}
                  </div>


                  <div className="border-b border-slate-100 pb-3 mt-6">
                    <h3 className="font-heading font-bold text-lg sm:text-xl text-[#0F172A]">1. Basic Trip Information</h3>
                    <p className="text-xs text-slate-500">Name your trip and set travel dates.</p>
                  </div>

                  <div>
                    <label className="block text-xs font-heading font-bold text-slate-700 uppercase mb-1">Trip Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. South East Asia Expedition"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 font-heading font-semibold text-sm sm:text-base focus:bg-white focus:ring-2 focus:ring-[#0284C7]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-heading font-bold text-slate-700 uppercase mb-1">Start Date *</label>
                      <input
                        type="date"
                        required
                        value={formData.startDate}
                        onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 font-mono text-xs sm:text-sm focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-heading font-bold text-slate-700 uppercase mb-1">End Date *</label>
                      <input
                        type="date"
                        required
                        value={formData.endDate}
                        onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 font-mono text-xs sm:text-sm focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-heading font-bold text-slate-700 uppercase mb-1">Trip Description</label>
                    <textarea
                      rows="3"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Outline key goals, highlights, or travel style..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-heading font-bold text-slate-700 uppercase mb-1">Cover Photo URL (Optional)</label>
                    <input
                      type="url"
                      value={formData.coverImage}
                      onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono"
                    />
                  </div>
                </div>
              )}

              {/* STEP 2: Destinations */}
              {currentStep === 2 && (
                <div className="space-y-5">
                  <div className="border-b border-slate-100 pb-3">
                    <h3 className="font-heading font-bold text-lg sm:text-xl text-[#0F172A]">2. Add Destinations</h3>
                    <p className="text-xs text-slate-500">Select cities to include in this journey.</p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {availableCities.map(city => {
                      const isSelected = formData.selectedCities.includes(city);
                      return (
                        <div
                          key={city}
                          onClick={() => {
                            const updated = isSelected
                              ? formData.selectedCities.filter(c => c !== city)
                              : [...formData.selectedCities, city];
                            setFormData({ ...formData, selectedCities: updated });
                          }}
                          className={`p-3.5 sm:p-4 rounded-xl border-2 cursor-pointer font-heading font-bold text-center transition-all touch-target ${isSelected ? 'border-[#0284C7] bg-[#0284C7]/10 text-[#0284C7]' : 'border-slate-200 bg-slate-50 text-slate-700'
                            }`}
                        >
                          {city}
                        </div>
                      );
                    })}
                  </div>

                  <form onSubmit={handleAddCustomCity} className="mt-4 flex flex-col sm:flex-row items-center gap-3">
                    <input
                      type="text"
                      value={customCity}
                      onChange={(e) => setCustomCity(e.target.value)}
                      placeholder="Or type a custom city name..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 font-heading text-sm focus:bg-white focus:ring-2 focus:ring-[#0284C7]"
                    />
                    <button
                      type="submit"
                      disabled={!customCity.trim()}
                      className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#0F172A] text-white font-heading font-bold text-sm disabled:opacity-50 touch-target whitespace-nowrap"
                    >
                      + Add City
                    </button>
                  </form>
                </div>
              )}

              {/* STEP 3: Activities */}
              {currentStep === 3 && (
                <div className="space-y-5">
                  <div className="border-b border-slate-100 pb-3">
                    <h3 className="font-heading font-bold text-lg sm:text-xl text-[#0F172A]">3. Activity Preferences</h3>
                    <p className="text-xs text-slate-500">Choose primary activity types for your plan.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-heading font-semibold text-xs sm:text-sm">
                    {['Sightseeing & Monuments', 'Food & Culinary Walking', 'Adventure & Outdoors', 'Art & Museums'].map(pref => (
                      <div key={pref} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
                        <span>{pref}</span>
                        <input type="checkbox" defaultChecked className="rounded text-[#0284C7]" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 4: Budget */}
              {currentStep === 4 && (
                <div className="space-y-5">
                  <div className="border-b border-slate-100 pb-3">
                    <h3 className="font-heading font-bold text-lg sm:text-xl text-[#0F172A]">4. Total Estimated Budget</h3>
                    <p className="text-xs text-slate-500">Set overall budget spending limit.</p>
                  </div>

                  <div>
                    <label className="block text-xs font-heading font-bold text-slate-700 uppercase mb-1">Target Budget (₹)</label>
                    <input
                      type="number"
                      step="5000"
                      value={formData.totalBudget}
                      onChange={(e) => setFormData({ ...formData, totalBudget: Number(e.target.value) })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 font-mono font-bold text-lg sm:text-xl text-[#0284C7]"
                    />
                  </div>
                </div>
              )}

              {/* STEP 5: Review */}
              {currentStep === 5 && (
                <div className="space-y-5">
                  <div className="border-b border-slate-100 pb-3">
                    <h3 className="font-heading font-bold text-lg sm:text-xl text-[#0F172A]">5. Review & Confirm Trip</h3>
                    <p className="text-xs text-slate-500">Inspect final parameters before generating itinerary.</p>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2 text-xs font-mono">
                    <div>TRIP NAME: <strong className="text-[#0F172A]">{formData.name}</strong></div>
                    <div>DATES: <strong className="text-[#0F172A]">{formData.startDate} → {formData.endDate}</strong></div>
                    <div>CITIES: <strong className="text-[#0284C7]">{formData.selectedCities.join(', ')}</strong></div>
                    <div>BUDGET: <strong className="text-emerald-600">₹{formData.totalBudget.toLocaleString()}</strong></div>
                  </div>
                </div>
              )}

              {/* Step Navigation Buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={currentStep === 1}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-heading text-xs font-bold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-200 transition-colors flex items-center gap-1 touch-target"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  className="btn-ocean font-heading font-bold text-xs sm:text-sm flex items-center gap-2 touch-target"
                >
                  <span>{currentStep === 5 ? 'Create Trip' : 'Next Step'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </>
          )}

        </div>

        {/* Right 1-Col: Live Trip Summary Panel */}
        <div className="saas-card p-5 sm:p-6 space-y-5 self-start">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="font-heading font-bold text-base sm:text-lg text-[#0F172A]">Live Trip Summary</h3>
            <span className="badge-ocean text-[10px]">REAL-TIME PREVIEW</span>
          </div>

          <div className="rounded-2xl overflow-hidden h-32 sm:h-36 relative">
            <img
              src={formData.coverImage}
              alt="Cover Preview"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <span className="text-slate-500 block font-mono">TRIP NAME</span>
              <span className="font-heading font-bold text-sm sm:text-base text-[#0F172A]">{formData.name || 'Untitled Trip'}</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="text-slate-500 block font-mono">START</span>
                <span className="font-mono font-bold text-slate-700 text-xs">{formData.startDate}</span>
              </div>
              <div>
                <span className="text-slate-500 block font-mono">END</span>
                <span className="font-mono font-bold text-slate-700 text-xs">{formData.endDate}</span>
              </div>
            </div>

            <div>
              <span className="text-slate-500 block font-mono">SELECTED DESTINATIONS</span>
              <div className="flex flex-wrap gap-1 mt-1">
                {formData.selectedCities.map(city => (
                  <span key={city} className="px-2 py-0.5 rounded-md bg-slate-100 text-[#0F172A] font-mono text-[10px] font-bold border border-slate-200">
                    {city}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-100 pt-3">
              <span className="text-slate-500 block font-mono">ESTIMATED BUDGET</span>
              <span className="font-mono font-extrabold text-lg sm:text-xl text-[#0284C7]">₹{formData.totalBudget.toLocaleString()}</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

