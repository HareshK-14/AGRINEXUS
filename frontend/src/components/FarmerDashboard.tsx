import React from 'react';
import {
  TrendingUp,
  Leaf,
  MapPin,
  CheckCircle2,
  Calendar,
  ArrowRight,
  FileText,
  User,
  Truck,
  Sprout,
  Shield,
  AlertTriangle,
  Sparkles
} from './Icons';

interface FarmerDashboardProps {
  language: 'en' | 'ta';
  currentUser: {
    name: string;
    roleTitle: string;
    location: string;
  };
  onNavigateTab: (tabId: string) => void;
}

export const FarmerDashboard: React.FC<FarmerDashboardProps> = ({
  language,
  currentUser,
  onNavigateTab
}) => {
  const farmerName = currentUser.name || 'Rajesh Kumar';
  const district = 'Thanjavur';
  const village = 'Papanasam, Cauvery Delta';
  const totalFarmArea = 5.0; // Acres
  const currentCrop = 'Paddy (CR 1009 Sub-1 - Samba)';
  const currentSeason = 'Samba / Kharif 2026';
  const harvestReadiness = 'Active Tillering (Day 48 of 140)';
  const availableProduceForSale = 52.5; // Quintals

  // Soil health snapshot
  const soilSummary = {
    soilType: 'Heavy Alluvial Delta Loam',
    soilTypeTa: 'வண்டல் மண் (காவிரி டெல்டா)',
    ph: 7.2,
    organicCarbon: '0.68% (Medium)',
    npk: { n: 242, p: 18.5, k: 285 },
    shcNumber: 'TN-THJ-2024-88419',
    testingDate: '15 Oct 2024',
    status: 'Certified Active'
  };

  // Upcoming Farming Activities
  const upcomingActivities = [
    {
      id: 'act-1',
      date: 'In 3 Days (26 Nov)',
      title: 'Top-Dress Neem Coated Urea (2nd Split)',
      titleTa: 'வேப்பங்குழை யூரியா 2-ஆம் தவணை இடுதல்',
      priority: 'High',
      plot: 'Plot 1 - North Delta Field',
      details: 'Apply 35 kg/acre urea alongside 10 kg MOP to boost tillering panicle numbers.'
    },
    {
      id: 'act-2',
      date: 'In 7 Days (30 Nov)',
      title: 'Foliar Spray of Zinc Sulphate (0.5%)',
      titleTa: 'ஜிங்க் சல்பேட் (0.5%) இலைவழித் தெளிப்பு',
      priority: 'Medium',
      plot: 'Plot 2 - Riverbank Field',
      details: 'Correct mild zinc deficiency observed in laboratory report #TN-THJ-2024-88419.'
    },
    {
      id: 'act-3',
      date: 'In 12 Days (05 Dec)',
      title: 'Alternate Wetting & Drying (AWD) Water Receding',
      titleTa: 'காய்ச்சலும் பாய்ச்சலும் நீர் மேலாண்மை',
      priority: 'Routine',
      plot: 'Plot 1 - North Delta Field',
      details: 'Allow field water to recede 15 cm below soil surface in perforated field tube.'
    }
  ];

  // Harvest & Storage Alerts (Sampurna Aligned)
  const storageAlerts = [
    {
      id: 'sa-1',
      badge: 'Sampurna ZECC Active',
      title: 'Tomato Batch #084 in Zero-Energy Cool Chamber',
      alert: 'Internal temperature maintaining at 18.5°C (>88% RH). Expected shelf freshness: 4 remaining days before dispatch.'
    },
    {
      id: 'sa-2',
      badge: 'Buyer Offer Received',
      title: 'Kavitha Agro Traders submitted offer for Banana Lot',
      alert: 'Proposed purchase of 15 quintals Grade A Grand Naine @ ₹2,100/q. Review offer in Mandi & Buyer Access.'
    }
  ];

  // Government Scheme Notifications
  const schemeNotifications = [
    {
      id: 'sn-1',
      scheme: 'PM-KISAN (Central)',
      notice: '19th Direct Benefit Transfer installment cycle active. Verified for Aadhaar-seeded account.'
    },
    {
      id: 'sn-2',
      scheme: 'TN Mannuyir Kaathu Mannuyir Kaappom',
      notice: 'Green manure Daincha seeds subsidy (50% assistance) available at Papanasam Block Agri Extension Office.'
    }
  ];

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* 1. Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 shadow-xs relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Cauvery Delta Agriculture Belt</span>
              </span>
              <span className="text-slate-400">•</span>
              <span className="text-xs text-slate-500 font-medium">{currentSeason}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {language === 'ta' ? `வணக்கம், ${farmerName}!` : `Welcome, ${farmerName}!`}
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
              {language === 'ta'
                ? 'உங்கள் பண்ணை நிலை, மண் ஆய்வு, அறுவடை இழப்புக் கண்காணிப்பு மற்றும் சான்றளிக்கப்பட்ட மண்டி சந்தை விலைகள்.'
                : 'Your integrated agricultural decision workspace: monitor soil fertility, track post-harvest batches, manage food loss, and access buyers.'}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-slate-700">
              <span className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 font-semibold flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-blue-600" />
                <span>{village}, {district}</span>
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 font-semibold flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-purple-600" />
                <span>{currentCrop}</span>
              </span>
            </div>
          </div>

          <div className="flex sm:flex-col items-start gap-2">
            <button
              type="button"
              onClick={() => onNavigateTab('profile')}
              className="px-4 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-xs border border-slate-200 transition cursor-pointer flex items-center gap-2"
            >
              <User className="w-4 h-4 text-slate-600" />
              <span>{language === 'ta' ? 'பண்ணை விவரம்' : 'My Farm Profile'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. FOUR CORE SUMMARY CARDS (As Requested in Section 2) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: My Farm Area */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-1.5">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            1. My Farm Area
          </span>
          <p className="text-2xl font-black text-slate-900">
            {totalFarmArea} <span className="text-xs font-bold text-slate-500">Acres</span>
          </p>
          <p className="text-xs text-slate-500">Across 3 registered delta parcels</p>
          <div className="pt-1 text-[11px] text-teal-700 font-semibold flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-teal-600" />
            <span>Patta & Chitta Verified</span>
          </div>
        </div>

        {/* Card 2: Current Crop & Season */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-1.5">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            2. Current Crop & Season
          </span>
          <p className="text-lg font-black text-slate-900 line-clamp-1">
            Samba Paddy
          </p>
          <p className="text-xs text-slate-500">{currentSeason}</p>
          <div className="pt-1 text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
            <Sprout className="w-3 h-3 text-emerald-600" />
            <span>CR-1009 Sub-1 (Ponni)</span>
          </div>
        </div>

        {/* Card 3: Harvest Readiness */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-1.5">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            3. Harvest Readiness
          </span>
          <p className="text-lg font-black text-slate-900 line-clamp-1">
            {harvestReadiness}
          </p>
          <p className="text-xs text-slate-500">~90 days to maturity</p>
          <div className="pt-1 text-[11px] text-blue-700 font-semibold flex items-center gap-1">
            <Calendar className="w-3 h-3 text-blue-600" />
            <span>Est. Harvest: Mid-Feb 2027</span>
          </div>
        </div>

        {/* Card 4: Available Produce for Sale */}
        <div className="bg-white border border-blue-200 rounded-2xl p-5 shadow-xs space-y-1.5 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-blue-700 uppercase tracking-wider">
              4. Available for Sale
            </span>
            <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-blue-100 text-blue-800">
              Active Surplus
            </span>
          </div>
          <p className="text-2xl font-black text-blue-700">
            {availableProduceForSale} <span className="text-xs font-bold text-slate-500">quintals</span>
          </p>
          <p className="text-xs text-slate-500">Tomato, Banana & Paddy stock</p>
          <div className="pt-1 text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
            <Truck className="w-3 h-3 text-emerald-600" />
            <span>Ready for Buyer Allocation</span>
          </div>
        </div>
      </div>

      {/* 3. THREE PRIMARY ACTIONS (As Requested in Section 2) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        {/* Action 1: Analyse Soil & Find Suitable Crops */}
        <div
          onClick={() => onNavigateTab('soil_planning')}
          className="bg-white border-2 border-teal-200 hover:border-teal-400 rounded-2xl p-5 shadow-xs hover:shadow-md transition duration-200 cursor-pointer flex flex-col justify-between group space-y-4"
        >
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center">
              <Leaf className="w-5 h-5 text-teal-600" />
            </div>
            <h2 className="text-base font-extrabold text-slate-900 group-hover:text-teal-700 transition">
              {language === 'ta' ? 'மண் ஆய்வு & பயிர் தேர்வு' : 'Analyse Soil & Find Suitable Crops'}
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Upload Soil Health Card, review 12 laboratory parameters, and receive verified crop suitability advisories.
            </p>
          </div>
          <button
            type="button"
            className="w-full py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs transition cursor-pointer flex items-center justify-center gap-1.5 shadow-2xs"
          >
            <span>{language === 'ta' ? 'மண் ஆய்வு செய்க' : 'Analyse Soil Now'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Action 2: Register Harvest Batch */}
        <div
          onClick={() => onNavigateTab('harvest_management')}
          className="bg-white border-2 border-emerald-200 hover:border-emerald-400 rounded-2xl p-5 shadow-xs hover:shadow-md transition duration-200 cursor-pointer flex flex-col justify-between group space-y-4"
        >
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <Sprout className="w-5 h-5 text-emerald-600" />
            </div>
            <h2 className="text-base font-extrabold text-slate-900 group-hover:text-emerald-700 transition">
              {language === 'ta' ? 'அறுவடை தொகுதி பதிவு' : 'Register Harvest Batch'}
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Record harvest yield, track 4-stage food loss (Sampurna aligned), grade produce, and update saleable surplus.
            </p>
          </div>
          <button
            type="button"
            className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition cursor-pointer flex items-center justify-center gap-1.5 shadow-2xs"
          >
            <span>{language === 'ta' ? 'தொகுதி பதிவு' : 'Register Batch'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Action 3: Check Mandi Prices & Buyer Access */}
        <div
          onClick={() => onNavigateTab('mandi_buyer')}
          className="bg-white border-2 border-blue-200 hover:border-blue-400 rounded-2xl p-5 shadow-xs hover:shadow-md transition duration-200 cursor-pointer flex flex-col justify-between group space-y-4"
        >
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
            <h2 className="text-base font-extrabold text-slate-900 group-hover:text-blue-700 transition">
              {language === 'ta' ? 'மண்டி விலைகள் & கொள்முதல்' : 'Check Mandi Prices & Buyer Access'}
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Compare certified modal rates across APMC mandis, calculate net realization, and connect with direct buyers.
            </p>
          </div>
          <button
            type="button"
            className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition cursor-pointer flex items-center justify-center gap-1.5 shadow-2xs"
          >
            <span>{language === 'ta' ? 'சந்தை நிலவரம்' : 'Check Mandi Prices'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 4. OPERATIONAL DASHBOARD STATUS PANELS (Section 2 Requirements) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Panel A: Latest Soil Analysis Status */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <FileText className="w-4 h-4 text-teal-600" />
                <span>{language === 'ta' ? 'சமீபத்திய மண் ஆய்வு நிலை' : 'Latest Soil Analysis Status'}</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">Report #{soilSummary.shcNumber} • {soilSummary.testingDate}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('soil_planning')}
              className="text-xs font-bold text-teal-600 hover:underline cursor-pointer"
            >
              Full 12 Parameters →
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <span className="text-[11px] text-slate-400">Soil pH</span>
              <p className="text-base font-extrabold text-slate-900 mt-0.5">7.2</p>
              <span className="text-[10px] text-teal-700 font-semibold">Neutral Optimal</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <span className="text-[11px] text-slate-400">Nitrogen (N)</span>
              <p className="text-base font-extrabold text-slate-900 mt-0.5">{soilSummary.npk.n} <span className="text-[10px] font-normal text-slate-400">kg/ha</span></p>
              <span className="text-[10px] text-amber-700 font-semibold">Low (Split urea)</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <span className="text-[11px] text-slate-400">Phosphorus (P)</span>
              <p className="text-base font-extrabold text-slate-900 mt-0.5">{soilSummary.npk.p} <span className="text-[10px] font-normal text-slate-400">kg/ha</span></p>
              <span className="text-[10px] text-emerald-700 font-semibold">Adequate</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <span className="text-[11px] text-slate-400">Potassium (K)</span>
              <p className="text-base font-extrabold text-slate-900 mt-0.5">{soilSummary.npk.k} <span className="text-[10px] font-normal text-slate-400">kg/ha</span></p>
              <span className="text-[10px] text-teal-700 font-semibold">High Delta Reserve</span>
            </div>
          </div>
        </div>

        {/* Panel B: Upcoming Farming Activities */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-purple-600" />
                <span>{language === 'ta' ? 'வரவிருக்கும் பண்ணை பணிகள்' : 'Upcoming Farming Activities'}</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">Crop growth calendar & field interventions</p>
            </div>
            <span className="text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200">
              3 Scheduled
            </span>
          </div>

          <div className="space-y-2.5">
            {upcomingActivities.map((act) => (
              <div
                key={act.id}
                className="p-3 bg-slate-50/70 rounded-xl border border-slate-100 flex items-start justify-between gap-3 text-xs"
              >
                <div className="space-y-0.5">
                  <span className="font-bold text-slate-900">
                    {language === 'ta' ? act.titleTa : act.title}
                  </span>
                  <p className="text-[11px] text-slate-500">{act.details}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 text-[10px] font-extrabold">
                    {act.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Panel C: Harvest and Storage Alerts (Sampurna Focus) */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                <span>{language === 'ta' ? 'அறுவடை & சேமிப்பு எச்சரிக்கைகள்' : 'Harvest & Storage Alerts'}</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">Food loss mitigation & buyer matching alerts</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('harvest_management')}
              className="text-xs font-bold text-emerald-600 hover:underline cursor-pointer"
            >
              Manage Batches →
            </button>
          </div>

          <div className="space-y-2.5">
            {storageAlerts.map((sa) => (
              <div key={sa.id} className="p-3 bg-amber-50/50 rounded-xl border border-amber-200 text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900">{sa.title}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-200/60 text-amber-900">
                    {sa.badge}
                  </span>
                </div>
                <p className="text-slate-600 text-[11px] leading-relaxed">{sa.alert}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Panel D: Relevant Government Scheme Notifications */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Shield className="w-4 h-4 text-blue-600" />
                <span>{language === 'ta' ? 'அரசு திட்ட அறிவிப்புகள்' : 'Government Scheme Notifications'}</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">Active subsidies and crop insurance deadlines</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('gov_schemes')}
              className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
            >
              All Schemes →
            </button>
          </div>

          <div className="space-y-2.5">
            {schemeNotifications.map((sn) => (
              <div key={sn.id} className="p-3 bg-blue-50/50 rounded-xl border border-blue-200 text-xs space-y-1">
                <span className="font-bold text-blue-950">{sn.scheme}</span>
                <p className="text-slate-600 text-[11px] leading-relaxed">{sn.notice}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Panel E: Demand-Based Harvest Planning Recommendation (Feature 1) */}
        <div className="bg-white border border-blue-200 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span>{language === 'ta' ? 'தேவை அடிப்படையிலான அறுவடை திட்டம்' : 'Demand-Based Harvest Planning'}</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">Rule-based indicative recommendation. Not a verified market forecast.</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('harvest_management')}
              className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
            >
              View All Batches →
            </button>
          </div>

          {/* Buyer Demand vs Supply Overview */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3 bg-blue-50 rounded-xl border border-blue-200 space-y-0.5">
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">Active Buyer Demand</span>
              <p className="text-xl font-black text-blue-900">67 q</p>
              <p className="text-[10px] text-slate-500">Across 3 confirmed buyer offers (Tomato + Banana)</p>
            </div>
            <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 space-y-0.5">
              <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">Your Available Surplus</span>
              <p className="text-xl font-black text-emerald-800">{availableProduceForSale} q</p>
              <p className="text-[10px] text-slate-500">Stored + ready to sell (all crops)</p>
            </div>
            <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 space-y-0.5">
              <span className="text-[10px] font-bold text-amber-700 uppercase tracking-wider">Surplus Warning</span>
              <p className="text-xl font-black text-amber-800">+{(availableProduceForSale - 67).toFixed(1)} q</p>
              <p className="text-[10px] text-slate-500">Excess supply vs current buyer demand</p>
            </div>
          </div>

          {/* Historical Mandi Price Trend */}
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
            <h4 className="text-xs font-bold text-slate-700">Historical Mandi Modal Price – Tomato, Thanjavur APMC (Last 4 Weeks)</h4>
            <div className="grid grid-cols-4 gap-2 text-xs text-center">
              {([
                { week: 'Wk 44', price: 1480, arrivals: '12.4 MT' },
                { week: 'Wk 45', price: 1680, arrivals: '9.8 MT' },
                { week: 'Wk 46', price: 1920, arrivals: '7.2 MT' },
                { week: 'Wk 47', price: 1750, arrivals: '8.9 MT' },
              ] as { week: string; price: number; arrivals: string }[]).map((w) => (
                <div key={w.week} className="p-2 bg-white rounded-lg border border-slate-200 space-y-0.5">
                  <span className="text-[10px] font-bold text-slate-500">{w.week}</span>
                  <p className="font-black text-slate-900">₹{w.price}</p>
                  <p className="text-[10px] text-slate-400">{w.arrivals} arrival</p>
                </div>
              ))}
            </div>
            <p className="text-[10px] text-slate-400 italic">
              Source: Agmarknet (illustrative historical data). Verify at agmarknet.gov.in before making harvest decisions.
            </p>
          </div>

          {/* Harvest Recommendations Per Crop */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-700">Suggested Harvest Action (Rule-Based)</h4>
            {([
              {
                crop: 'Tomato (Shivam F1)', plot: 'Plot 2', action: 'Harvest Now – Buyer Committed',
                reason: '12 quintals confirmed by buyers. Price trending at ₹1,750/q at Thanjavur APMC. Dispatch within 3 days to avoid ZECC storage loss.',
                color: 'emerald',
              },
              {
                crop: 'Banana G9', plot: 'Plot 3', action: 'Store & Sell Gradually',
                reason: 'Surplus of approx. 20q above buyer demand. Stagger 3 picks: sell 20q now, 20q in 7 days, 20q in 14 days to avoid price glut.',
                color: 'blue',
              },
              {
                crop: 'Paddy (CR 1009 Sub-1)', plot: 'Plot 1', action: 'Wait 7-10 Days – Monitor Market',
                reason: 'No active buyer offer. Hermetic storage is safe for 60+ days. Wait for Thanjavur PACS procurement window to open.',
                color: 'amber',
              },
            ] as { crop: string; plot: string; action: string; reason: string; color: string }[]).map((r) => (
              <div key={r.crop} className="p-3 rounded-xl border text-xs space-y-1" style={{ borderColor: r.color === 'emerald' ? '#bbf7d0' : r.color === 'blue' ? '#bfdbfe' : '#fde68a', backgroundColor: r.color === 'emerald' ? '#f0fdf4' : r.color === 'blue' ? '#eff6ff' : '#fffbeb' }}>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-900">{r.crop} – {r.plot}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0" style={{ backgroundColor: r.color === 'emerald' ? '#dcfce7' : r.color === 'blue' ? '#dbeafe' : '#fef9c3', color: r.color === 'emerald' ? '#14532d' : r.color === 'blue' ? '#1e3a8a' : '#713f12' }}>
                    {r.action}
                  </span>
                </div>
                <p className="text-slate-600 leading-relaxed">{r.reason}</p>
              </div>
            ))}
          </div>

          <p className="text-[10px] text-slate-400 italic">
            Rule-based indicative recommendation only. Based on batch records, confirmed buyer offers, and historical mandi data.
            No live market feed. Always verify prices at Agmarknet or your local APMC before harvesting.
          </p>
        </div>

      </div>
    </div>
  );
};

export default FarmerDashboard;
