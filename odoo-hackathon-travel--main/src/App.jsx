import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';
import AIChatBot from './components/AIChatBot';

import AuthScreen from './screens/AuthScreen';
import DashboardScreen from './screens/DashboardScreen';
import CreateTripWizard from './screens/CreateTripWizard';
import MyTripsScreen from './screens/MyTripsScreen';
import ItineraryBuilderScreen from './screens/ItineraryBuilderScreen';
import ItineraryViewScreen from './screens/ItineraryViewScreen';
import CitySearchScreen from './screens/CitySearchScreen';
import ActivitySearchScreen from './screens/ActivitySearchScreen';
import BudgetScreen from './screens/BudgetScreen';
import TripCalendarScreen from './screens/TripCalendarScreen';
import PublicItineraryScreen from './screens/PublicItineraryScreen';
import UserSettingsScreen from './screens/UserSettingsScreen';
import AdminDashboardScreen from './screens/AdminDashboardScreen';
import PackingListScreen from './screens/PackingListScreen';

import { INITIAL_USER, INITIAL_TRIPS } from './data/mockData';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(INITIAL_USER);
  const [trips, setTrips] = useState(INITIAL_TRIPS);
  const [activeTripId, setActiveTripId] = useState('trip-1');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [toast, setToast] = useState(null);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2800);
    return () => clearTimeout(timer);
  }, []);

  const activeTrip = trips.find(t => t.id === activeTripId) || trips[0];

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleCreateTrip = async (wizardData) => {
    const newTrip = {
      id: `trip-${Date.now()}`,
      name: wizardData.name,
      description: wizardData.description || 'Custom multi-city travel expedition.',
      startDate: wizardData.startDate,
      endDate: wizardData.endDate,
      totalBudget: Number(wizardData.totalBudget) || 180000,
      spentBudget: 0,
      dailyBudgetLimit: 14000,
      currency: '₹',
      status: 'Upcoming',
      progress: 10,
      coverImage: wizardData.coverImage || 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80',
      routeCodes: wizardData.selectedCities.map(c => c.substring(0, 3).toUpperCase()),
      stops: wizardData.selectedCities.map((cityName, idx) => ({
        id: `stop-${Date.now()}-${idx}`,
        cityName,
        code: cityName.substring(0, 3).toUpperCase(),
        country: 'Global Destination',
        nights: 3,
        accommodation: 'Selected Hotel Resort',
        transportType: 'Direct Flight',
        activities: [
          {
            id: `act-${Date.now()}-${idx}-tr`,
            day: idx + 1,
            title: `Flight to ${cityName}`,
            category: 'Transport',
            cost: 15400 + Math.floor(Math.random() * 5000),
            time: '08:00',
            duration: '3h 45m',
            completed: false,
            location: `${cityName} Int. Airport`,
            image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=400&q=80'
          },
          {
            id: `act-${Date.now()}-${idx}-ho`,
            day: idx + 1,
            title: `Premium Resort Stay`,
            category: 'Hotel',
            cost: 12500 + Math.floor(Math.random() * 4000),
            time: '14:00',
            duration: '1 Night',
            completed: false,
            location: `${cityName} City Center`,
            image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80'
          },
          {
            id: `act-${Date.now()}-${idx}-si`,
            day: idx + 1,
            title: `${cityName} Highlights & Guided City Walk`,
            category: 'Sightseeing',
            cost: 3200 + Math.floor(Math.random() * 1500),
            time: '16:00',
            duration: '3h',
            completed: false,
            location: 'Downtown Historical District',
            image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=400&q=80'
          }
        ]
      })),
      budgetLimits: {
        Transport: 45000,
        Accommodation: 75000,
        Activities: 35000,
        Meals: 25000
      }
    };

    try {
      if (user && user.id) {
        const response = await fetch('http://127.0.0.1:5001/api/trips', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...newTrip, userId: user.id })
        });
        if (response.ok) {
          const dbTrip = await response.json();
          newTrip.id = dbTrip.id; // Override ID with Relational DB ID
        }
      }
    } catch (e) {
      console.log("Saving trip locally for now");
    }

    setTrips([newTrip, ...trips]);
    setActiveTripId(newTrip.id);
    showToast(`Trip "${newTrip.name}" created successfully!`, 'success');
    return newTrip;
  };

  const handleUpdateTrip = (updatedTrip) => {
    setTrips(trips.map(t => t.id === updatedTrip.id ? updatedTrip : t));
  };

  const handleDeleteTrip = (tripIdToDelete) => {
    if (trips.length <= 1) {
      showToast('You must keep at least one active trip in your account.', 'warning');
      return;
    }
    const updated = trips.filter(t => t.id !== tripIdToDelete);
    setTrips(updated);
    if (activeTripId === tripIdToDelete) {
      setActiveTripId(updated[0].id);
    }
    showToast('Trip deleted.', 'info');
  };

  const handleAddCityToTrip = (cityName) => {
    if (!activeTrip) return;
    const newStop = {
      id: `stop-${Date.now()}`,
      cityName,
      code: cityName.substring(0, 3).toUpperCase(),
      country: 'Destination',
      nights: 2,
      accommodation: 'City Hotel',
      transportType: 'Direct Flight',
      activities: []
    };
    const updatedStops = [...(activeTrip.stops || []), newStop];
    handleUpdateTrip({
      ...activeTrip,
      stops: updatedStops,
      routeCodes: updatedStops.map(s => s.code)
    });
  };

  const handleAddActivityToTrip = (act) => {
    if (!activeTrip || !activeTrip.stops || activeTrip.stops.length === 0) return;
    const targetStopId = activeTrip.stops[0].id;
    const newAct = {
      id: `act-${Date.now()}`,
      title: act.name || act.title,
      category: act.category || 'Sightseeing',
      cost: act.cost || 2500,
      time: '14:00',
      duration: act.duration || '2h',
      day: 1,
      completed: false,
      location: act.city || 'City Center',
      image: act.image || 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=400&q=80'
    };
    const updatedStops = activeTrip.stops.map(s => {
      if (s.id === targetStopId) {
        return { ...s, activities: [...(s.activities || []), newAct] };
      }
      return s;
    });
    handleUpdateTrip({ ...activeTrip, stops: updatedStops });
  };

  const handleCopyPublicTrip = (tripToCopy) => {
    const copied = {
      ...tripToCopy,
      id: `trip-copy-${Date.now()}`,
      name: `${tripToCopy.name} (My Copy)`,
      status: 'Upcoming'
    };
    setTrips([copied, ...trips]);
    setActiveTripId(copied.id);
  };

  // Render Login/Signup if screen === 'login'
  if (activeTab === 'login') {
    return (
      <AuthScreen
        onLoginSuccess={async (userData, isSignup) => {
          setUser({ ...user, ...userData });
          setIsAuthenticated(true);

          if (userData.id) {
            try {
              const res = await fetch(`http://127.0.0.1:5001/api/trips/user/${userData.id}`);
              if (res.ok) {
                const dbTrips = await res.json();
                if (dbTrips.length > 0) {
                  // Transform SQLite DB format to Frontend state format if necessary
                  // For now storing raw db items
                  setTrips(dbTrips);
                  setActiveTripId(dbTrips[0].id);
                } else {
                  setTrips([]);
                  setActiveTripId(null);
                }
              }
            } catch (err) {
              console.log("Relational DB fetch failed, using fallback...");
            }
          } else {
            if (isSignup && userData.role !== 'Admin') {
              setTrips([]);
              setActiveTripId(null);
            }
          }

          setActiveTab('dashboard');
          showToast(`Welcome back, ${userData.name}!`, 'success');
        }}
      />
    );
  }

  const handleDeleteAccount = () => {
    setIsAuthenticated(false);
    setUser(INITIAL_USER);
    setTrips(INITIAL_TRIPS);
    setActiveTab('login');
    showToast('Your account and associated data have been deleted.', 'info');
  };

  if (showSplash) {
    return (
      <div className="fixed inset-0 w-screen h-screen z-[99999] bg-[#020617] flex flex-col items-center justify-center overflow-hidden font-mono">
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(2,132,199,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(2,132,199,0.1)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_20%,transparent_100%)] opacity-30" />

        <div className="relative z-10 flex flex-col items-center flex-shrink-0 animate-in fade-in zoom-in duration-500">
          {/* Brain/Globe Core */}
          <div className="w-32 h-32 relative flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border-t-2 border-cyan-400 border-r-2 border-transparent animate-spin duration-1000" />
            <div className="absolute inset-2 rounded-full border-b-2 border-fuchsia-500 border-l-2 border-transparent animate-[spin_1.5s_linear_infinite_reverse]" />
            <div className="absolute inset-4 rounded-full border-t-2 border-blue-600 border-r-2 border-transparent animate-[spin_3s_linear_infinite]" />

            {/* Center pulsing core */}
            <div className="w-12 h-12 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_40px_rgba(34,211,238,0.8)] filter blur-[2px]" />
            <div className="absolute text-slate-900 font-black text-xl z-20 font-heading">AI</div>
          </div>

          <h1 className="mt-8 text-3xl md:text-5xl font-heading font-black text-white tracking-widest uppercase drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]">
            Globe<span className="text-cyan-400">Trotter</span>
          </h1>

          <div className="mt-8 space-y-2 w-64 md:w-80">
            <div className="flex items-center justify-between text-xs text-cyan-400 font-bold uppercase tracking-widest">
              <span className="animate-pulse">Booting Engine...</span>
              <span className="text-fuchsia-400">100%</span>
            </div>
            <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 w-full rounded-full animate-pulse" />
            </div>
            <div className="text-[10px] text-slate-500 text-center mt-4 uppercase flex flex-col animate-[pulse_2s_ease-in-out_infinite]">
              <span>Initializing Neural Networks...</span>
              <span>Synchronizing Global Maps...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-[#0F172A] flex flex-col font-body selection:bg-[#0284C7] selection:text-white relative">

      {/* Animated Shifting Gradient Mesh Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none animated-mesh-bg print:hidden" />

      {/* Top Navbar */}
      <div className="relative z-10 w-full flex-none">
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          trips={trips}
          activeTripId={activeTripId}
          setActiveTripId={setActiveTripId}
          user={isAuthenticated ? user : null}
          isAuthenticated={isAuthenticated}
          onLogout={() => {
            setIsAuthenticated(false);
            setActiveTab('login');
            showToast('Logged out.', 'info');
          }}
        />
      </div>
      {/* Main Content Container with Page Transition Animation */}
      <main key={activeTab} className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8 animate-fade-in-up">

        {activeTab === 'dashboard' && (
          <DashboardScreen
            user={isAuthenticated ? user : null}
            isAuthenticated={isAuthenticated}
            trips={trips}
            activeTripId={activeTripId}
            setActiveTripId={setActiveTripId}
            onNavigate={setActiveTab}
          />
        )}

        {activeTab === 'create-trip' && (
          <CreateTripWizard
            onCreateTrip={handleCreateTrip}
            onNavigate={setActiveTab}
          />
        )}

        {activeTab === 'my-trips' && (
          <MyTripsScreen
            trips={trips}
            activeTripId={activeTripId}
            setActiveTripId={setActiveTripId}
            onDeleteTrip={handleDeleteTrip}
            onNavigate={setActiveTab}
          />
        )}

        {activeTab === 'builder' && (
          <ItineraryBuilderScreen
            trip={activeTrip}
            onUpdateTrip={handleUpdateTrip}
            showToast={showToast}
          />
        )}

        {activeTab === 'itinerary-view' && (
          <ItineraryViewScreen
            trip={activeTrip}
            onNavigate={setActiveTab}
          />
        )}

        {activeTab === 'explore' && (
          <CitySearchScreen
            onAddCityToTrip={handleAddCityToTrip}
            showToast={showToast}
          />
        )}

        {activeTab === 'activity-search' && (
          <ActivitySearchScreen
            onAddActivityToTrip={handleAddActivityToTrip}
            showToast={showToast}
          />
        )}

        {activeTab === 'budget' && (
          <BudgetScreen
            trip={activeTrip}
          />
        )}

        {activeTab === 'calendar' && (
          <TripCalendarScreen
            trip={activeTrip}
            onNavigate={setActiveTab}
          />
        )}

        {activeTab === 'shared-view' && (
          <PublicItineraryScreen
            trip={activeTrip}
            onCopyTrip={handleCopyPublicTrip}
            showToast={showToast}
          />
        )}

        {activeTab === 'settings' && (
          <UserSettingsScreen
            user={user}
            onUpdateUser={(updated) => setUser({ ...user, ...updated })}
            onDeleteAccount={handleDeleteAccount}
            showToast={showToast}
          />
        )}

        {activeTab === 'packing-list' && (
          <PackingListScreen
            trip={activeTrip}
            onNavigate={setActiveTab}
          />
        )}

        {activeTab === 'admin' && (
          <AdminDashboardScreen
            currentUser={isAuthenticated ? user : null}
            onNavigate={setActiveTab}
            showToast={showToast}
          />
        )}

      </main>

      {/* Footer */}
      <Footer onNavigate={setActiveTab} />

      {/* Toast Feedback Notification */}
      <Toast toast={toast} onClose={() => setToast(null)} />

      {/* Floating AI Chat Assistant */}
      {isAuthenticated && <AIChatBot />}

    </div>
  );
}
