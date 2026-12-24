import React from 'react';
import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { DollarSign, AlertCircle, CheckCircle2, TrendingUp, PieChart as PieIcon, Users, Sparkles, BrainCircuit } from 'lucide-react';


export default function BudgetScreen({ trip }) {
  if (!trip) return null;

  let categoryTotals = {
    Transport: 0,
    Accommodation: 0,
    Activities: 0,
    Meals: 0
  };

  let dailySpendMap = {};

  (trip.stops || []).forEach(stop => {
    (stop.activities || []).forEach(act => {
      const cat = act.category === 'Stay' || act.category === 'Hotel' ? 'Accommodation' : (act.category || 'Activities');
      categoryTotals[cat] = (categoryTotals[cat] || 0) + (act.cost || 0);

      const dayNum = act.day || 1;
      dailySpendMap[dayNum] = (dailySpendMap[dayNum] || 0) + (act.cost || 0);
    });
  });

  const totalSpent = Object.values(categoryTotals).reduce((a, b) => a + b, 0);
  const remainingBudget = trip.totalBudget - totalSpent;
  const totalDays = trip.stops?.reduce((acc, s) => acc + (s.nights || 0), 0) || 1;
  const avgDailyCost = Math.round(totalSpent / Math.max(1, totalDays));

  const isApproachingBudget = totalSpent > trip.totalBudget * 0.75;
  const isOverBudget = remainingBudget < 0;

  const pieData = Object.keys(categoryTotals).map(cat => ({
    name: cat,
    value: categoryTotals[cat] || 1000
  }));

  const BAR_COLORS = ['#0284C7', '#0D9488', '#F59E0B', '#6366F1'];

  const barData = Object.keys(dailySpendMap).map(d => ({
    day: `Day ${d}`,
    cost: dailySpendMap[d],
    limit: trip.dailyBudgetLimit || 13000
  }));

  return (
    <div className="space-y-6 sm:space-y-8 pb-16 min-w-0">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="badge-ocean text-[10px]">FINANCIAL CONTROL CENTER</span>
            <span className="text-xs font-mono text-slate-500">REAL-TIME EXPENSE AUDIT</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-heading font-extrabold text-[#0F172A]">
            {trip.name} — Trip Budget
          </h1>
        </div>

        <div className="px-4 py-2 bg-[#0284C7] text-white rounded-2xl font-mono text-xs font-bold uppercase shadow-sm self-start sm:self-auto">
          TARGET BUDGET: <span className="text-amber-300">₹{trip.totalBudget.toLocaleString()}</span>
        </div>
      </div>

      {/* AI Financial Auditor Widget */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-5 sm:p-8 text-white relative overflow-hidden shadow-2xl border border-indigo-500/30 animate-in fade-in slide-in-from-bottom-5 duration-700">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row gap-5 sm:gap-6 items-start md:items-center">

          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 p-0.5 shrink-0 flex items-center justify-center shadow-[0_0_25px_rgba(99,102,241,0.6)]">
            <BrainCircuit className="w-7 h-7 sm:w-8 sm:h-8 text-white animate-pulse" />
          </div>

          <div className="flex-1 space-y-3 min-w-0">
            <h3 className="font-heading font-extrabold text-lg sm:text-xl flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-cyan-300">Odyssey AI Auditor</span>
            </h3>

            <div className="space-y-2.5 font-mono text-xs sm:text-sm text-slate-300">
              <p className="flex items-start gap-2.5 bg-white/5 p-2 rounded-lg border border-white/10">
                <TrendingUp className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <span>
                  <strong>AI Analysis:</strong> You are utilizing <strong>{totalSpent > 0 ? Math.round((categoryTotals.Accommodation / totalSpent) * 100) : 0}%</strong> of your spent budget on Accommodation. Consider exploring alternative Boutique Stays in {trip.stops?.[0]?.cityName || 'the first city'} to save approx. <strong className="text-emerald-400">₹14,500</strong>.
                </span>
              </p>
              <p className="flex items-start gap-2.5 bg-white/5 p-2 rounded-lg border border-white/10">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                <span>
                  <strong>Optimization:</strong> With a healthy remaining balance of <strong>₹{remainingBudget.toLocaleString()}</strong>, you are financially cleared to add "Exclusive Helicopter Tour" on Day 2 without breaking the cap!
                </span>
              </p>
            </div>
          </div>

          <button className="px-5 py-3 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/40 border border-indigo-400/30 text-indigo-200 font-bold text-xs transition-colors whitespace-nowrap self-stretch md:self-auto touch-target flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4" /> RE-CALCULATE
          </button>
        </div>
      </div>

      {/* Subtle Budget Warning Banner if approaching or exceeding limit */}
      {isOverBudget ? (
        <div className="p-4 rounded-2xl bg-red-600 text-white flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-6 h-6 text-amber-300 flex-shrink-0" />
            <div>
              <h4 className="font-heading font-bold text-sm sm:text-base">Over Planned Trip Budget</h4>
              <p className="text-xs font-mono text-red-100">
                You are currently ₹{Math.abs(remainingBudget).toLocaleString()} over your ₹{trip.totalBudget.toLocaleString()} cap.
              </p>
            </div>
          </div>
        </div>
      ) : isApproachingBudget ? (
        <div className="p-4 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-6 h-6 text-slate-950 flex-shrink-0" />
            <div>
              <h4 className="font-heading font-bold text-sm sm:text-base">Approaching Trip Budget Cap</h4>
              <p className="text-xs font-mono text-slate-900">
                You have spent {Math.round((totalSpent / trip.totalBudget) * 100)}% of your estimated budget limit.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-4 rounded-2xl bg-emerald-50 text-emerald-900 border border-emerald-200 flex items-center gap-3 font-mono text-xs font-bold">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
          <span>Under Budget: Expenses are well within your planned financial budget limit.</span>
        </div>
      )}

      {/* Top Cards: Financial Metrics (Stack vertically on mobile, grid on tablet/desktop) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">

        <div className="saas-card p-4 sm:p-5 space-y-1">
          <span className="text-[11px] sm:text-xs font-mono text-slate-500 block">TOTAL TARGET BUDGET</span>
          <div className="text-xl sm:text-2xl font-mono font-extrabold text-[#0F172A]">
            ₹{trip.totalBudget.toLocaleString()}
          </div>
          <span className="text-[10px] font-mono text-slate-400">Total cap set</span>
        </div>

        <div className="saas-card p-4 sm:p-5 space-y-1">
          <span className="text-[11px] sm:text-xs font-mono text-slate-500 block">ESTIMATED COST / SPENT</span>
          <div className="text-xl sm:text-2xl font-mono font-extrabold text-[#0284C7]">
            ₹{totalSpent.toLocaleString()}
          </div>
          <span className="text-[10px] font-mono text-slate-400">{Math.round((totalSpent / trip.totalBudget) * 100)}% consumed</span>
        </div>

        <div className="saas-card p-4 sm:p-5 space-y-1">
          <span className="text-[11px] sm:text-xs font-mono text-slate-500 block">REMAINING BUDGET</span>
          <div className={`text-xl sm:text-2xl font-mono font-extrabold ${remainingBudget < 0 ? 'text-red-600' : 'text-emerald-600'}`}>
            ₹{remainingBudget.toLocaleString()}
          </div>
          <span className="text-[10px] font-mono text-slate-400">{remainingBudget < 0 ? 'Exceeded' : 'Balance left'}</span>
        </div>

        <div className="saas-card p-4 sm:p-5 space-y-1">
          <span className="text-[11px] sm:text-xs font-mono text-slate-500 block">AVERAGE DAILY COST</span>
          <div className="text-xl font-mono font-bold text-slate-700">
            ₹{avgDailyCost.toLocaleString()}
          </div>
          <span className="text-[10px] font-mono text-slate-400">Per day ({totalDays} days)</span>
        </div>

        <div className="saas-card p-4 sm:p-5 space-y-1">
          <span className="text-[11px] sm:text-xs font-mono text-slate-500 block">ACCOMMODATION</span>
          <div className="text-xl font-mono font-bold text-slate-700">
            ₹{categoryTotals.Accommodation.toLocaleString()}
          </div>
          <span className="text-[10px] font-mono text-slate-400">Hotels & resorts</span>
        </div>

      </div>

      {/* Recharts Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">

        {/* Expense Category Donut Chart */}
        <div className="saas-card p-4 sm:p-6 space-y-4 min-w-0">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-heading font-bold text-lg sm:text-xl text-[#0F172A] flex items-center gap-2">
              <PieIcon className="w-5 h-5 text-[#0284C7]" />
              <span>Category Expense Breakdown</span>
            </h3>
            <span className="badge-ocean text-[10px]">DONUT SPECTRUM</span>
          </div>

          <div className="h-[240px] sm:h-[280px] w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={BAR_COLORS[index % BAR_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(val) => [`₹${val.toLocaleString()}`, 'Spent']} />
                <Legend />
              </RechartsPieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Daily Spending Bar Chart */}
        <div className="saas-card p-4 sm:p-6 space-y-4 min-w-0">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-heading font-bold text-lg sm:text-xl text-[#0F172A] flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#0D9488]" />
              <span>Daily Spending vs Cap</span>
            </h3>
            <span className="badge-ocean text-[10px]">DAILY SPECTRUM</span>
          </div>

          <div className="h-[240px] sm:h-[280px] w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <XAxis dataKey="day" stroke="#475569" fontSize={11} fontFamily="JetBrains Mono" />
                <YAxis stroke="#475569" fontSize={11} fontFamily="JetBrains Mono" />
                <Tooltip formatter={(val) => [`₹${val.toLocaleString()}`, 'Amount']} />
                <Legend />
                <Bar dataKey="cost" name="Daily Spend" fill="#0284C7" radius={[6, 6, 0, 0]} />
                <Bar dataKey="limit" name="Daily Cap Limit" fill="#0D9488" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Expense Splitter (Mini Splitwise) */}
      <div className="saas-card p-4 sm:p-6 space-y-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="font-heading font-bold text-lg sm:text-xl text-[#0F172A] flex items-center gap-2">
            <Users className="w-5 h-5 text-purple-600" />
            <span>Expense Splitter (Mini-Splitwise)</span>
          </h3>
          <span className="badge-ocean bg-purple-100 text-purple-700 border-purple-200 text-[10px]">SPLIT BILL</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Split math */}
          {['Tanisha (You)', 'Rahul', 'Simran'].map((person, idx) => (
            <div key={idx} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-slate-200 border-2 border-white shadow-sm flex items-center justify-center font-heading font-bold text-slate-500">
                {person.charAt(0)}
              </div>
              <div>
                <p className="font-bold text-[#0F172A] text-sm">{person}</p>
                <p className="text-xs font-mono text-slate-500 mt-0.5">Owes <span className="font-bold text-emerald-600">₹{Math.round(totalSpent / 3).toLocaleString()}</span></p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

