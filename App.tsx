import React, { useState, useEffect, useMemo } from 'react';
import { 
  ChevronDown,
  Play, 
  Pause, 
  RotateCcw, 
  Activity, 
  ClipboardList, 
  Thermometer, 
  Zap, 
  Droplets, 
  Wind, 
  AlertCircle,
  Syringe,
  ShieldAlert,
  HeartPulse,
  BookOpen,
  Heart,
  Workflow,
  Baby,
  ShieldCheck,
  Skull,
  Users,
  Stethoscope,
  RefreshCw
} from 'lucide-react';
import { SpecialCircumstance, DrugInfo, TheorySection } from './types';
import { SPECIAL_DRUGS, GUIDELINE_TIPS, RESUS_STATS } from './constants';

const App: React.FC = () => {
  const [weight, setWeight] = useState<number>(20);
  const [age, setAge] = useState<number>(5);
  const [activeCondition, setActiveCondition] = useState<SpecialCircumstance>(SpecialCircumstance.ANAPHYLAXIS);
  const [activeTab, setActiveTab] = useState<'drug' | 'tips' | 'theory'>('drug');
  const [timer, setTimer] = useState<number>(0);
  const [cycleTimer, setCycleTimer] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [expandedTheoryId, setExpandedTheoryId] = useState<string | null>('survival');

  useEffect(() => {
    let interval: any;
    if (isRunning) {
      interval = setInterval(() => {
        setTimer((prev) => prev + 1);
        setCycleTimer((prev) => (prev + 1) % 120); 
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getConditionIcon = (condition: SpecialCircumstance) => {
    switch (condition) {
      case SpecialCircumstance.ANAPHYLAXIS: return <Zap className="w-4 h-4 text-red-500" />;
      case SpecialCircumstance.ASTHMA: return <Wind className="w-4 h-4 text-blue-400" />;
      case SpecialCircumstance.DROWNING: return <Droplets className="w-4 h-4 text-cyan-500" />;
      case SpecialCircumstance.HYPERKALEMIA: return <Activity className="w-4 h-4 text-orange-500" />;
      case SpecialCircumstance.HYPERTHERMIA: return <Thermometer className="w-4 h-4 text-red-600" />;
      case SpecialCircumstance.HYPOTHERMIA: return <Thermometer className="w-4 h-4 text-blue-600" />;
      case SpecialCircumstance.LOCAL_ANESTHETIC: return <ShieldAlert className="w-4 h-4 text-purple-500" />;
      case SpecialCircumstance.POST_CARDIAC_SURGERY: return <HeartPulse className="w-4 h-4 text-rose-500" />;
      case SpecialCircumstance.LVAD: return <Workflow className="w-4 h-4 text-emerald-500" />;
      case SpecialCircumstance.ELECTRIC_SHOCK: return <Zap className="w-4 h-4 text-amber-500" />;
      case SpecialCircumstance.PREGNANCY: return <Baby className="w-4 h-4 text-pink-500" />;
      case SpecialCircumstance.OPIOID_OVERDOSE: return <Skull className="w-4 h-4 text-indigo-500" />;
      case SpecialCircumstance.ORGANOPHOSPHATE: return <AlertCircle className="w-4 h-4 text-green-600" />;
      case SpecialCircumstance.TENSION_PNEUMOTHORAX: return <Wind className="w-4 h-4 text-rose-400" />;
      case SpecialCircumstance.PULMONARY_EMBOLISM: return <Activity className="w-4 h-4 text-blue-600" />;
      default: return <AlertCircle className="w-4 h-4 text-gray-500" />;
    }
  };

  const stats = useMemo(() => RESUS_STATS[activeCondition], [activeCondition]);

  const theoryPoints: TheorySection[] = [
    {
      id: 'survival',
      title: '生存链 (Chain of Survival)',
      subtitle: 'Chain of Survival',
      category: '核心体系',
      icon: 'Heart',
      content: (
        <div className="space-y-4">
          <div className="bg-blue-600 rounded-2xl p-4 text-white">
            <h5 className="font-bold text-sm mb-2">院内生存链 (IHCA)</h5>
            <p className="text-[11px] leading-relaxed opacity-90">早期识别预防 → 启动响应 → 高质量 CPR → 高级生命支持 → 复苏后护理 → 康复</p>
          </div>
          <div className="bg-emerald-600 rounded-2xl p-4 text-white">
            <h5 className="font-bold text-sm mb-2">院外生存链 (OHCA)</h5>
            <p className="text-[11px] leading-relaxed opacity-90">预防 → 启动响应 → 高质量 CPR → 快速除颤 → ALS 与转运 → 复苏后护理 → 康复</p>
          </div>
          <p className="text-[10px] text-slate-400 italic">2025 更新：生存链第 6 环“康复”贯穿急性期后的多学科管理。</p>
        </div>
      )
    },
    {
      id: 'general_principle',
      title: '通用复苏原则',
      subtitle: 'General Principles',
      category: '核心共识',
      icon: 'ShieldCheck',
      content: (
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-xl">
          <p className="text-xs text-slate-700 leading-relaxed font-medium">
            除非另有说明，所有患者均应根据标准 PALS 指南接受气道管理、通气支持以及针对低血压、心律失常的治疗。
          </p>
          <p className="text-[10px] text-slate-500 mt-2 font-bold">
            特殊干预不应延迟高质量 CPR、有效通气和早期除颤。
          </p>
        </div>
      )
    },
    {
      id: 'airway',
      title: '气道与通气策略',
      subtitle: 'Airway & Ventilation',
      category: '核心技能',
      icon: 'Wind',
      content: (
        <div className="space-y-3">
          <ul className="list-disc list-inside text-xs text-slate-600 space-y-2">
            <li><strong>通气频率：</strong> 心脏骤停期间，给予高级气道后为 20-30 次/分。</li>
            <li><strong>EtCO2 监测：</strong> 确认气管导管位置。若 CPR 期间持续 &lt; 10 mmHg，应优化按压。</li>
            <li><strong>带套囊导管：</strong> 推荐使用带套囊导管以减少漏气。</li>
          </ul>
        </div>
      )
    },
    {
      id: 'circulation',
      title: '循环与高质量 CPR',
      subtitle: 'High-Quality CPR',
      category: '临床金标准',
      icon: 'Activity',
      content: (
        <div className="space-y-3">
          <div className="bg-rose-50 border-l-4 border-rose-500 p-3">
            <p className="text-xs font-bold text-rose-700">按压质量指标：</p>
            <ul className="list-disc list-inside text-[11px] text-rose-600 mt-1">
              <li>频率：100-120 次/分</li>
              <li>深度：至少胸廓前后径的 1/3</li>
              <li>确保完全回弹，减少按压中断</li>
            </ul>
          </div>
          <p className="text-[10px] text-slate-500">
            <strong>骨髓通路 (IO)：</strong> 若 IV 建立困难（&gt;60-90秒），首选建立 IO。
          </p>
        </div>
      )
    },
    {
      id: 'post_arrest',
      title: '复苏后护理 (PCAC)',
      subtitle: 'Post-Cardiac Arrest Care',
      category: '结局改善',
      icon: 'Stethoscope',
      content: (
        <div className="grid grid-cols-1 gap-3">
          <div className="p-3 bg-blue-50 rounded-xl border border-blue-100">
            <h5 className="text-[11px] font-bold text-blue-900">目标体温管理 (TTM)</h5>
            <p className="text-[10px] text-blue-700">维持核心体温 32-34°C 或 36-37.5°C。严防复苏后高热。</p>
          </div>
          <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100">
            <h5 className="text-[11px] font-bold text-emerald-900">血氧与血压</h5>
            <p className="text-[10px] text-emerald-700">SpO2 94-99%。维持同年龄组第 5 百分位数以上的收缩压。</p>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="max-w-md mx-auto min-h-screen flex flex-col bg-[#F8FAFC] pb-24 font-sans antialiased">
      {activeTab !== 'theory' && (
        <header className="px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-lg font-black tracking-tight text-slate-700">
              儿科复苏特殊情况-<span className="text-blue-600">LZRYEK</span>
            </h1>
            <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2.5 py-1 rounded-full border border-blue-200">
              2025 PALS
            </span>
          </div>
        </header>
      )}

      <div className="flex-1 overflow-y-auto no-scrollbar">
        {activeTab !== 'theory' ? (
          <>
            <div className="px-4">
              <div className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100 grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">体重 (KG)</span>
                  <input 
                    type="number" value={weight || ''}
                    onChange={(e) => setWeight(parseFloat(e.target.value) || 0)}
                    className="text-3xl font-black text-slate-700 bg-slate-50/80 rounded-2xl px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 border border-slate-100"
                  />
                </div>
                <div className="space-y-2 border-l border-slate-50 pl-6">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">年龄 (岁)</span>
                  <input 
                    type="number" value={age || ''}
                    onChange={(e) => setAge(parseFloat(e.target.value) || 0)}
                    className="text-3xl font-black text-slate-700 bg-slate-50/80 rounded-2xl px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 border border-slate-100"
                  />
                </div>
              </div>
            </div>

            <div className="px-4 mt-4">
              <div className="overflow-x-auto no-scrollbar pb-2">
                <div className="grid grid-rows-2 grid-flow-col gap-3" style={{ width: 'max-content' }}>
                  {Object.values(SpecialCircumstance).map((cond) => (
                    <button
                      key={cond}
                      onClick={() => setActiveCondition(cond)}
                      className={`flex flex-col items-center justify-center p-2.5 w-24 rounded-3xl transition-all duration-300 border ${
                        activeCondition === cond 
                          ? 'bg-blue-600 text-white border-blue-600 shadow-lg' 
                          : 'bg-white text-slate-500 border-slate-100'
                      }`}
                    >
                      <div className={`mb-1.5 p-1.5 rounded-xl ${activeCondition === cond ? 'bg-white/20' : 'bg-slate-50'}`}>
                         {React.cloneElement(getConditionIcon(cond) as any, { 
                           className: `w-4 h-4 ${activeCondition === cond ? 'text-white' : ''}` 
                         })}
                      </div>
                      <span className="text-[9px] font-bold text-center leading-tight">{cond}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-4 mt-2">
              <div className="bg-gradient-to-br from-indigo-700 to-blue-900 rounded-[36px] p-6 text-white shadow-2xl relative overflow-hidden">
                <div className="flex justify-between items-start z-10 relative">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-blue-200 mb-1">复苏计时</p>
                    <h2 className="text-5xl font-black font-mono tracking-tighter tabular-nums text-white">{formatTime(timer)}</h2>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-blue-200 mb-1">2分钟循环</p>
                    <span className="text-xl font-bold font-mono text-emerald-400 tabular-nums">{formatTime(cycleTimer)}</span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 mt-6 z-10 relative">
                  <div className="bg-white/10 rounded-2xl p-3 border border-white/10 text-center">
                    <p className="text-[9px] font-bold text-blue-100 uppercase mb-1">CPR 比例</p>
                    <p className="text-sm font-black text-rose-300">{stats.compressionRatio}</p>
                  </div>
                  <div className="bg-white/10 rounded-2xl p-3 border border-white/10 text-center">
                    <p className="text-[9px] font-bold text-blue-100 uppercase mb-1">通气频率</p>
                    <p className="text-sm font-black text-sky-200">{stats.ventilationRate}</p>
                  </div>
                  <div className="bg-white/10 rounded-2xl p-3 border border-white/10 text-center">
                    <p className="text-[9px] font-bold text-blue-100 uppercase mb-1">除颤能量</p>
                    <p className="text-sm font-black text-amber-200">{stats.defibEnergy}</p>
                  </div>
                </div>
                <div className="flex space-x-3 mt-6 z-10 relative">
                  <button onClick={() => setIsRunning(!isRunning)} className={`flex-1 flex items-center justify-center space-x-2 h-14 rounded-2xl transition-all font-bold text-base ${isRunning ? 'bg-rose-500' : 'bg-emerald-500'} shadow-lg active:scale-95`}>
                    {isRunning ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
                    <span>{isRunning ? '暂停' : '启动'}</span>
                  </button>
                  <button onClick={() => {setTimer(0); setCycleTimer(0); setIsRunning(false)}} className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center border border-white/10">
                    <RotateCcw className="w-5 h-5 text-white" />
                  </button>
                </div>
              </div>
            </div>

            <div className="px-4 mt-6">
              <div className="bg-slate-100 rounded-[28px] p-1.5 flex border border-slate-200/50">
                <TabButton active={activeTab === 'drug'} onClick={() => setActiveTab('drug')} icon={<Syringe size={16} />} label="剂量参考" />
                <TabButton active={activeTab === 'tips'} onClick={() => setActiveTab('tips')} icon={<ClipboardList size={16} />} label="衔接策略" />
              </div>
            </div>

            <main className="px-4 mt-4 pb-24">
              {activeTab === 'drug' && (
                <div className="space-y-4">
                  {SPECIAL_DRUGS[activeCondition].map((drug, idx) => (
                    <DrugCard key={idx} drug={drug} weight={weight} />
                  ))}
                </div>
              )}
              {activeTab === 'tips' && (
                <div className="space-y-4">
                  {GUIDELINE_TIPS[activeCondition].map((tip, idx) => (
                    <div key={idx} className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 flex space-x-4">
                      <div className={`flex-shrink-0 w-10 h-10 rounded-2xl flex items-center justify-center ${tip.level === 'critical' ? 'bg-rose-50 text-rose-500' : tip.level === 'important' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-500'}`}>
                        <AlertCircle size={20} />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-black text-slate-800 text-sm mb-1">{tip.title}</h4>
                        <p className="text-slate-600 text-xs leading-relaxed">{tip.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </main>
          </>
        ) : (
          <TheoryView sections={theoryPoints} expandedId={expandedTheoryId} onExpand={setExpandedTheoryId} />
        )}
      </div>

      <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-100 px-6 py-3 flex justify-between items-center max-w-md mx-auto z-50">
        <NavItem active={activeTab === 'drug'} onClick={() => setActiveTab('drug')} icon={<Zap size={20} />} label="决策" />
        <NavItem active={activeTab === 'tips'} onClick={() => setActiveTab('tips')} icon={<Activity size={20} />} label="衔接" />
        <div className="relative -top-6">
           <button onClick={() => {setActiveTab('drug'); setActiveCondition(SpecialCircumstance.ELECTRIC_SHOCK)}} className="w-14 h-14 bg-amber-500 text-white rounded-[22px] shadow-xl border-4 border-white flex items-center justify-center">
             <Zap size={24} />
           </button>
        </div>
        <NavItem active={activeTab === 'theory'} onClick={() => setActiveTab('theory')} icon={<BookOpen size={20} />} label="要点" />
        <div className="w-8"></div>
      </nav>
    </div>
  );
};

function TheoryView({ sections, expandedId, onExpand }: { sections: TheorySection[]; expandedId: string | null; onExpand: (id: string | null) => void }) {
  return (
    <div className="p-6 pb-32">
      <h2 className="text-2xl font-black text-slate-800 tracking-tight mb-8">PALS 要点库 2025</h2>
      <div className="space-y-4">
        {sections.map((section) => {
          const isExpanded = expandedId === section.id;
          const getIcon = () => {
            switch(section.icon) {
              case 'Heart': return <Heart size={24} />;
              case 'ShieldCheck': return <ShieldCheck size={24} />;
              case 'Wind': return <Wind size={24} />;
              case 'Syringe': return <Syringe size={24} />;
              case 'Stethoscope': return <Stethoscope size={24} />;
              case 'Users': return <Users size={24} />;
              default: return <Activity size={24} />;
            }
          };
          return (
            <div key={section.id} className={`bg-white rounded-[32px] overflow-hidden border transition-all ${isExpanded ? 'border-blue-100 shadow-xl' : 'border-slate-100'}`}>
              <button onClick={() => onExpand(isExpanded ? null : section.id)} className="w-full flex items-center p-5 text-left">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mr-4 ${isExpanded ? 'bg-blue-600 text-white' : 'bg-slate-50 text-slate-400'}`}>
                  {getIcon()}
                </div>
                <div className="flex-1">
                  <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">{section.category}</span>
                  <h4 className="text-sm font-black text-slate-700 leading-tight">{section.title}</h4>
                </div>
                <ChevronDown size={20} className={`text-slate-300 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
              </button>
              {isExpanded && <div className="px-5 pb-6 pt-0 animate-in fade-in slide-in-from-top-2">{section.content}</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

const TabButton: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string }> = ({ active, onClick, icon, label }) => (
  <button onClick={onClick} className={`flex-1 flex items-center justify-center space-x-1.5 py-3 rounded-[22px] transition-all ${active ? 'bg-white text-blue-600 shadow-sm font-bold' : 'text-slate-400 font-medium'}`}>
    {icon}
    <span className="text-[10px] uppercase tracking-wider">{label}</span>
  </button>
);

const DrugCard: React.FC<{ drug: DrugInfo; weight: number }> = ({ drug, weight }) => {
  const calculateDose = () => {
    try {
      const perKgMatch = drug.dosePerKg.match(/([\d.-]+)\s*(\w+\/kg)/);
      if (perKgMatch) {
        const perKg = parseFloat(perKgMatch[1].split('-')[0]);
        const unit = perKgMatch[2].split('/')[0];
        let total = perKg * weight;
        if (drug.maxDose) {
          const maxVal = parseFloat(drug.maxDose);
          if (total > maxVal) total = maxVal;
        }
        return `${total % 1 === 0 ? total : total.toFixed(2)} ${unit}`;
      }
      return drug.dosePerKg;
    } catch (e) {
      return drug.dosePerKg;
    }
  };
  return (
    <div className="bg-white rounded-[28px] p-5 shadow-sm border border-slate-100 flex justify-between items-center group">
      <div className="flex-1 mr-4">
        <h4 className="font-black text-slate-800 text-[14px]">{drug.name}</h4>
        <p className="text-[9px] font-bold text-slate-400 uppercase mb-1">{drug.nameEn}</p>
        <div className="flex items-center space-x-2">
          <span className="text-[9px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded-lg font-bold">{drug.dosePerKg}</span>
        </div>
        {drug.notes && <p className="text-[10px] text-slate-500 mt-2 leading-tight italic">{drug.notes}</p>}
      </div>
      <div className="bg-blue-600 rounded-2xl px-3 py-2 min-w-[70px] text-center shadow-lg">
        <span className="text-sm font-black text-white">{calculateDose()}</span>
      </div>
    </div>
  );
};

const NavItem: React.FC<{ icon: React.ReactNode; label: string; active?: boolean; onClick: () => void }> = ({ icon, label, active, onClick }) => (
  <div onClick={onClick} className={`flex flex-col items-center space-y-1 cursor-pointer ${active ? 'text-blue-600' : 'text-slate-400'}`}>
    {icon}
    <span className="text-[9px] font-bold uppercase tracking-tight">{label}</span>
  </div>
);

export default App;