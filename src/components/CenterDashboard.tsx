import React from 'react';
import { 
  Users, 
  TrendingUp, 
  Clock, 
  Bell, 
  GraduationCap,
  Plus,
  ShieldCheck,
  ChevronRight,
  ChevronDown,
  ArrowUpRight
} from 'lucide-react';
import { cn, KpiCard, LevelBadge, PaymentStatusBadge, SectionHeader } from './UIComponents';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  ComposedChart
} from 'recharts';
import { 
  mockDashboardStats, 
  enrollmentEvolution, 
  mockStudents,
  mockCenters 
} from '../mockData';

export function CenterDashboard() {
  const centerStudents = mockStudents.filter(s => s.centerId === 'c1');
  const stats = {
    students: centerStudents.length,
    revenue: centerStudents.reduce((acc, s) => acc + s.totalPaid, 0),
    due: centerStudents.reduce((acc, s) => acc + (s.totalDue - s.totalPaid), 0),
    alerts: centerStudents.filter(s => s.paymentStatus === 'En retard').length
  };

  const levelColors: Record<string, string> = {
    A1: '#1A56DB', A2: '#3730A3', B1: '#92400E', B2: '#78350F', C1: '#9D174D'
  };

  const levelRepartition = [
    { name: 'A1', value: 5 },
    { name: 'A2', value: 8 },
    { name: 'B1', value: 12 },
    { name: 'B2', value: 7 },
    { name: 'C1', value: 3 },
  ];

  const paymentByLevel = [
    { level: 'A1', paid: 600000, due: 200000 },
    { level: 'A2', paid: 840000, due: 150000 },
    { level: 'B1', paid: 1200000, due: 300000 },
    { level: 'B2', paid: 1500000, due: 400000 },
    { level: 'C1', paid: 450000, due: 100000 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-bold text-text-primary tracking-tight">Bonjour, Michel</h1>
          <p className="text-[14px] text-text-secondary mt-1">Mers Jouvence · Dernière connexion il y a 2h</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-action text-white px-5 py-2.5 rounded-xl text-[14px] font-bold shadow-lg shadow-action/20 hover:bg-action/90 transition-all active:scale-95">
            <Plus className="w-5 h-5" />
            Inscrire un étudiant
          </button>
        </div>
      </div>

      {/* LIGNE 1: 4 KPI CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KpiCard 
          label="Mes étudiants" 
          value={stats.students} 
          icon={Users} 
          colorClass="border-l-action"
        />
        <KpiCard 
          label="Montant Encaissé" 
          value={`${(stats.revenue / 1000).toLocaleString()}k`} 
          icon={TrendingUp} 
          colorClass="border-l-success"
        />
        <KpiCard 
          label="Créances en cours" 
          value={`${(stats.due / 1000).toLocaleString()}k`} 
          icon={Clock} 
          colorClass="border-l-warning"
        />
        <KpiCard 
          label="Alertes paiement" 
          value={stats.alerts} 
          icon={Bell} 
          colorClass="border-l-danger"
        />
      </div>

      {/* LIGNE 2: DONUT NIVEAUX & BARRES PAIEMENTS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-12 xl:col-span-5 card-premium p-8 flex flex-col min-h-[400px]">
          <SectionHeader title="Nos étudiants par niveau" />
          <div className="flex-1 flex flex-col sm:flex-row items-center gap-8 justify-center">
            <div className="w-56 h-56 relative shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie 
                    data={levelRepartition} 
                    innerRadius={65} 
                    outerRadius={95} 
                    paddingAngle={5} 
                    dataKey="value"
                    animationBegin={0}
                    animationDuration={1500}
                  >
                    {levelRepartition.map((e, i) => <Cell key={i} fill={levelColors[e.name]} stroke="transparent" />)}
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
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-8">
                <span className="text-[32px] font-black text-text-primary">{centerStudents.length}</span>
                <span className="text-[10px] text-text-muted font-black uppercase tracking-[0.2em]">Total</span>
              </div>
            </div>
            <div className="space-y-3 w-full sm:w-auto">
              {levelRepartition.map(e => (
                <div key={e.name} className="flex items-center justify-between sm:justify-start gap-4">
                  <span className={cn("badge !w-10 text-center flex justify-center", LevelBadge({ level: e.name }).props.className)}>{e.name}</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm font-black text-text-primary">{e.value}</span>
                    <span className="text-[11px] text-text-muted font-bold tracking-tighter">({Math.round(e.value / centerStudents.length * 100)}%)</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-12 xl:col-span-7 card-premium p-8">
          <SectionHeader title="Suivi financier par niveau" />
          <div className="h-[280px]">
             <ResponsiveContainer width="100%" height="100%">
                <BarChart layout="vertical" data={paymentByLevel} margin={{ left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--border-main)" opacity={0.5} />
                  <XAxis type="number" hide />
                  <YAxis dataKey="level" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 13, fontWeight: 800, fill: 'var(--text-primary)' }} />
                  <Tooltip 
                    cursor={{ fill: 'var(--bg-tertiary)', opacity: 0.4 }} 
                    contentStyle={{ backgroundColor: 'var(--bg-secondary)', borderRadius: '12px', border: '1px solid var(--border-main)', color: 'var(--text-primary)', fontWeight: '700' }}
                    itemStyle={{ color: 'var(--text-primary)' }}
                  />
                  <Bar dataKey="paid" stackId="a" fill="#0E9F6E" radius={[0, 0, 0, 0]} name="Payé" />
                  <Bar dataKey="due" stackId="a" fill="var(--text-muted)" opacity={0.4} radius={[0, 6, 6, 0]} name="Restant" />
                </BarChart>
             </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* LIGNE 3: INSCRIPTIONS & RECOUVREMENT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-12 xl:col-span-8 card-premium p-8">
          <SectionHeader title="Nouvelles inscriptions" subtitle="Évolution sur les 12 derniers mois" />
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={enrollmentEvolution}>
                  <defs>
                    <linearGradient id="colorInscrCenter" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1A56DB" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#1A56DB" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-main)" opacity={0.3} />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-muted)', fontWeight: 700 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} hide />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--bg-secondary)', borderRadius: '16px', border: '1px solid var(--border-main)', fontWeight: '700' }}
                  />
                  <Area type="monotone" dataKey="current" stroke="#1A56DB" strokeWidth={4} fill="url(#colorInscrCenter)" />
               </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-12 xl:col-span-4 card-premium p-8 flex flex-col">
          <SectionHeader title="Objectif Recouvrement" />
          <div className="flex-1 flex flex-col items-center justify-center">
             <div className="relative w-48 h-48">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" stroke="var(--bg-tertiary)" strokeWidth="12" fill="none" />
                  <circle cx="50" cy="50" r="42" stroke="#0E9F6E" strokeWidth="12" fill="none" strokeDasharray="263.89" strokeDashoffset={263.89 * (1 - 0.86)} strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-[36px] font-black text-text-primary">86%</span>
                  <span className="text-[10px] text-text-muted font-black uppercase tracking-widest leading-none mt-1">Succès</span>
                </div>
             </div>
             <p className="mt-8 text-[11px] font-black text-text-muted uppercase tracking-[0.2em]">Taux de recouvrement du centre</p>
          </div>
        </div>
      </div>

      {/* LIGNE 4: ALERTES URGENTES */}
      {stats.alerts > 0 && (
        <div className="bg-red-500/5 dark:bg-red-500/10 border border-red-500/20 rounded-[32px] p-8 space-y-6">
          <div className="flex items-center gap-3 text-red-500 font-bold uppercase tracking-widest text-[13px]">
             <div className="w-2 h-2 rounded-full bg-red-500 animate-ping"></div>
             ⚠️ {stats.alerts} Paiements en retard
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {centerStudents.filter(s => s.paymentStatus === 'En retard').map(s => (
              <div key={s.id} className="card-premium p-5 group cursor-pointer hover:border-red-500 transition-all flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-bg-tertiary flex items-center justify-center font-black text-text-muted border border-border-main text-sm">
                    {s.name.substring(0, 2)}
                  </div>
                  <div>
                    <h4 className="text-[14px] font-black text-text-primary uppercase tracking-tighter truncate w-32">{s.name}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <LevelBadge level={s.currentLevel} />
                      <span className="text-[13px] font-black text-red-500">{s.tranches.find(t => !t.isPaid)?.amount.toLocaleString()} F</span>
                    </div>
                  </div>
                </div>
                <button className="w-10 h-10 flex items-center justify-center bg-bg-tertiary rounded-xl group-hover:bg-red-500 group-hover:text-white transition-all text-text-muted">
                  <ArrowUpRight className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* LIGNE 5: ETUDIANTS RECENTS */}
      <div className="card-premium overflow-hidden">
        <div className="px-8 py-6 border-b border-border-main flex items-center justify-between">
          <SectionHeader title="Étudiants récents" subtitle="Inscriptions des 30 derniers jours" />
          <button className="text-[13px] font-black text-action hover:text-action-hover uppercase tracking-widest transition-colors">Tout voir</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-bg-tertiary transition-colors">
              <tr>
                <th className="px-8 py-5 text-[11px] font-black uppercase text-text-muted tracking-widest">Étudiant</th>
                <th className="px-8 py-5 text-[11px] font-black uppercase text-text-muted tracking-widest">Niveau</th>
                <th className="px-8 py-5 text-[11px] font-black uppercase text-text-muted tracking-widest text-right">Montant Réglé</th>
                <th className="px-8 py-5 text-[11px] font-black uppercase text-text-muted tracking-widest">Statut</th>
                <th className="px-8 py-5 text-[11px] font-black uppercase text-text-muted tracking-widest">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-main transition-colors">
              {centerStudents.slice(0, 5).map((s) => (
                <tr key={s.id} className="hover:bg-bg-tertiary transition-colors cursor-pointer group">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-bg-tertiary flex items-center justify-center font-black text-text-muted border border-border-main text-xs">
                        {s.name.substring(0, 2)}
                      </div>
                      <span className="text-[14px] font-black text-text-primary uppercase group-hover:text-action transition-colors">{s.name}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <LevelBadge level={s.currentLevel} />
                  </td>
                  <td className="px-8 py-5 text-[15px] font-black text-emerald-500 text-right">
                    {s.totalPaid.toLocaleString()} F
                  </td>
                  <td className="px-8 py-5">
                    <PaymentStatusBadge status={s.paymentStatus} />
                  </td>
                  <td className="px-8 py-5 text-[13px] font-bold text-text-muted">
                    {s.registrationDate}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
