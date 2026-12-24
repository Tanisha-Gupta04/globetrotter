import React, { useState, useEffect, useCallback } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line
} from 'recharts';
import {
  Shield, Users, MapPin, TrendingUp, Activity, RefreshCw, Trash2, AlertCircle, LogIn
} from 'lucide-react';

const API_BASE = 'http://127.0.0.1:5001';

export default function AdminDashboardScreen({ currentUser, onNavigate, showToast }) {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [authBlocked, setAuthBlocked] = useState(false);
  const [busyUserId, setBusyUserId] = useState(null);

  const notify = (msg, type = 'success') => {
    if (showToast) {
      showToast(msg, type);
    } else {
      alert(msg);
    }
  };

  const fetchStats = useCallback(async () => {
    if (!currentUser?.id || currentUser.role !== 'Admin') {
      setAuthBlocked(true);
      setLoading(false);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);
    setAuthBlocked(false);

    try {
      const response = await fetch(`${API_BASE}/api/admin/stats`, {
        headers: {
          'x-user-id': String(currentUser.id)
        }
      });

      if (response.status === 401 || response.status === 403) {
        setAuthBlocked(true);
        setLoading(false);
        return;
      }

      if (response.status === 404) {
        throw new Error('Admin API route (/api/admin/stats) not found. Restart your backend server (node server.js).');
      }

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to load admin analytics.');
      }

      setStats(data);
    } catch (err) {
      setError(
        err.message === 'Failed to fetch'
          ? 'Could not reach the backend API at http://127.0.0.1:5001. Make sure node server.js is running.'
          : err.message
      );
    } finally {
      setLoading(false);
    }
  }, [currentUser]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const handleToggleRole = async (targetUser) => {
    const nextRole = targetUser.role === 'Admin' ? 'Premium Traveler' : 'Admin';
    setBusyUserId(targetUser.id);

    try {
      const response = await fetch(`${API_BASE}/api/admin/users/${targetUser.id}/role`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-user-id': String(currentUser.id)
        },
        body: JSON.stringify({ role: nextRole })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to update user role.');
      }

      notify(`Updated ${targetUser.name} to ${nextRole}.`, 'success');
      await fetchStats();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setBusyUserId(null);
    }
  };

  const handleDeleteUser = async (targetUser) => {
    const confirmed = window.confirm(
      `Delete user "${targetUser.name}" (${targetUser.email}) and all of their trips? This cannot be undone.`
    );
    if (!confirmed) return;

    setBusyUserId(targetUser.id);
    try {
      const response = await fetch(`${API_BASE}/api/admin/users/${targetUser.id}`, {
        method: 'DELETE',
        headers: {
          'x-user-id': String(currentUser.id)
        }
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete user.');
      }

      notify(`Deleted ${targetUser.name}.`, 'info');
      await fetchStats();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setBusyUserId(null);
    }
  };

  if (authBlocked) {
    return (
      <div className="pb-16">
        <div className="saas-card p-8 sm:p-12 text-center space-y-4 max-w-xl mx-auto mt-8">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
            <Shield className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-heading font-extrabold text-[#0F172A]">Admin Access Required</h2>
          <p className="text-sm text-slate-600">
            Sign in with an <span className="font-bold">Admin</span> account (stored in SQLite) to view live platform analytics and manage users.
          </p>
          {onNavigate && (
            <button
              onClick={() => onNavigate('login')}
              className="btn-ocean inline-flex items-center gap-2 font-heading font-bold text-sm px-6 py-3"
            >
              <LogIn className="w-4 h-4" />
              <span>Go to Sign In</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 sm:space-y-8 pb-16 min-w-0">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="badge-ocean text-[10px]">SAAS PLATFORM ANALYTICS</span>
            <span className="text-xs font-mono text-slate-500">ADMIN CONTROL CONSOLE</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-heading font-extrabold text-[#0F172A]">
            Admin Analytics Dashboard
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          <button
            onClick={fetchStats}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-slate-50 text-slate-700 text-xs font-mono font-bold border border-slate-200 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>

          <span
            className={`px-3 py-1.5 rounded-full text-xs font-mono font-bold border ${
              error
                ? 'bg-red-100 text-red-800 border-red-300'
                : 'bg-emerald-100 text-emerald-800 border-emerald-300'
            }`}
          >
            {error ? '● DATABASE OFFLINE' : '● LIVE SQLITE CONNECTED'}
          </span>
        </div>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="saas-card p-5 border border-red-200 bg-red-50 flex items-start gap-3 text-red-800">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <div className="space-y-1 text-sm">
            <div className="font-heading font-bold">Could not load live admin data</div>
            <div className="text-xs font-mono">{error}</div>
          </div>
        </div>
      )}

      {/* Loading Skeleton */}
      {loading && !stats && (
        <div className="saas-card p-8 text-center text-sm font-mono text-slate-500">
          Loading live analytics from SQLite...
        </div>
      )}

      {stats && (
        <>
          {/* Top Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

            <div className="saas-card p-5 space-y-1">
              <div className="flex items-center justify-between text-slate-500 text-xs font-mono">
                <span>TOTAL REGISTERED USERS</span>
                <Users className="w-4 h-4 text-[#0284C7]" />
              </div>
              <div className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0F172A]">
                {stats.totalUsers.toLocaleString()}
              </div>
              <span className="text-[10px] font-mono text-emerald-600">Live from SQLite</span>
            </div>

            <div className="saas-card p-5 space-y-1">
              <div className="flex items-center justify-between text-slate-500 text-xs font-mono">
                <span>TOTAL TRIPS GENERATED</span>
                <MapPin className="w-4 h-4 text-[#0D9488]" />
              </div>
              <div className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0F172A]">
                {stats.totalTrips.toLocaleString()}
              </div>
              <span className="text-[10px] font-mono text-slate-500">
                {stats.totalStops} stops · {stats.totalActivities} activities
              </span>
            </div>

            <div className="saas-card p-5 space-y-1">
              <div className="flex items-center justify-between text-slate-500 text-xs font-mono">
                <span>ACTIVE USERS (30D)</span>
                <Activity className="w-4 h-4 text-amber-500" />
              </div>
              <div className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0F172A]">
                {stats.activeUsers.toLocaleString()}
              </div>
              <span className="text-[10px] font-mono text-slate-500">
                {stats.totalUsers > 0
                  ? `${Math.round((stats.activeUsers / stats.totalUsers) * 100)}% of registered users`
                  : 'No users yet'}
              </span>
            </div>

            <div className="saas-card p-5 space-y-1">
              <div className="flex items-center justify-between text-slate-500 text-xs font-mono">
                <span>TOP DESTINATION</span>
                <TrendingUp className="w-4 h-4 text-purple-600" />
              </div>
              <div className="text-xl sm:text-2xl font-heading font-bold text-[#0F172A] truncate">
                {stats.topDestination.cityName}
              </div>
              <span className="text-[10px] font-mono text-slate-500">
                {stats.topDestination.trips} {stats.topDestination.trips === 1 ? 'trip' : 'trips'} planned
              </span>
            </div>

          </div>

          {/* Analytics Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">

            <div className="saas-card p-4 sm:p-6 space-y-4 min-w-0">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-heading font-bold text-lg text-[#0F172A]">Trips Created Over Time</h3>
                <span className="badge-ocean text-[10px]">LAST 6 MONTHS</span>
              </div>

              <div className="h-[220px] sm:h-[260px] w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stats.tripsGrowth}>
                    <XAxis dataKey="month" stroke="#475569" fontSize={11} fontFamily="JetBrains Mono" />
                    <YAxis allowDecimals={false} stroke="#475569" fontSize={11} fontFamily="JetBrains Mono" />
                    <Tooltip />
                    <Bar dataKey="trips" fill="#0284C7" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              {stats.totalTrips === 0 && (
                <p className="text-xs font-mono text-slate-400 text-center">
                  No trips in SQLite yet. Create a trip to see monthly counts here.
                </p>
              )}
            </div>

            <div className="saas-card p-4 sm:p-6 space-y-4 min-w-0">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-heading font-bold text-lg text-[#0F172A]">Cumulative User Growth</h3>
                <span className="badge-ocean text-[10px]">LAST 6 MONTHS</span>
              </div>

              <div className="h-[220px] sm:h-[260px] w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={stats.usersGrowth}>
                    <XAxis dataKey="month" stroke="#475569" fontSize={11} fontFamily="JetBrains Mono" />
                    <YAxis allowDecimals={false} stroke="#475569" fontSize={11} fontFamily="JetBrains Mono" />
                    <Tooltip />
                    <Line type="monotone" dataKey="users" stroke="#0D9488" strokeWidth={3} dot={{ r: 5 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

          {/* User Management Table */}
          <div className="saas-card p-4 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-heading font-bold text-lg sm:text-xl text-[#0F172A]">User Management Directory</h3>
              <span className="badge-ocean text-[10px]">
                {stats.users.length} {stats.users.length === 1 ? 'USER' : 'USERS'} IN DB
              </span>
            </div>

            <div className="overflow-x-auto no-scrollbar">
              <table className="w-full text-left border-collapse text-xs font-mono min-w-[680px]">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 font-bold uppercase">
                    <th className="py-3 px-4">Name</th>
                    <th className="py-3 px-4">Email</th>
                    <th className="py-3 px-4">Total Trips</th>
                    <th className="py-3 px-4">Role</th>
                    <th className="py-3 px-4">Joined</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {stats.users.map(u => {
                    const isSelf = currentUser?.id === u.id;
                    const isBusy = busyUserId === u.id;
                    return (
                      <tr key={u.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-2.5">
                            <img
                              src={u.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(u.name)}&backgroundColor=e2e8f0`}
                              alt={u.name}
                              className="w-7 h-7 rounded-full object-cover border border-slate-200"
                            />
                            <span className="font-heading font-bold text-sm text-[#0F172A]">
                              {u.name}
                              {isSelf && <span className="ml-1.5 text-[10px] font-mono text-emerald-700">(You)</span>}
                            </span>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-slate-500">{u.email}</td>
                        <td className="py-3.5 px-4 font-bold text-[#0284C7]">
                          {u.trips} {u.trips === 1 ? 'Trip' : 'Trips'}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className={`px-2 py-0.5 rounded border ${
                            u.role === 'Admin'
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-800 font-bold'
                              : 'bg-slate-100 border-slate-200 text-[#0F172A]'
                          }`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-slate-500">
                          {new Date(u.createdAt).toLocaleDateString()}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            u.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                          }`}>
                            {u.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <div className="inline-flex items-center gap-3">
                            <button
                              onClick={() => handleToggleRole(u)}
                              disabled={isSelf || isBusy}
                              className="text-[#0284C7] hover:underline font-bold disabled:opacity-40 disabled:no-underline disabled:cursor-not-allowed"
                            >
                              {u.role === 'Admin' ? 'Make Traveler' : 'Make Admin'}
                            </button>
                            <button
                              onClick={() => handleDeleteUser(u)}
                              disabled={isSelf || isBusy}
                              className="text-red-600 hover:text-red-700 disabled:opacity-30 disabled:cursor-not-allowed"
                              title={isSelf ? 'Cannot delete your own account' : `Delete ${u.name}`}
                              aria-label={`Delete ${u.name}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

    </div>
  );
}
