import React from 'react';
import { 
  School, 
  Users, 
  TrendingUp, 
  MapPin, 
  User, 
  ArrowUpRight, 
  Trophy,
  PieChart as PieIcon,
  Activity,
  CreditCard,
  ChevronRight,
  BookOpen
} from 'lucide-react';
import { motion } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { cn, SectionHeader, LevelBadge } from './UIComponents';
import { mockCenters, caByCenter } from '../mockData';

const CenterStatsCard: React.FC<{ center: any, index: number }> = ({ center, index }) => {
  // Mocking some extended data for each center
  const levelData = [
    { name: 'A1', value: Math.floor(center.studentCount * 0.3) },
    { name: 'A2', value: Math.floor(center.studentCount * 0.25) },
    { name: 'B1', value: Math.floor(center.studentCount * 0.2) },
    { name: 'B2', value: Math.floor(center.studentCount * 0.15) },
  ];

  const vorbereitungCounts = {
    A1: Math.floor(levelData[0].value * 0.4),
    A2: Math.floor(levelData[1].value * 0.5),
    B1: Math.floor(levelData[2].value * 0.7),
    B2: Math.floor(levelData[3].value * 0.9),
  };

  const paymentRate = 75 + Math.floor(Math.random() * 20); // 75-95%
  const COLORS = ['#1A56DB', '#FF9F1C', '#0E9F6E', '#E71D36'];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="card-premium p-0 overflow-hidden group hover:shadow-2xl transition-all duration-500"
    >
      <div className="p-8 border-b border-border-main bg-bg-secondary/30">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 bg-navy rounded-2xl flex items-center justify-center text-white shadow-xl shadow-navy/20 group-hover:rotate-3 transition-transform">
              <School className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-xl font-bold text-text-primary tracking-tight group-hover:text-action transition-colors">{center.name}</h4>
              <div className="flex items-center gap-3 mt-1.5">
                <div className="flex items-center gap-1 text-[11px] font-bold text-text-muted uppercase tracking-widest">
                  <MapPin className="w-3 h-3" /> {center.location}
                </div>
                <div className="w-1 h-1 bg-border-main rounded-full"></div>
                <div className="flex items-center gap-1 text-[11px] font-bold text-text-muted uppercase tracking-widest">
                  <User className="w-3 h-3" /> {center.managerName}
                </div>
              </div>
            </div>
          </div>
          <button className="w-12 h-12 rounded-xl bg-bg-tertiary flex items-center justify-center text-text-muted hover:bg-action hover:text-white transition-all">
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* STATS PRINCIPALES */}
        <div className="space-y-8">
          <div>
            <p className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] mb-4">Indicateurs Clés</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-bg-tertiary rounded-2xl border border-border-main/50">
                <div className="flex items-center justify-between mb-2">
                  <Users className="w-4 h-4 text-action" />
                  <span className="text-[10px] font-black text-emerald-500 uppercase">+12%</span>
                </div>
                <p className="text-2xl font-black text-text-primary">{center.studentCount}</p>
                <p className="text-[10px] font-bold text-text-secondary uppercase">Étudiants</p>
              </div>
              <div className="p-4 bg-bg-tertiary rounded-2xl border border-border-main/50">
                <div className="flex items-center justify-between mb-2">
                  <CreditCard className="w-4 h-4 text-orange" />
                  <TrendingUp className="w-4 h-4 text-emerald-500" />
                </div>
                <p className="text-2xl font-black text-text-primary">{(center.totalRevenue / 1000).toLocaleString()}k</p>
                <p className="text-[10px] font-bold text-text-secondary uppercase">Encaissé</p>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <p className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">Recouvrement</p>
              <span className="text-[12px] font-black text-text-primary">{paymentRate}%</span>
            </div>
            <div className="h-3 w-full bg-bg-tertiary rounded-full overflow-hidden border border-border-main/50">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${paymentRate}%` }}
                transition={{ duration: 1, delay: 0.5 }}
                className={cn(
                  "h-full rounded-full",
                  paymentRate > 90 ? "bg-emerald-500" : paymentRate > 80 ? "bg-action" : "bg-orange"
                )}
              ></motion.div>
            </div>
            <p className="text-[10px] text-text-secondary mt-2 font-medium italic">Objectif : 95% avant fin de mois</p>
          </div>
        </div>

        {/* RÉPARTITION NIVEAUX */}
        <div className="flex flex-col">
          <p className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
            <PieIcon className="w-3 h-3" /> Répartition Niveaux
          </p>
          <div className="flex-1 flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie
                  data={levelData}
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {levelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="transparent" />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--bg-secondary)', 
                    border: '1px solid var(--border-main)', 
                    borderRadius: '12px',
                    color: 'var(--text-primary)',
                    fontWeight: '700'
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-xl font-black text-text-primary">{center.studentCount}</span>
              <span className="text-[8px] text-text-muted uppercase font-black">Total</span>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2">
            {levelData.map((entry, idx) => (
              <div key={entry.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[idx] }}></div>
                  <span className="text-[11px] font-bold text-text-muted">{entry.name}</span>
                </div>
                <span className="text-[12px] font-black text-text-primary">{entry.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* VORBEREITUNG STATS */}
        <div>
          <p className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
            <BookOpen className="w-3 h-3" /> Vorbereitung Status
          </p>
          <div className="space-y-4">
            {Object.entries(vorbereitungCounts).map(([lvl, count]) => {
              const totalInLevel = levelData.find(d => d.name === lvl)?.value || 1;
              const percent = Math.round((count / totalInLevel) * 100);
              return (
                <div key={lvl} className="bg-bg-tertiary p-3 rounded-xl border border-border-main/30 group/item hover:border-vorbereitung/30 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <LevelBadge level={lvl} />
                      <span className="text-[11px] font-black text-text-primary uppercase">{count} inscrits</span>
                    </div>
                    <span className="text-[10px] font-black text-vorbereitung">{percent}% du niv.</span>
                  </div>
                  <div className="h-1.5 w-full bg-bg-primary rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${percent}%` }}
                      transition={{ duration: 1 }}
                      className="h-full bg-vorbereitung"
                    ></motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function CentersView() {
  // Sort centers by revenue to show "leaderboard"
  const sortedCenters = [...caByCenter].sort((a, b) => b.encaissé - a.encaissé);
  const bestCenter = mockCenters.find(c => c.name.includes(sortedCenters[0].name)) || mockCenters[0];

  return (
    <div className="space-y-10 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-[32px] font-black text-text-primary tracking-tighter uppercase mb-2">Nos Centres de Formation</h1>
          <p className="text-text-secondary font-medium">Analyse comparative des performances et suivi opérationnel</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-6 py-3 bg-navy text-white font-black rounded-2xl shadow-xl shadow-navy/20 flex items-center gap-2 uppercase tracking-widest text-[11px] hover:scale-105 transition-all active:scale-95">
             Ajouter un centre <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* TOP PERFORMER & LEADERBOARD */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        <div className="xl:col-span-8 card-premium p-8 relative overflow-hidden bg-gradient-to-br from-bg-secondary to-bg-tertiary">
          <div className="absolute top-0 right-0 p-12 text-action/5 pointer-events-none">
            <Trophy className="w-64 h-64 rotate-12" />
          </div>
          
          <div className="relative z-10">
            <SectionHeader 
              title="Analyse comparative des revenus" 
              subtitle="Performance financière par centre pour le mois en cours" 
            />
            
            <div className="h-[350px] mt-10">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={caByCenter} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-main)" opacity={0.5} />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 11, fontWeight: 900, fill: 'var(--text-muted)' }} 
                    dy={15}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 11, fontWeight: 900, fill: 'var(--text-muted)' }} 
                    tickFormatter={(val) => `${(val / 1000000).toFixed(1)}M`}
                  />
                  <Tooltip
                    cursor={{ fill: 'var(--action-soft)', opacity: 0.1 }}
                    contentStyle={{ 
                      backgroundColor: 'var(--bg-secondary)', 
                      border: '1px solid var(--border-main)', 
                      borderRadius: '16px',
                      boxShadow: '20px 20px 60px #d1d9e6, -20px -20px 60px #ffffff',
                      color: 'var(--text-primary)',
                      padding: '12px 16px'
                    }}
                    itemStyle={{ color: 'var(--text-primary)', fontWeight: '900', fontSize: '13px' }}
                  />
                  <Bar 
                    dataKey="encaissé" 
                    fill="var(--color-action)" 
                    radius={[12, 12, 0, 0]} 
                    barSize={40}
                    name="Chiffre d'Affaires"
                  >
                    {caByCenter.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={index === 0 ? 'var(--color-action)' : 'var(--text-muted)'} 
                        fillOpacity={index === 0 ? 1 : 0.2} 
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* BEST CENTER HIGHLIGHT */}
        <div className="xl:col-span-4 bg-navy rounded-[40px] p-8 text-white relative overflow-hidden shadow-2xl flex flex-col">
           <div className="absolute top-0 right-0 w-64 h-64 bg-orange/20 blur-[100px] -mr-32 -mt-32"></div>
           <div className="relative z-10 flex-1 flex flex-col">
              <div className="w-12 h-12 bg-orange rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg shadow-orange/30">
                <Trophy className="w-6 h-6" />
              </div>
              <h3 className="text-3xl font-black tracking-tighter leading-none mb-2">Centre Excellence</h3>
              <p className="text-white/60 text-[11px] font-bold uppercase tracking-[0.2em] mb-10">Mois d'Avril 2026</p>
              
              <div className="mt-auto space-y-8">
                 <div>
                    <h4 className="text-[28px] font-black tracking-tight">{bestCenter.name}</h4>
                    <p className="text-orange font-bold flex items-center gap-2 mt-1">
                      <Activity className="w-4 h-4" /> Meilleur taux de croissance (+18%)
                    </p>
                 </div>
                 
                 <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 backdrop-blur-md p-4 rounded-3xl border border-white/10">
                       <p className="text-[9px] font-black text-white/40 uppercase tracking-widest mb-1">Rétention</p>
                       <p className="text-xl font-black">98.5%</p>
                    </div>
                    <div className="bg-white/5 backdrop-blur-md p-4 rounded-3xl border border-white/10">
                       <p className="text-[9px] font-black text-white/40 uppercase tracking-widest mb-1">Satisfaction</p>
                       <p className="text-xl font-black">4.9/5</p>
                    </div>
                 </div>
                 
                 <button className="w-full py-4 bg-white text-navy font-black rounded-2xl uppercase tracking-widest text-[11px] hover:bg-orange hover:text-white transition-all duration-300">
                    Consulter le rapport complet
                 </button>
              </div>
           </div>
        </div>
      </div>

      {/* INDIVIDUAL CENTERS STATS */}
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <SectionHeader title="Statistiques détaillées par centre" subtitle="Vue granulaire des niveaux et du module Vorbereitung" />
          <div className="flex bg-bg-tertiary p-1 rounded-xl border border-border-main">
            <button className="px-4 py-2 bg-white text-navy font-black rounded-lg shadow-sm text-[10px] uppercase tracking-widest">Grille</button>
            <button className="px-4 py-2 text-text-muted font-black text-[10px] uppercase tracking-widest opacity-50">Liste</button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10">
           {mockCenters.map((center, index) => (
             <CenterStatsCard key={center.id} center={center} index={index} />
           ))}
        </div>
      </div>
    </div>
  );
}
