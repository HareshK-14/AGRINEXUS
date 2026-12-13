import React from 'react';
import {
  Camera,
  CheckCircle2,
  Calendar,
  Activity,
  Calculator,
  ShoppingBag,
  TrendingUp,
  Truck,
  ArrowRight,
  Shield,
  Clock
} from './Icons';

interface FarmDecisionWorkflowProps {
  language: 'en' | 'ta';
  farmerName?: string;
  onNavigateTab: (tabId: string) => void;
}

export const FarmDecisionWorkflow: React.FC<FarmDecisionWorkflowProps> = ({
  language,
  farmerName = 'Farmer Rajesh',
  onNavigateTab
}) => {
  const steps = [
    {
      num: 1,
      name: 'Field Photography & Terrain AI',
      tamil: 'வயல் புகைப்படம் & நிலப்பரப்பு AI',
      status: 'COMPLETED',
      tab: 'agrivision',
      icon: Camera,
      detail: 'Cauvery Delta Alluvial Clay (Thanjavur) • Residual Moisture 58% • Darkness Index 71'
    },
    {
      num: 2,
      name: 'Explainable Crop Selection',
      tamil: 'விளக்கக்கூடிய பயிர் தேர்வு',
      status: 'COMPLETED',
      tab: 'agrivision',
      icon: Calculator,
      detail: 'Paddy CR 1009 Sub-1 (95% Match) • Submergence flood survival genetics • 140 Days duration'
    },
    {
      num: 3,
      name: 'Smart Agri Store & Input Budget',
      tamil: 'சான்றளிக்கப்பட்ட உள்ளீடுகள் & பட்ஜெட்',
      status: 'COMPLETED',
      tab: 'agrivision',
      icon: ShoppingBag,
      detail: 'Foundation Seeds + Neem Urea + Bio-NPK Consortium • Total: ₹7,912 for 2.0 Acres (Within Budget)'
    },
    {
      num: 4,
      name: 'Crop Growth Tracker & Health Screening',
      tamil: 'பயிர் வளர்ச்சி & பூச்சி ஆய்வு',
      status: 'ACTIVE',
      tab: 'growth',
      icon: Activity,
      detail: 'Day 45 Active Tillering • Canopy Spread: 68.2% (+49.7% Δ) • Blast screening: 0 acute lesions'
    },
    {
      num: 5,
      name: 'Farm Action Planner (TNAU Calendar)',
      tamil: 'பண்ணை செயல் காலண்டர்',
      status: 'ACTIVE',
      tab: 'action_planner',
      icon: Calendar,
      detail: 'Next Milestone: Sheath Blight Scouting (Day 45) • Pre-harvest drainage scheduled for Day 125'
    },
    {
      num: 6,
      name: 'HarvestGuard AI & Surplus Protection',
      tamil: 'அறுவடை முன்கணிப்பு & உபரி பாதுகாப்பு',
      status: 'READY',
      tab: 'harvest',
      icon: TrendingUp,
      detail: 'Projected Yield: 125 Quintals (25 q/acre) • Cost: ₹45,000 • Breakeven Price: ₹1,540/q'
    },
    {
      num: 7,
      name: 'Direct Buyer & Mandi Matching',
      tamil: 'நேரடி கொள்முதல் & மண்டி வணிகம்',
      status: 'READY',
      tab: 'marketplace',
      icon: Truck,
      detail: 'Buyer Demand: Kavitha Agro Traders (80q @ ₹2,250/q) • Surplus: 0% risk (Pre-allocated)'
    }
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-blue-50 to-teal-50 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-teal-500 text-white flex items-center justify-center font-bold shadow-md shadow-blue-500/20">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                  {language === 'ta'
                    ? 'முழுமையான பயிர் முதல் சந்தை வரையிலான வழிகாட்டி'
                    : 'Harvest-to-Market Connected Decision Workflow'}
                </h1>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-mono font-bold">
                  7-Stage Pipeline
                </span>
              </div>
              <p className="text-xs md:text-sm text-slate-500 mt-0.5">
                {language === 'ta'
                  ? 'வயல் புகைப்படம் முதல் அறுவடை மற்றும் கொள்முதல் வரை அனைத்து நிலைகளையும் இணைக்கும் முழுமையான மேலாண்மைப் பலகை.'
                  : 'Unified decision engine connecting field photography, input budget, growth tracking, activity scheduling, yield forecast, and buyer allocations.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <span className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 text-xs font-mono font-semibold">
              Plot #2: 2.0 Acres Paddy (Samba 2026) • {farmerName}
            </span>
          </div>
        </div>
      </div>

      {/* Decision Summary Executive Dashboard */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="agri-card p-4 bg-white border border-slate-200 rounded-2xl space-y-1">
          <span className="text-xs font-bold text-slate-400 block uppercase font-mono">Active Crop & Stage</span>
          <p className="text-lg font-bold text-slate-900">Paddy CR 1009 Sub-1</p>
          <span className="text-xs text-blue-600 font-mono font-semibold flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> Day 45 Active Tillering
          </span>
        </div>

        <div className="agri-card p-4 bg-white border border-slate-200 rounded-2xl space-y-1">
          <span className="text-xs font-bold text-slate-400 block uppercase font-mono">Input Budget Invested</span>
          <p className="text-lg font-bold text-teal-600 font-mono">₹7,912 / ₹50,000</p>
          <span className="text-xs text-slate-500">Surplus Margin: ₹42,088</span>
        </div>

        <div className="agri-card p-4 bg-white border border-slate-200 rounded-2xl space-y-1">
          <span className="text-xs font-bold text-slate-400 block uppercase font-mono">Projected Yield & MSP</span>
          <p className="text-lg font-bold text-slate-900 font-mono">54 Bags (3.24 Tonnes)</p>
          <span className="text-xs text-slate-500">MSP Revenue: ₹1,12,500</span>
        </div>

        <div className="agri-card p-4 bg-white border border-slate-200 rounded-2xl space-y-1">
          <span className="text-xs font-bold text-slate-400 block uppercase font-mono">Market Commitment</span>
          <p className="text-lg font-bold text-emerald-600 font-mono">100% Pre-Allocated</p>
          <span className="text-xs text-emerald-700 font-semibold">Zero Surplus Distress Risk</span>
        </div>
      </div>

      {/* Recommended Next Action Banner */}
      <div className="bg-white border border-slate-200 border-l-4 border-l-teal-500 rounded-2xl p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-2xl bg-teal-50 text-teal-600 flex-shrink-0">
            <CheckCircle2 className="w-6 h-6 text-teal-600" />
          </div>
          <div className="space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-wider text-teal-700 font-bold">
              Immediate Agronomic Action Required (Day 45)
            </span>
            <h3 className="text-base font-bold text-slate-900">
              Conduct Sheath Blight Scouting & Water Drainage Check
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              With current relative humidity at 82% in Thanjavur, inspect lower leaf sheaths for water-soaked lesions.
              Drain field water for 48 hours to aerate the root zone before second urea top-dressing.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            type="button"
            onClick={() => onNavigateTab('growth')}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white text-xs font-bold shadow-sm flex items-center gap-2 transition cursor-pointer"
          >
            <span>Open Health Screening</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 7-Step Interactive Pipeline List */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
          {language === 'ta' ? 'அனைத்து நிலைகளும் & நேரடி அணுகல்' : 'Connected Pipeline Stages & Direct Modules'}
        </h3>

        <div className="space-y-3">
          {steps.map((st) => {
            const Icon = st.icon;
            return (
              <div
                key={st.num}
                className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 transition flex flex-col sm:flex-row sm:items-center justify-between gap-4 group shadow-xs hover:shadow-md"
              >
                <div className="flex items-start sm:items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-xs font-mono border border-blue-200 flex-shrink-0">
                    {st.num}
                  </span>
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition">
                        {st.name}
                      </h4>
                      <span
                        className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                          st.status === 'COMPLETED'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : st.status === 'ACTIVE'
                            ? 'bg-blue-50 text-blue-700 border border-blue-200'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {st.status}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">{st.tamil}</p>
                    <p className="text-xs text-slate-600 pt-0.5">{st.detail}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigateTab(st.tab)}
                  className="self-end sm:self-center flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-50 group-hover:bg-blue-600 text-slate-700 group-hover:text-white border border-slate-200 group-hover:border-blue-600 text-xs font-semibold transition cursor-pointer shadow-xs"
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>Open Module</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FarmDecisionWorkflow;
