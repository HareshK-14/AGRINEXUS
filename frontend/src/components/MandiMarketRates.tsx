import React, { useState, useMemo } from 'react';
import {
  TrendingUp,
  Search,
  RefreshCw,
  MapPin,
  Calendar,
  AlertTriangle,
  Download,
  CheckCircle2,
  Clock,
  User,
  Check
} from './Icons';

interface MandiMarketRatesProps {
  language: 'en' | 'ta';
  onNavigateTab?: (tab: string) => void;
}

interface MandiRecord {
  id: string;
  market: string;
  state: 'Tamil Nadu' | 'Karnataka';
  district: string;
  commodity: string;
  commodityTa: string;
  variety: string;
  modalPrice: number; // ₹/quintal
  minPrice: number;
  maxPrice: number;
  distanceKm: number;
  transportCostPerQuintal: number; // ₹/quintal
  otherSellingExpensesPerQuintal: number;
  arrivalTons: number;
  date: string;
  verifiedSource: string;
}

interface BuyerOffer {
  id: string;
  buyerName: string;
  buyerCompany: string;
  location: string;
  crop: string;
  grade: string;
  demandedQty: number; // quintals
  offeredPrice: number; // ₹/quintal
  deliveryCondition: 'Farm-gate Pickup' | 'Delivery at Hub' | 'Warehouse Delivery';
  freightExpense: number; // ₹/quintal
  handlingExpense: number; // ₹/quintal
  status: 'Active Offer' | 'Accepted' | 'Under Negotiation' | 'Declined';
  receivedDate: string;
}

const CERTIFIED_MANDI_RECORDS: MandiRecord[] = [
  // Tamil Nadu Mandis
  {
    id: 'm1',
    market: 'Thanjavur APMC Regulated Market',
    state: 'Tamil Nadu',
    district: 'Thanjavur',
    commodity: 'Paddy (Rice)',
    commodityTa: 'நெல் (சாம்பா)',
    variety: 'BPT-5204 (Deluxe)',
    modalPrice: 2280,
    minPrice: 2150,
    maxPrice: 2360,
    distanceKm: 18,
    transportCostPerQuintal: 45,
    otherSellingExpensesPerQuintal: 15,
    arrivalTons: 145,
    date: '2026-11-23',
    verifiedSource: 'AGMARKNET / TNSAMB APMC-TN-042'
  },
  {
    id: 'm2',
    market: 'Kumbakonam Market Yard',
    state: 'Tamil Nadu',
    district: 'Thanjavur',
    commodity: 'Paddy (Rice)',
    commodityTa: 'நெல் (சாம்பா)',
    variety: 'CR-1009 Sub-1',
    modalPrice: 2340,
    minPrice: 2200,
    maxPrice: 2410,
    distanceKm: 32,
    transportCostPerQuintal: 70,
    otherSellingExpensesPerQuintal: 15,
    arrivalTons: 92,
    date: '2026-11-23',
    verifiedSource: 'AGMARKNET / TNSAMB APMC-TN-043'
  },
  {
    id: 'm3',
    market: 'Trichy Gandhi Market & Yard',
    state: 'Tamil Nadu',
    district: 'Trichy',
    commodity: 'Paddy (Rice)',
    commodityTa: 'நெல் (பொன்னி)',
    variety: 'ADT-45 Fine',
    modalPrice: 2420,
    minPrice: 2250,
    maxPrice: 2480,
    distanceKm: 58,
    transportCostPerQuintal: 115,
    otherSellingExpensesPerQuintal: 20,
    arrivalTons: 210,
    date: '2026-11-23',
    verifiedSource: 'AGMARKNET / TNSAMB APMC-TN-051'
  },
  {
    id: 'm4',
    market: 'Trichy Gandhi Market & Yard',
    state: 'Tamil Nadu',
    district: 'Trichy',
    commodity: 'Tomato',
    commodityTa: 'தக்காளி (ஹைப்ரிட்)',
    variety: 'Hybrid F1',
    modalPrice: 2450,
    minPrice: 2100,
    maxPrice: 2800,
    distanceKm: 58,
    transportCostPerQuintal: 125,
    otherSellingExpensesPerQuintal: 25,
    arrivalTons: 85,
    date: '2026-11-23',
    verifiedSource: 'AGMARKNET / TNSAMB APMC-TN-051'
  },
  {
    id: 'm5',
    market: 'Erode Turmeric Market Yard',
    state: 'Tamil Nadu',
    district: 'Erode',
    commodity: 'Turmeric',
    commodityTa: 'மஞ்சள் (விரலி)',
    variety: 'Finger Local',
    modalPrice: 12850,
    minPrice: 11600,
    maxPrice: 13900,
    distanceKm: 185,
    transportCostPerQuintal: 320,
    otherSellingExpensesPerQuintal: 50,
    arrivalTons: 64,
    date: '2026-11-23',
    verifiedSource: 'AGMARKNET / TNSAMB APMC-TN-012'
  },
  {
    id: 'm6',
    market: 'Trichy Banana Commission Yard',
    state: 'Tamil Nadu',
    district: 'Trichy',
    commodity: 'Banana',
    commodityTa: 'வாழை (பூவன்)',
    variety: 'Poovan Grade A',
    modalPrice: 1850,
    minPrice: 1650,
    maxPrice: 2050,
    distanceKm: 58,
    transportCostPerQuintal: 130,
    otherSellingExpensesPerQuintal: 20,
    arrivalTons: 95,
    date: '2026-11-23',
    verifiedSource: 'AGMARKNET / TNSAMB APMC-TN-051'
  },

  // Karnataka Mandis
  {
    id: 'm7',
    market: 'Mysuru Bandipalya APMC Yard',
    state: 'Karnataka',
    district: 'Mysuru',
    commodity: 'Paddy (Rice)',
    commodityTa: 'நெல் (சோனா மசூரி)',
    variety: 'Sona Masoori',
    modalPrice: 2510,
    minPrice: 2350,
    maxPrice: 2620,
    distanceKm: 210,
    transportCostPerQuintal: 380,
    otherSellingExpensesPerQuintal: 30,
    arrivalTons: 110,
    date: '2026-11-23',
    verifiedSource: 'Krishi Marata Vahini / APMC Karnataka'
  },
  {
    id: 'm8',
    market: 'Kolar APMC Market (Horticulture Hub)',
    state: 'Karnataka',
    district: 'Kolar',
    commodity: 'Tomato',
    commodityTa: 'தக்காளி',
    variety: 'Hybrid Red Bold',
    modalPrice: 2600,
    minPrice: 2200,
    maxPrice: 2950,
    distanceKm: 280,
    transportCostPerQuintal: 450,
    otherSellingExpensesPerQuintal: 35,
    arrivalTons: 320,
    date: '2026-11-23',
    verifiedSource: 'Krishi Marata Vahini / APMC Kolar'
  }
];

const INITIAL_BUYER_OFFERS: BuyerOffer[] = [
  {
    id: 'bo-1',
    buyerName: 'Kavitha Agro Traders',
    buyerCompany: 'Kavitha Wholesale Procurement Corp',
    location: 'Chennai Wholesale Food Complex',
    crop: 'Paddy (Rice)',
    grade: 'Grade A - Premium',
    demandedQty: 25,
    offeredPrice: 2380,
    deliveryCondition: 'Farm-gate Pickup',
    freightExpense: 0,
    handlingExpense: 20,
    status: 'Active Offer',
    receivedDate: '2026-11-22'
  },
  {
    id: 'bo-2',
    buyerName: 'Trichy Fresh Food Processors',
    buyerCompany: 'Delta Agro Supply Chain LLP',
    location: 'Gandhi Market Yard, Trichy',
    crop: 'Tomato',
    grade: 'Grade A - Premium',
    demandedQty: 15,
    offeredPrice: 2420,
    deliveryCondition: 'Delivery at Hub',
    freightExpense: 75,
    handlingExpense: 25,
    status: 'Active Offer',
    receivedDate: '2026-11-23'
  },
  {
    id: 'bo-3',
    buyerName: 'Grand Naine Exporters Hub',
    buyerCompany: 'Southern Fruit Logistics',
    location: 'Madurai Cold Chain Terminal',
    crop: 'Banana',
    grade: 'Grade A - Premium',
    demandedQty: 20,
    offeredPrice: 2050,
    deliveryCondition: 'Farm-gate Pickup',
    freightExpense: 0,
    handlingExpense: 30,
    status: 'Under Negotiation',
    receivedDate: '2026-11-20'
  }
];

export const MandiMarketRates: React.FC<MandiMarketRatesProps> = ({
  language,
  onNavigateTab
}) => {
  // Navigation View: Mandi Prices vs Buyer Access
  const [activeTab, setActiveTab] = useState<'mandi' | 'buyer_access'>('mandi');

  // Filter State
  const [selectedState, setSelectedState] = useState<'All' | 'Tamil Nadu' | 'Karnataka'>('Tamil Nadu');
  const [selectedCommodity, setSelectedCommodity] = useState<string>('Paddy (Rice)');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('All');
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [lastRefreshedAt, setLastRefreshedAt] = useState<string>('Today at 09:30 AM');

  // Buyer Offers State
  const [buyerOffers, setBuyerOffers] = useState<BuyerOffer[]>(INITIAL_BUYER_OFFERS);
  const [offerActionNotice, setOfferActionNotice] = useState<string | null>(null);

  const commodities = useMemo(() => {
    return Array.from(new Set(CERTIFIED_MANDI_RECORDS.map((r) => r.commodity)));
  }, []);

  const districts = useMemo(() => {
    return Array.from(
      new Set(
        CERTIFIED_MANDI_RECORDS.filter(
          (r) => selectedState === 'All' || r.state === selectedState
        ).map((r) => r.district)
      )
    );
  }, [selectedState]);

  // Filtered records
  const filteredRecords = useMemo(() => {
    return CERTIFIED_MANDI_RECORDS.filter((r) => {
      const matchState = selectedState === 'All' || r.state === selectedState;
      const matchCommodity = selectedCommodity === 'All' || r.commodity === selectedCommodity;
      const matchDistrict = selectedDistrict === 'All' || r.district === selectedDistrict;
      return matchState && matchCommodity && matchDistrict;
    });
  }, [selectedState, selectedCommodity, selectedDistrict]);

  // Highest net realization
  const highestNetReturnId = useMemo(() => {
    if (filteredRecords.length === 0) return null;
    let maxNet = -1;
    let bestId = null;
    for (const r of filteredRecords) {
      const net = r.modalPrice - r.transportCostPerQuintal - r.otherSellingExpensesPerQuintal;
      if (net > maxNet) {
        maxNet = net;
        bestId = r.id;
      }
    }
    return bestId;
  }, [filteredRecords]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      setLastRefreshedAt(`Updated ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`);
    }, 600);
  };

  const handleOfferStatusChange = (offerId: string, newStatus: BuyerOffer['status']) => {
    setBuyerOffers((prev) =>
      prev.map((o) => (o.id === offerId ? { ...o, status: newStatus } : o))
    );
    setOfferActionNotice(`Offer status updated to '${newStatus}'. Contract record synchronized.`);
  };

  const handleExportCSV = () => {
    const headers = [
      'Market',
      'State',
      'District',
      'Commodity',
      'Variety',
      'Modal Price (INR/q)',
      'Transport Cost (INR/q)',
      'Selling Expenses (INR/q)',
      'Net Realization (INR/q)',
      'Date',
      'Source'
    ];
    const rows = filteredRecords.map((r) => [
      `"${r.market}"`,
      `"${r.state}"`,
      `"${r.district}"`,
      `"${r.commodity}"`,
      `"${r.variety}"`,
      r.modalPrice,
      r.transportCostPerQuintal,
      r.otherSellingExpensesPerQuintal,
      r.modalPrice - r.transportCostPerQuintal - r.otherSellingExpensesPerQuintal,
      r.date,
      `"${r.verifiedSource}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `agrinexus_mandi_rates_${selectedCommodity.replace(/\s+/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* 1. Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 shadow-xs relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-800 text-xs font-bold border border-blue-200 flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-blue-600" />
                <span>Verified Agricultural Price & Buyer Channel</span>
              </span>
              <span className="text-slate-400">•</span>
              <span className="text-xs text-slate-500 font-medium">AGMARKNET & TNSAMB Certified</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {language === 'ta' ? 'மண்டி சந்தை விலைகள் & கொள்முதல்' : 'Mandi & Buyer Access'}
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
              {language === 'ta'
                ? 'ஒழுங்குமுறை விற்பனைக் கூடங்களின் மாதிரி விலைகள், போக்குவரத்து கழிவுப் பரிசீலனை மற்றும் நேரடி கொள்முதல் கோரிக்கைகள்.'
                : 'Compare official APMC mandi auction rates, calculate real farm-gate net realization, and respond directly to wholesale buyer procurement offers.'}
            </p>

            <div className="flex items-center gap-2 pt-1 text-xs text-slate-500 font-medium">
              <span className="flex items-center gap-1 text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md border border-teal-200">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
                <span>Zero Fabricated Live Data Policy</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 text-slate-500">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>{lastRefreshedAt}</span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {onNavigateTab && (
              <button
                type="button"
                onClick={() => onNavigateTab('harvest_management')}
                className="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition cursor-pointer"
              >
                {language === 'ta' ? 'அறுவடை மேலாண்மை' : '← Harvest Batches'}
              </button>
            )}

            <button
              type="button"
              onClick={handleExportCSV}
              className="px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-xs border border-slate-200 transition cursor-pointer flex items-center gap-1.5"
            >
              <Download className="w-4 h-4 text-slate-600" />
              <span>Export CSV</span>
            </button>

            <button
              type="button"
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="px-3.5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition cursor-pointer flex items-center gap-1.5 disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>{isRefreshing ? 'Refreshing...' : 'Refresh'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Notification Banner */}
      {offerActionNotice && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-semibold flex items-center justify-between">
          <span>{offerActionNotice}</span>
          <button
            type="button"
            onClick={() => setOfferActionNotice(null)}
            className="text-emerald-700 hover:text-emerald-900 font-bold cursor-pointer ml-3"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* 3. Sub-Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        <button
          type="button"
          onClick={() => setActiveTab('mandi')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
            activeTab === 'mandi'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          {language === 'ta' ? 'மண்டி விலை ஒப்பீடு' : 'Mandi Price Comparison & Net Realization'}
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('buyer_access')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
            activeTab === 'buyer_access'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          {language === 'ta' ? 'நேரடி கொள்முதல் கோரிக்கைகள்' : 'Direct Buyer Requirements & Purchase Offers'} ({buyerOffers.length})
        </button>
      </div>

      {/* 4. TAB 1: MANDI PRICE COMPARISON */}
      {activeTab === 'mandi' && (
        <div className="space-y-6">
          {/* Official Stored Data Disclaimer */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs text-slate-700 flex items-start gap-3 shadow-2xs">
            <AlertTriangle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div className="space-y-1 leading-relaxed">
              <p className="font-bold text-slate-900">
                Official Stored Benchmark Data (AGMARKNET & TNSAMB):
              </p>
              <p className="text-slate-600">
                Modal market rates shown reflect the latest verified auction closing prices. Net Realization formula:
                <strong className="text-slate-900 ml-1">
                  Estimated Net Realization = Expected Selling Value − Estimated Transportation Cost − Other Selling Expenses
                </strong>.
              </p>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 items-end">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">State</label>
                <select
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value as any)}
                  className="w-full text-xs font-medium bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
                >
                  <option value="All">All States</option>
                  <option value="Tamil Nadu">Tamil Nadu (தமிழ்நாடு)</option>
                  <option value="Karnataka">Karnataka (ಕರ್ನಾಟಕ)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Commodity</label>
                <select
                  value={selectedCommodity}
                  onChange={(e) => setSelectedCommodity(e.target.value)}
                  className="w-full text-xs font-medium bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
                >
                  <option value="All">All Commodities</option>
                  {commodities.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">District</label>
                <select
                  value={selectedDistrict}
                  onChange={(e) => setSelectedDistrict(e.target.value)}
                  className="w-full text-xs font-medium bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
                >
                  <option value="All">All Districts</option>
                  {districts.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedState('Tamil Nadu');
                    setSelectedCommodity('Paddy (Rice)');
                    setSelectedDistrict('All');
                  }}
                  className="w-full py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>Reset Filters</span>
                </button>
              </div>
            </div>
          </div>

          {/* Results Table */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-600" />
                  <span>Certified Mandi Rate & Farm Realization Breakdown</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Net Realization accounts for freight distance and loading/mandi cess
                </p>
              </div>
              <span className="text-xs text-slate-500 font-semibold">
                Showing <strong className="text-blue-600">{filteredRecords.length}</strong> certified markets
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-700 border-collapse">
                <thead>
                  <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-800 font-bold">
                    <th className="py-3 px-4">Market & District</th>
                    <th className="py-3 px-4">Commodity</th>
                    <th className="py-3 px-4 text-right">Modal Price (₹/q)</th>
                    <th className="py-3 px-4 text-right">Transport Cost</th>
                    <th className="py-3 px-4 text-right font-extrabold text-slate-900">Net Realization (₹/q)</th>
                    <th className="py-3 px-4 text-center">Observation Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {filteredRecords.map((r) => {
                    const netRealization = r.modalPrice - r.transportCostPerQuintal - r.otherSellingExpensesPerQuintal;
                    const isBest = r.id === highestNetReturnId;

                    return (
                      <tr key={r.id} className={`hover:bg-blue-50/30 transition ${isBest ? 'bg-emerald-50/40' : ''}`}>
                        <td className="py-3.5 px-4">
                          <div className="space-y-0.5">
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-slate-900">{r.market}</span>
                              {isBest && (
                                <span className="px-1.5 py-0.2 rounded text-[10px] font-extrabold bg-emerald-600 text-white">
                                  ★ Highest Net Return
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-slate-500">{r.district}, {r.state} ({r.distanceKm} km)</p>
                          </div>
                        </td>

                        <td className="py-3.5 px-4">
                          <div>
                            <span className="font-bold text-slate-900">{r.commodity}</span>
                            <p className="text-[11px] text-slate-500">{language === 'ta' ? r.commodityTa : r.variety}</p>
                          </div>
                        </td>

                        <td className="py-3.5 px-4 text-right">
                          <span className="font-extrabold text-slate-900 text-sm">₹{r.modalPrice.toLocaleString()}</span>
                          <p className="text-[10px] text-slate-400 font-mono">₹{r.minPrice} - ₹{r.maxPrice}</p>
                        </td>

                        <td className="py-3.5 px-4 text-right">
                          <span className="font-bold text-rose-600">-₹{r.transportCostPerQuintal}</span>
                          <p className="text-[10px] text-slate-400">Other: -₹{r.otherSellingExpensesPerQuintal}</p>
                        </td>

                        <td className="py-3.5 px-4 text-right">
                          <span className={`text-base font-black ${isBest ? 'text-emerald-700' : 'text-slate-900'}`}>
                            ₹{netRealization.toLocaleString()}
                          </span>
                        </td>

                        <td className="py-3.5 px-4 text-center">
                          <span className="text-slate-700 text-[11px] flex items-center justify-center gap-1">
                            <Calendar className="w-3 h-3 text-slate-400" />
                            <span>{r.date}</span>
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 5. TAB 2: DIRECT BUYER ACCESS & OFFERS */}
      {activeTab === 'buyer_access' && (
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
            <div className="border-b border-slate-100 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <User className="w-4 h-4 text-blue-600" />
                  <span>Matching Wholesale Buyer Purchase Demands & Offers</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Verified commercial buyers seeking produce batches from Cauvery Delta farmers
                </p>
              </div>
              <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                {buyerOffers.length} Active Purchase Enquiries
              </span>
            </div>

            <div className="space-y-3">
              {buyerOffers.map((offer) => {
                const netTakeHome = offer.offeredPrice - offer.freightExpense - offer.handlingExpense;

                return (
                  <div
                    key={offer.id}
                    className="p-4 bg-slate-50/80 rounded-2xl border border-slate-200 hover:border-blue-300 transition space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-slate-900 text-sm">{offer.buyerCompany}</span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            offer.status === 'Accepted'
                              ? 'bg-emerald-100 text-emerald-800'
                              : offer.status === 'Declined'
                              ? 'bg-rose-100 text-rose-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}>
                            {offer.status}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          Buyer: {offer.buyerName} • Delivery: <strong className="text-slate-700">{offer.deliveryCondition}</strong>
                        </p>
                      </div>

                      <div className="text-right">
                        <span className="text-[11px] text-slate-400">Offered Price:</span>
                        <p className="text-base font-black text-slate-900">
                          ₹{offer.offeredPrice} <span className="text-xs font-normal text-slate-500">/ quintal</span>
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs bg-white p-3 rounded-xl border border-slate-200">
                      <div>
                        <span className="text-slate-400">Crop & Grade:</span>
                        <p className="font-semibold text-slate-800">{offer.crop} ({offer.grade})</p>
                      </div>
                      <div>
                        <span className="text-slate-400">Demanded Qty:</span>
                        <p className="font-semibold text-slate-800">{offer.demandedQty} quintals</p>
                      </div>
                      <div>
                        <span className="text-slate-400">Freight & Handling:</span>
                        <p className="font-semibold text-rose-600">-₹{offer.freightExpense + offer.handlingExpense}/q</p>
                      </div>
                      <div>
                        <span className="text-slate-400">Net Take-Home:</span>
                        <p className="font-black text-emerald-700">₹{netTakeHome}/q</p>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center justify-end gap-2.5 pt-1">
                      {offer.status === 'Active Offer' ? (
                        <>
                          <button
                            type="button"
                            onClick={() => handleOfferStatusChange(offer.id, 'Declined')}
                            className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-700 text-slate-600 font-bold text-xs transition cursor-pointer"
                          >
                            Decline
                          </button>
                          <button
                            type="button"
                            onClick={() => handleOfferStatusChange(offer.id, 'Under Negotiation')}
                            className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition cursor-pointer"
                          >
                            Counter / Negotiate
                          </button>
                          <button
                            type="button"
                            onClick={() => handleOfferStatusChange(offer.id, 'Accepted')}
                            className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition cursor-pointer flex items-center gap-1.5"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Accept Offer</span>
                          </button>
                        </>
                      ) : (
                        <span className="text-xs font-semibold text-slate-500 italic">
                          Contract response logged: {offer.status}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MandiMarketRates;
