
import React, { useState, useEffect } from 'react';
import { 
  Wallet, 
  Users, 
  Plus, 
  CreditCard, 
  ShieldCheck, 
  TrendingUp, 
  ChevronRight, 
  Bell, 
  Lock, 
  Shuffle, 
  CheckCircle2,
  ArrowRightLeft,
  X,
  Sparkles,
  MoreHorizontal,
  History,
  Globe,
  Settings,
  LogOut,
  HelpCircle,
  User,
  AlertCircle,
  BrainCircuit
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { THEME, MOCK_DATA } from './constants';
import { ViewType, Circle } from './types';
import { GlassCard, PrimaryButton, IconButton, SectionHeader } from './components/UI';
import { getFinancialAdvice, suggestCircleGoal } from './services/geminiService';

// --- Welcome Screen Component ---
const WelcomeScreen = ({ onEnter }: { onEnter: () => void }) => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-black">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#111] to-[#0a0a0a] z-0"></div>
      <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] bg-purple-900/40 rounded-full blur-[120px] animate-blob mix-blend-screen"></div>
      <div className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[80%] bg-[#D4F458]/20 rounded-full blur-[120px] animate-blob animation-delay-2000 mix-blend-screen"></div>
      <div className="absolute top-[40%] left-[30%] w-[60%] h-[60%] bg-indigo-900/30 rounded-full blur-[120px] animate-blob animation-delay-4000 mix-blend-screen"></div>

      <div className="relative z-10 flex flex-col items-center text-center px-6 animate-in fade-in zoom-in duration-1000">
        <div className="mb-6">
           <div className="w-24 h-24 rounded-3xl bg-[#D4F458] flex items-center justify-center rotate-6 shadow-[0_0_50px_rgba(212,244,88,0.4)] border-4 border-white/10 backdrop-blur-md">
              <span className="text-5xl font-black text-black">P</span>
           </div>
        </div>
        <h1 className="text-6xl font-black text-white tracking-tighter mb-4 drop-shadow-2xl">
          Pardna <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4F458] to-emerald-400">Pro</span>
        </h1>
        <p className="text-neutral-400 text-lg mb-12 font-medium tracking-wide max-w-[200px] leading-relaxed">
          Access wealth.<br/>Build credit.<br/>Together.
        </p>
        <button 
          onClick={onEnter}
          className="group relative px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 hover:bg-white hover:text-black w-64"
        >
          <span className="relative z-10 flex items-center justify-center gap-2">
            Enter App <ChevronRight size={18} />
          </span>
        </button>
      </div>
    </div>
  );
};

// --- View Components ---

const DashboardView = ({ onNavigate, setCircle }: { onNavigate: (v: ViewType) => void, setCircle: (c: Circle) => void }) => {
  const [advice, setAdvice] = useState<string[]>([]);
  const [loadingAdvice, setLoadingAdvice] = useState(false);

  useEffect(() => {
    async function fetchAdvice() {
      setLoadingAdvice(true);
      const tips = await getFinancialAdvice(MOCK_DATA.user.name, MOCK_DATA.user.creditScore, MOCK_DATA.user.totalSaved);
      setAdvice(tips);
      setLoadingAdvice(false);
    }
    fetchAdvice();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-32">
      <div className="flex justify-between items-center px-2">
        <div className="flex flex-col">
          <span className="text-xs font-medium text-[#D4F458] tracking-widest uppercase mb-1">Welcome Back</span>
          <h1 className="text-3xl font-bold text-white tracking-tight">{MOCK_DATA.user.name}</h1>
        </div>
        <div className="relative">
          <IconButton icon={Bell} />
          <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-black"></span>
        </div>
      </div>

      <div className="relative group perspective-1000">
        <div className="absolute inset-0 bg-gradient-to-r from-[#D4F458] to-emerald-400 rounded-[32px] blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
        <div className="relative h-64 w-full bg-gradient-to-br from-neutral-800 to-neutral-900 rounded-[32px] p-8 border border-white/10 shadow-2xl overflow-hidden flex flex-col justify-between transform transition-transform duration-500 hover:rotate-x-2">
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/5 rounded-full blur-3xl"></div>
          <div className="flex justify-between items-start z-10">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/5">
              <ShieldCheck size={14} className="text-[#D4F458]" />
              <span className="text-xs font-semibold text-white tracking-wide">Credit: {MOCK_DATA.user.creditScore}</span>
            </div>
            <div className="text-xs text-neutral-500 font-bold tracking-widest uppercase">PREMIUM</div>
          </div>
          <div className="z-10">
            <span className="text-neutral-400 font-medium text-sm tracking-wide">Total Pot Value</span>
            <div className="flex items-baseline gap-2 mt-1">
              <h2 className="text-5xl font-bold text-white tracking-tighter">£{MOCK_DATA.user.totalSaved.toLocaleString()}</h2>
            </div>
            <div className="flex items-center gap-2 mt-2">
               <div className="px-2 py-0.5 bg-[#D4F458]/20 rounded text-[#D4F458] text-xs font-bold flex items-center">
                 <TrendingUp size={10} className="mr-1" /> +12%
               </div>
               <span className="text-neutral-500 text-xs">vs last month</span>
            </div>
          </div>
        </div>
      </div>

      <GlassCard className="p-6 border-[#D4F458]/20 bg-gradient-to-br from-zinc-900 to-black">
        <div className="flex items-center gap-2 mb-4">
          <BrainCircuit size={18} className="text-[#D4F458]" />
          <span className="text-sm font-bold text-white">AI Financial Advisor</span>
        </div>
        {loadingAdvice ? (
          <div className="flex gap-2 animate-pulse">
            <div className="h-4 bg-white/10 rounded w-full"></div>
            <div className="h-4 bg-white/10 rounded w-3/4"></div>
          </div>
        ) : (
          <div className="space-y-3">
            {advice.map((tip, idx) => (
              <div key={idx} className="flex gap-3 items-start">
                <div className="w-1.5 h-1.5 rounded-full bg-[#D4F458] mt-1.5"></div>
                <p className="text-xs text-neutral-400 leading-relaxed font-medium">{tip}</p>
              </div>
            ))}
          </div>
        )}
      </GlassCard>

      <div className="space-y-4">
        <SectionHeader title="Your Circles" action="View All" onAction={() => onNavigate('circles')} />
        {MOCK_DATA.circles.map((circle) => (
          <GlassCard 
            key={circle.id} 
            onClick={() => { setCircle(circle); onNavigate('detail'); }}
            className={`p-6 ${THEME.cardHover} relative overflow-hidden group`}
          >
            <div className="absolute top-0 right-0 p-12 bg-[#D4F458] rounded-full blur-[60px] opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
            <div className="flex justify-between items-start mb-6 relative z-10">
              <div className="flex gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-neutral-800 to-black border border-white/10 flex items-center justify-center text-xl font-bold text-white shadow-lg">
                  {circle.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white leading-tight">{circle.name}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-[#D4F458] bg-[#D4F458]/10 px-2 py-0.5 rounded font-medium">£{circle.contribution}/mo</span>
                    <span className="text-xs text-neutral-500 flex items-center gap-1"><Lock size={10}/> {circle.type}</span>
                  </div>
                </div>
              </div>
              <ChevronRight className="text-neutral-600 group-hover:text-white transition-colors" />
            </div>
            <div className="relative z-10">
              <div className="flex justify-between text-xs text-neutral-400 mb-2 font-medium tracking-wide">
                <span>Pot Progress</span>
                <span className="text-white">{circle.currentMonth} / {circle.members} Months</span>
              </div>
              <div className="h-1.5 w-full bg-neutral-800 rounded-full overflow-hidden">
                <div style={{ width: `${(circle.currentMonth / circle.members) * 100}%` }} className="h-full bg-[#D4F458] rounded-full shadow-[0_0_10px_#D4F458]"></div>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
};

const CirclesHubView = ({ onNavigate, setCircle }: { onNavigate: (v: ViewType) => void, setCircle: (c: Circle) => void }) => {
  const [filter, setFilter] = useState('active');

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-32">
      <div className="flex items-center justify-between px-2">
        <h1 className="text-3xl font-bold text-white tracking-tight">Circles Hub</h1>
        <IconButton icon={Plus} onClick={() => onNavigate('create')} />
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
        {['active', 'pending', 'completed'].map(f => (
          <button 
            key={f}
            onClick={() => setFilter(f)}
            className={`px-5 py-2.5 rounded-full text-sm font-bold capitalize transition-all ${filter === f ? 'bg-white text-black' : 'bg-white/5 text-neutral-400 hover:text-white border border-white/5'}`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {MOCK_DATA.circles.map((circle) => (
           <div key={circle.id} onClick={() => { setCircle(circle); onNavigate('detail'); }} className="cursor-pointer">
              <GlassCard className="p-4 flex items-center gap-4 hover:bg-white/10">
                 <div className="w-12 h-12 bg-[#D4F458]/10 rounded-full flex items-center justify-center text-[#D4F458]">
                   <Users size={20} />
                 </div>
                 <div className="flex-1">
                   <h4 className="font-bold text-white">{circle.name}</h4>
                   <span className="text-xs text-neutral-400">Next Payout: {circle.nextPay}</span>
                 </div>
                 <ChevronRight className="text-neutral-600" size={18} />
              </GlassCard>
           </div>
        ))}
      </div>

      <div className="h-px bg-white/10 w-full"></div>

      <div>
        <SectionHeader title="Discover Public Circles" />
        <div className="grid grid-cols-1 gap-4">
          {MOCK_DATA.publicCircles.map(pc => (
             <GlassCard key={pc.id} className="p-5 border-l-4 border-l-indigo-500">
                <div className="flex justify-between items-start mb-2">
                   <div className="bg-indigo-500/20 text-indigo-300 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                     <Globe size={10} /> Public
                   </div>
                   <span className="text-neutral-500 text-xs">{pc.spotsLeft} spots left</span>
                </div>
                <h4 className="font-bold text-white text-lg">{pc.name}</h4>
                <div className="flex items-center gap-4 mt-3 text-sm text-neutral-400">
                   <span>£{pc.contribution}/mo</span>
                   <span>•</span>
                   <span>{pc.members} Members</span>
                </div>
                <button className="w-full mt-4 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl text-sm font-bold transition-colors">
                  View Details
                </button>
             </GlassCard>
          ))}
        </div>
      </div>
    </div>
  )
}

const CreditHubView = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-32">
      <div className="px-2">
         <span className="text-xs font-medium text-[#D4F458] tracking-widest uppercase mb-1">Financial Health</span>
         <h1 className="text-3xl font-bold text-white tracking-tight">Credit Builder</h1>
      </div>

      <div className="flex justify-center py-8 relative">
         <div className="w-64 h-32 overflow-hidden relative">
            <div className="absolute top-0 left-0 w-64 h-64 rounded-full border-[12px] border-white/10 box-border"></div>
            <div className="absolute top-0 left-0 w-64 h-64 rounded-full border-[12px] border-[#D4F458] border-b-transparent border-l-transparent transform -rotate-45 box-border"></div>
         </div>
         <div className="absolute bottom-8 text-center">
            <span className="text-5xl font-black text-white tracking-tighter block">{MOCK_DATA.user.creditScore}</span>
            <span className="text-emerald-400 text-sm font-bold flex items-center justify-center gap-1">
              <TrendingUp size={12} /> Good
            </span>
         </div>
         <div className="absolute bottom-0 text-neutral-500 text-xs uppercase tracking-widest">Powered by Equifax & Pardna</div>
      </div>

      <GlassCard className="p-6 h-64">
         <SectionHeader title="Score History" />
         <div className="h-40 w-full">
            <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={MOCK_DATA.creditHistory}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#D4F458" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#D4F458" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                  <XAxis dataKey="month" stroke="#666" fontSize={12} axisLine={false} tickLine={false} />
                  <YAxis hide domain={[600, 850]} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #ffffff20', borderRadius: '12px' }}
                    itemStyle={{ color: '#D4F458' }}
                  />
                  <Area type="monotone" dataKey="score" stroke="#D4F458" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
               </AreaChart>
            </ResponsiveContainer>
         </div>
      </GlassCard>

      <div>
         <SectionHeader title="Impact Factors" />
         <div className="space-y-3">
            {[
              { name: "Pardna Contributions", status: "Excellent", color: "text-emerald-400" },
              { name: "Credit Usage", status: "Good", color: "text-[#D4F458]" },
              { name: "Account Age", status: "Fair", color: "text-yellow-400" }
            ].map((factor, i) => (
              <GlassCard key={i} className="p-4 flex justify-between items-center">
                 <span className="text-white font-medium">{factor.name}</span>
                 <span className={`text-sm font-bold ${factor.color}`}>{factor.status}</span>
              </GlassCard>
            ))}
         </div>
      </div>
    </div>
  )
}

const CreateFlowView = ({ onNavigate }: { onNavigate: (v: ViewType) => void }) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState<number | null>(null);
  const [goal, setGoal] = useState("");
  const [loadingSuggestion, setLoadingSuggestion] = useState(false);
  const [formData, setFormData] = useState({ contribution: 100, members: 10, name: "" });

  const handleSuggest = async () => {
    if (!goal) return;
    setLoadingSuggestion(true);
    const suggestion = await suggestCircleGoal(goal);
    setFormData({ contribution: suggestion.contribution, members: suggestion.members, name: suggestion.name });
    setLoadingSuggestion(false);
  };

  const spin = () => {
    setIsSpinning(true);
    setTimeout(() => { setIsSpinning(false); setResult(5); }, 2000);
  };

  if (result) {
    return (
      <div className="h-[80vh] flex flex-col items-center justify-center animate-in zoom-in-95 duration-500 px-6 text-center">
         <div className="w-32 h-32 rounded-full bg-[#D4F458] flex items-center justify-center mb-6 shadow-[0_0_50px_rgba(212,244,88,0.3)]">
            <span className="text-5xl font-black text-black">05</span>
         </div>
         <h2 className="text-3xl font-bold text-white mb-2">Month 5</h2>
         <p className="text-neutral-400 mb-8 max-w-[250px]">You secured the payout slot for <strong className="text-white">May 2026</strong>.</p>
         <PrimaryButton onClick={() => onNavigate('circles')}>Complete Setup</PrimaryButton>
      </div>
    );
  }

  return (
    <div className="pt-6 pb-32 animate-in slide-in-from-bottom duration-500">
       <div className="flex justify-between items-center mb-8">
         <button onClick={() => onNavigate('circles')} className="text-white font-medium">Cancel</button>
         <span className="text-neutral-500 text-xs font-bold uppercase tracking-widest">New Circle</span>
         <div className="w-12"></div>
       </div>
       <div className="space-y-6">
          <div className="relative">
            <label className="block text-neutral-400 text-xs font-bold uppercase tracking-widest mb-3 ml-1">What are you saving for?</label>
            <div className="flex gap-2">
              <input 
                type="text" 
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder="e.g. Dream Wedding" 
                className={`flex-1 p-5 rounded-2xl text-lg font-medium ${THEME.glassInput}`} 
              />
              <button 
                onClick={handleSuggest}
                disabled={loadingSuggestion}
                className="bg-white/5 p-4 rounded-2xl text-[#D4F458] hover:bg-white/10 active:scale-95 transition-all"
              >
                <BrainCircuit size={24} />
              </button>
            </div>
          </div>
          
          <div>
            <label className="block text-neutral-400 text-xs font-bold uppercase tracking-widest mb-3 ml-1">Circle Name</label>
            <input 
              type="text" 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="e.g. Summer Trip" 
              className={`w-full p-5 rounded-2xl text-lg font-medium ${THEME.glassInput}`} 
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-neutral-400 text-xs font-bold uppercase tracking-widest mb-3 ml-1">Contribution</label>
              <div className="relative">
                <span className="absolute left-5 top-1/2 -translate-y-1/2 text-neutral-500 text-lg">£</span>
                <input 
                  type="number" 
                  value={formData.contribution}
                  onChange={(e) => setFormData({...formData, contribution: Number(e.target.value)})}
                  className={`w-full p-5 pl-10 rounded-2xl text-lg font-medium ${THEME.glassInput}`} 
                />
              </div>
            </div>
            <div>
              <label className="block text-neutral-400 text-xs font-bold uppercase tracking-widest mb-3 ml-1">Members</label>
              <input 
                type="number" 
                value={formData.members}
                onChange={(e) => setFormData({...formData, members: Number(e.target.value)})}
                className={`w-full p-5 rounded-2xl text-lg font-medium ${THEME.glassInput}`} 
              />
            </div>
          </div>

          <PrimaryButton onClick={spin} icon={Shuffle} loading={isSpinning}>
            {isSpinning ? 'Shuffling...' : 'Spin for Payout Month'}
          </PrimaryButton>
       </div>
    </div>
  );
};

const CircleDetailView = ({ circle, onNavigate }: { circle: Circle, onNavigate: (v: ViewType) => void }) => {
  return (
    <div className="animate-in slide-in-from-right-10 duration-500 pb-32">
      <div className="flex items-center justify-between mb-8 sticky top-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-xl py-4 -mx-6 px-6 border-b border-white/5">
        <IconButton icon={ChevronRight} onClick={() => onNavigate('circles')} className="rotate-180" />
        <span className="font-bold text-white">{circle.name}</span>
        <IconButton icon={MoreHorizontal} />
      </div>

      <div className="flex flex-col items-center justify-center mb-10 relative">
        <div className="w-64 h-64 rounded-full border border-white/10 flex items-center justify-center relative bg-gradient-to-b from-neutral-900 to-black shadow-2xl">
            <div className="absolute inset-0 rounded-full border-2 border-[#D4F458] opacity-20 animate-pulse"></div>
            <div className="text-center z-10">
                <span className="block text-neutral-500 text-xs font-bold uppercase tracking-widest mb-2">Current Turn</span>
                <div className="w-16 h-16 mx-auto bg-white rounded-full mb-3 overflow-hidden border-2 border-[#D4F458] shadow-[0_0_15px_#D4F458]">
                   <img src={`https://picsum.photos/seed/${circle.id * 10}/64/64`} alt="User" className="w-full h-full object-cover" />
                </div>
                <h3 className="text-2xl font-bold text-white">Jessica T.</h3>
                <span className="text-[#D4F458] text-sm font-medium">Receives £{circle.totalPot.toLocaleString()}</span>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <GlassCard className="p-5 flex flex-col justify-between h-32">
           <div className="flex justify-between items-start">
             <span className="text-neutral-400 text-xs font-bold tracking-wider">YOUR PAYOUT</span>
             <History size={16} className="text-neutral-600" />
           </div>
           <div>
             <span className="text-2xl font-bold text-white block">Aug 24</span>
             <span className="text-xs text-neutral-500">Month {circle.myMonth} of {circle.members}</span>
           </div>
        </GlassCard>
        <div onClick={() => onNavigate('bridge')} className="relative overflow-hidden rounded-3xl p-5 flex flex-col justify-between h-32 bg-gradient-to-br from-indigo-900 to-purple-900 border border-white/10 cursor-pointer active:scale-95 transition-transform group">
           <div className="absolute top-0 right-0 p-8 bg-indigo-500 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
           <div className="flex justify-between items-start relative z-10">
             <span className="text-indigo-200 text-xs font-bold tracking-wider flex items-center gap-1">BRIDGE <Sparkles size={10}/></span>
             <ArrowRightLeft size={16} className="text-indigo-300" />
           </div>
           <div className="relative z-10">
             <span className="text-2xl font-bold text-white block">Get Early</span>
             <span className="text-xs text-indigo-300">5% Fee apply</span>
           </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-white font-bold px-2">Rotation Schedule</h3>
        <div className="bg-neutral-900/50 rounded-3xl border border-white/5 overflow-hidden backdrop-blur-sm">
           {circle.participants.map((p, idx) => (
             <div key={idx} className="flex items-center justify-between p-4 border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-4">
                  <span className={`text-sm font-mono ${p.status === 'paid' ? 'text-neutral-600' : 'text-white'}`}>0{p.month}</span>
                  <div className="flex flex-col">
                    <span className={`font-medium ${p.status === 'paid' ? 'text-neutral-500 line-through' : 'text-white'}`}>{p.name}</span>
                    {p.status === 'processing' && <span className="text-[10px] text-[#D4F458]">Processing Payout...</span>}
                  </div>
                </div>
                <div>
                   {p.status === 'paid' && <CheckCircle2 size={18} className="text-neutral-700" />}
                   {p.status === 'processing' && <div className="w-2 h-2 bg-[#D4F458] rounded-full animate-pulse shadow-[0_0_8px_#D4F458]"></div>}
                </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

const ProfileHubView = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-32">
       <div className="flex items-center gap-4 px-2 mb-8">
          <div className="w-20 h-20 rounded-full bg-[#D4F458] flex items-center justify-center text-3xl font-bold text-black border-4 border-[#0a0a0a] shadow-[0_0_20px_rgba(212,244,88,0.2)]">
             {MOCK_DATA.user.name.charAt(0)}
          </div>
          <div>
             <h1 className="text-2xl font-bold text-white">{MOCK_DATA.user.name}</h1>
             <p className="text-neutral-400 text-sm flex items-center gap-1">
               <CheckCircle2 size={12} className="text-blue-400" /> Identity Verified
             </p>
             <p className="text-neutral-600 text-xs mt-1">{MOCK_DATA.user.joinDate}</p>
          </div>
       </div>

       <div className="space-y-3">
          {[
            { icon: User, label: "Account Information" },
            { icon: CreditCard, label: "Payment Methods" },
            { icon: Bell, label: "Notifications" },
            { icon: Lock, label: "Privacy & Security" },
          ].map((item, i) => (
             <GlassCard key={i} className="p-4 flex items-center gap-4 hover:bg-white/10 cursor-pointer group">
                <div className="bg-white/5 p-2 rounded-lg text-white group-hover:text-[#D4F458] transition-colors">
                  <item.icon size={20} />
                </div>
                <span className="text-white font-medium flex-1">{item.label}</span>
                <ChevronRight className="text-neutral-600" size={16} />
             </GlassCard>
          ))}
       </div>

       <div className="h-px bg-white/10 w-full my-6"></div>

       <div className="space-y-3">
          <GlassCard className="p-4 flex items-center gap-4 hover:bg-white/10 cursor-pointer">
             <div className="bg-white/5 p-2 rounded-lg text-white"><HelpCircle size={20} /></div>
             <span className="text-white font-medium flex-1">Help & Support</span>
          </GlassCard>
          <button className="w-full p-4 flex items-center gap-4 text-red-400 hover:bg-red-400/10 rounded-3xl transition-colors">
             <div className="p-2"><LogOut size={20} /></div>
             <span className="font-medium">Log Out</span>
          </button>
       </div>
    </div>
  )
}

const BridgeModal = ({ onNavigate }: { onNavigate: (v: ViewType) => void }) => {
    return (
        <div className="absolute inset-0 z-50 bg-[#0a0a0a] animate-in slide-in-from-bottom duration-300 flex flex-col">
            <div className="p-6 flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white tracking-tight">Advance Bridge</h2>
                <IconButton icon={X} onClick={() => onNavigate('detail')} />
            </div>
            <div className="flex-1 px-6 flex flex-col items-center pt-8">
                 <div className="w-full bg-gradient-to-br from-indigo-600 to-purple-600 rounded-[32px] p-8 text-center shadow-2xl shadow-indigo-900/40 mb-8">
                    <span className="text-indigo-200 text-sm font-bold tracking-widest uppercase mb-2 block">Available Now</span>
                    <h1 className="text-6xl font-black text-white tracking-tighter mb-2">£2,400</h1>
                    <p className="text-white/80 text-sm">For a 5% fee (£120)</p>
                 </div>
                 <div className="space-y-4 w-full px-4 mb-8">
                    <div className="flex justify-between text-sm text-neutral-400">
                        <span>Original Payout</span>
                        <span className="text-white font-bold">Aug 2024</span>
                    </div>
                    <div className="flex justify-between text-sm text-neutral-400">
                        <span>Fee</span>
                        <span className="text-red-400 font-bold">-£120</span>
                    </div>
                    <div className="h-px bg-white/10"></div>
                    <div className="flex justify-between text-lg text-white">
                        <span className="font-bold">Total Receivabe</span>
                        <span className="font-black text-[#D4F458]">£2,280</span>
                    </div>
                 </div>
                 <PrimaryButton onClick={() => onNavigate('detail')} className="bg-indigo-500 text-white shadow-none mt-auto mb-8">Bridge Funds Now</PrimaryButton>
            </div>
        </div>
    )
}

// --- Main App Shell ---
export default function App() {
  const [view, setView] = useState<ViewType>('home'); 
  const [activeTab, setActiveTab] = useState<ViewType>('home');
  const [selectedCircle, setSelectedCircle] = useState<Circle>(MOCK_DATA.circles[0]);
  const [showWelcome, setShowWelcome] = useState(true);

  const navigate = (destination: ViewType) => {
    setView(destination);
    if (['home', 'circles', 'credit', 'profile'].includes(destination)) {
        setActiveTab(destination);
    }
  };

  if (showWelcome) {
    return <WelcomeScreen onEnter={() => setShowWelcome(false)} />;
  }

  return (
    <div className={`min-h-screen ${THEME.bg} font-sans selection:bg-[#D4F458] selection:text-black overflow-hidden relative`}>
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#D4F458]/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-md mx-auto h-screen relative flex flex-col">
        <div className="flex-1 overflow-y-auto no-scrollbar pt-6 px-6">
           {view === 'home' && <DashboardView onNavigate={navigate} setCircle={setSelectedCircle} />}
           {view === 'circles' && <CirclesHubView onNavigate={navigate} setCircle={setSelectedCircle} />}
           {view === 'credit' && <CreditHubView />}
           {view === 'profile' && <ProfileHubView />}
           {view === 'detail' && <CircleDetailView circle={selectedCircle} onNavigate={navigate} />}
           {view === 'create' && <CreateFlowView onNavigate={navigate} />}
           {view === 'bridge' && <BridgeModal onNavigate={navigate} />}
        </div>

        {/* Floating Bottom Nav */}
        <div className="absolute bottom-6 left-6 right-6 z-40">
           <div className="bg-[#1c1c1e]/90 backdrop-blur-2xl border border-white/10 rounded-[32px] h-20 px-6 flex justify-between items-center shadow-2xl">
              <button onClick={() => navigate('home')} className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'home' ? 'text-[#D4F458] scale-105' : 'text-neutral-500 hover:text-neutral-300'}`}>
                <Wallet size={24} strokeWidth={activeTab === 'home' ? 2.5 : 2} />
              </button>
              
              <button onClick={() => navigate('circles')} className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'circles' ? 'text-[#D4F458] scale-105' : 'text-neutral-500 hover:text-neutral-300'}`}>
                <Users size={24} strokeWidth={activeTab === 'circles' ? 2.5 : 2} />
              </button>

              <button onClick={() => navigate('create')} className="w-14 h-14 bg-[#D4F458] rounded-full flex items-center justify-center text-black shadow-[0_0_20px_rgba(212,244,88,0.4)] transform -translate-y-6 hover:scale-110 active:scale-95 transition-all border-4 border-[#0a0a0a]">
                <Plus size={28} strokeWidth={2.5} />
              </button>

              <button onClick={() => navigate('credit')} className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'credit' ? 'text-[#D4F458] scale-105' : 'text-neutral-500 hover:text-neutral-300'}`}>
                <CreditCard size={24} strokeWidth={activeTab === 'credit' ? 2.5 : 2} />
              </button>

               <button onClick={() => navigate('profile')} className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'profile' ? 'text-[#D4F458] scale-105' : 'text-neutral-500 hover:text-neutral-300'}`}>
                <div className={`w-6 h-6 rounded-full overflow-hidden border-2 ${activeTab === 'profile' ? 'border-[#D4F458]' : 'border-transparent'}`}>
                    <img src={`https://picsum.photos/seed/marcus_profile/24/24`} alt="Me" className="w-full h-full object-cover" />
                </div>
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}
