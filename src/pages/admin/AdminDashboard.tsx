import React from 'react';
import { FileText, FileSpreadsheet, Shield, Activity, Users, FileCheck, Award, Zap, Settings, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const topStudentsData = [
  { name: 'Ana Silva', score: 980 },
  { name: 'Lucas Costa', score: 940 },
  { name: 'Beatriz Souza', score: 910 },
  { name: 'João Pedro', score: 890 },
  { name: 'Mariana Lima', score: 860 },
];

const governanceData = [
  { module: 'Auth Service', status: 'Optimal', uptime: '99.9%' },
  { module: 'Data Pipeline', status: 'Stable', uptime: '99.8%' },
  { module: 'AI Core', status: 'Scaling', uptime: '100%' },
  { module: 'Storage', status: 'Optimal', uptime: '99.9%' },
];

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12 relative overflow-hidden font-sans">
      <style>{`
        @keyframes gradient-x {
          0%, 100% {
            background-size: 200% 200%;
            background-position: left center;
          }
          50% {
            background-size: 200% 200%;
            background-position: right center;
          }
        }
        .animate-gradient-x {
          animation: gradient-x 15s ease infinite;
        }
      `}</style>
      {/* Background Orbs for Aurora Effect */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-400/30 blur-[120px] animate-[pulse_6s_ease-in-out_infinite] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-teal-400/20 blur-[150px] animate-[pulse_8s_ease-in-out_infinite_alternate] pointer-events-none" />
      <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] rounded-full bg-purple-400/20 blur-[100px] animate-[pulse_7s_ease-in-out_infinite] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-8 relative z-10">
        
        {/* Executive Hero Banner */}
        <div className="rounded-[2.5rem] bg-white/40 backdrop-blur-xl border border-white/60 p-8 shadow-glass flex flex-col md:flex-row justify-between items-center gap-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-teal-500/10 opacity-50 animate-gradient-x" />
          
          <div className="relative z-10">
            <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight mb-2 flex items-center gap-3">
              <Shield className="w-10 h-10 text-indigo-600" />
              Lumenios Admin
            </h1>
            <p className="text-slate-600 text-lg font-medium">
              Command Center & Governance Hub
            </p>
          </div>
          
          <div className="relative z-10 flex gap-4">
            <button className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/60 hover:bg-white/80 border border-white/80 text-slate-700 font-semibold shadow-sm transition-all hover:scale-105 active:scale-95">
              <FileText className="w-5 h-5 text-red-500" />
              PDF
            </button>
            <button className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/60 hover:bg-white/80 border border-white/80 text-slate-700 font-semibold shadow-sm transition-all hover:scale-105 active:scale-95">
              <FileSpreadsheet className="w-5 h-5 text-green-600" />
              Excel
            </button>
          </div>
        </div>

        {/* 4 KPIs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Active Classes */}
          <div className="rounded-[2.5rem] bg-white/50 backdrop-blur-xl border border-white/60 p-6 shadow-glass hover:-translate-y-1 transition-transform">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-blue-100 rounded-2xl text-blue-600">
                <Activity className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold px-2 py-1 bg-green-100 text-green-700 rounded-full">+12%</span>
            </div>
            <p className="text-slate-500 font-medium mb-1">Active Classes</p>
            <p className="text-3xl font-black text-slate-800">142</p>
          </div>

          {/* Total Students */}
          <div className="rounded-[2.5rem] bg-white/50 backdrop-blur-xl border border-white/60 p-6 shadow-glass hover:-translate-y-1 transition-transform">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-purple-100 rounded-2xl text-purple-600">
                <Users className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold px-2 py-1 bg-green-100 text-green-700 rounded-full">+5%</span>
            </div>
            <p className="text-slate-500 font-medium mb-1">Total Students</p>
            <p className="text-3xl font-black text-slate-800">3,450</p>
          </div>

          {/* Generated Activities */}
          <div className="rounded-[2.5rem] bg-white/50 backdrop-blur-xl border border-white/60 p-6 shadow-glass hover:-translate-y-1 transition-transform">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-orange-100 rounded-2xl text-orange-600">
                <FileCheck className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold px-2 py-1 bg-green-100 text-green-700 rounded-full">+24%</span>
            </div>
            <p className="text-slate-500 font-medium mb-1">Generated Activities</p>
            <p className="text-3xl font-black text-slate-800">12,890</p>
          </div>

          {/* Admin Credential */}
          <div className="rounded-[2.5rem] bg-gradient-to-br from-slate-800 to-slate-900 text-white p-6 shadow-glass hover:-translate-y-1 transition-transform relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-20">
              <Award className="w-24 h-24" />
            </div>
            <div className="relative z-10">
              <div className="p-3 bg-white/10 rounded-2xl text-yellow-400 w-fit mb-4 backdrop-blur-sm">
                <Zap className="w-6 h-6" />
              </div>
              <p className="text-slate-300 font-medium mb-1">Admin Credential</p>
              <p className="text-2xl font-black text-white">Valid • Tier 1</p>
              <p className="text-sm text-slate-400 mt-2 font-mono">ID: ADMIN-8890</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Top Students Honor Board */}
          <div className="lg:col-span-2 rounded-[2.5rem] bg-white/40 backdrop-blur-xl border border-white/60 p-8 shadow-glass">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-indigo-500" />
                Top Students Honor Board
              </h2>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topStudentsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#64748b', fontSize: 14, fontWeight: 500 }} 
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#64748b' }} 
                  />
                  <Tooltip 
                    cursor={{ fill: 'rgba(226, 232, 240, 0.4)' }}
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }}
                  />
                  <Bar dataKey="score" radius={[8, 8, 0, 0]}>
                    {topStudentsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 0 ? '#6366f1' : '#94a3b8'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Cortex Analytics & Governance Grid */}
          <div className="rounded-[2.5rem] bg-white/40 backdrop-blur-xl border border-white/60 p-8 shadow-glass">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2 mb-6">
              <Settings className="w-6 h-6 text-slate-600" />
              Cortex Governance
            </h2>
            <div className="space-y-4">
              {governanceData.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 rounded-2xl bg-white/60 border border-white/80 shadow-sm hover:shadow-md transition-shadow">
                  <div>
                    <p className="font-bold text-slate-800">{item.module}</p>
                    <p className="text-xs text-slate-500 font-medium">{item.uptime} Uptime</p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-bold ${
                    item.status === 'Optimal' ? 'bg-green-100 text-green-700' :
                    item.status === 'Stable' ? 'bg-blue-100 text-blue-700' :
                    'bg-purple-100 text-purple-700'
                  }`}>
                    {item.status}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
