import React, { useState } from 'react';
import {
  Truck,
  ShoppingCart,
  CheckCircle2,
  MapPin,
  FileText,
  RefreshCw,
  Search,
  Filter,
  MoreVertical,
  ChevronDown,
  Download,
  Phone,
  Eye
} from './Icons';

interface BuyerProcurementHubProps {
  language: 'en' | 'ta';
  currentUser: {
    name: string;
    roleTitle: string;
    location: string;
  };
  onNavigateTab: (tabId: string) => void;
}

export interface ProduceBatch {
  id: string;
  batchCode: string;
  farmerName: string;
  farmerLocation: string;
  farmerDistrict: string;
  cropName: string;
  cropVariety: string;
  availableQuantity: number; // Quintals
  minOrderQuantity: number; // Quintals
  askingPricePerQ: number; // ₹ per quintal
  qualityGrade: 'Grade A Export' | 'Grade A Organic' | 'Grade B Commercial';
  moisturePercent: number; // e.g., 12.8%
  harvestDate: string;
  distanceKm: number;
  deliveryOption: 'Ex-Farm Gate' | 'Mandi Delivery' | 'Cold-Chain Transit';
  apmcRegistered: boolean;
  labReportId: string;
  labTestSummary: string;
}

export interface PurchaseOffer {
  id: string;
  batchId: string;
  batchCode: string;
  cropName: string;
  farmerName: string;
  farmerDistrict: string;
  requestedQty: number; // Quintals
  offerPricePerQ: number; // ₹ per quintal
  produceSubtotal: number;
  estimatedTransportCost: number;
  apmcCessAmount: number;
  totalLandedCost: number;
  deliveryOption: string;
  status: 'Draft' | 'Submitted' | 'Accepted' | 'Confirmed' | 'In Transit' | 'Completed';
  submittedAt: string;
  notes?: string;
}

const INITIAL_BATCHES: ProduceBatch[] = [
  {
    id: 'batch-108',
    batchCode: 'TN-THJ-2026-B108',
    farmerName: 'Rajesh Kumar',
    farmerLocation: 'Papanasam, Thanjavur',
    farmerDistrict: 'Thanjavur',
    cropName: 'Paddy (Rice)',
    cropVariety: 'CR 1009 Sub-1 (Ponni Samba)',
    availableQuantity: 125,
    minOrderQuantity: 25,
    askingPricePerQ: 2250,
    qualityGrade: 'Grade A Export',
    moisturePercent: 12.4,
    harvestDate: '2026-10-24',
    distanceKm: 22,
    deliveryOption: 'Ex-Farm Gate',
    apmcRegistered: true,
    labReportId: 'TNAU-QCL-2026-0891',
    labTestSummary: 'Purity 99.2%, Moisture 12.4%, Zero synthetic pesticide residue detected (TNAU QCL verified).'
  },
  {
    id: 'batch-204',
    batchCode: 'TN-ERD-2026-B204',
    farmerName: 'M. Sengottaiyan',
    farmerLocation: 'Gobichettipalayam, Erode',
    farmerDistrict: 'Erode',
    cropName: 'Turmeric',
    cropVariety: 'Erode Local Finger (High Curcumin)',
    availableQuantity: 80,
    minOrderQuantity: 15,
    askingPricePerQ: 6500,
    qualityGrade: 'Grade A Organic',
    moisturePercent: 9.8,
    harvestDate: '2026-10-20',
    distanceKm: 145,
    deliveryOption: 'Ex-Farm Gate',
    apmcRegistered: true,
    labReportId: 'SPICE-BOARD-2026-4421',
    labTestSummary: 'Curcumin content 4.2%, Volatile oil 4.8%, NABL certified organic finger turmeric.'
  },
  {
    id: 'batch-312',
    batchCode: 'TN-TRY-2026-B312',
    farmerName: 'S. Anbarasan',
    farmerLocation: 'Lalgudi, Tiruchirappalli',
    farmerDistrict: 'Trichy',
    cropName: 'Banana',
    cropVariety: 'Poovan Grade A Cluster',
    availableQuantity: 200,
    minOrderQuantity: 40,
    askingPricePerQ: 1800,
    qualityGrade: 'Grade A Export',
    moisturePercent: 78.0,
    harvestDate: '2026-10-26',
    distanceKm: 48,
    deliveryOption: 'Cold-Chain Transit',
    apmcRegistered: false,
    labReportId: 'NRCB-POSTHARV-2026-112',
    labTestSummary: 'Firmness 8.4 kg/cm², Brix 21.2°, Farmgate harvested at 80% physiological maturity.'
  },
  {
    id: 'batch-415',
    batchCode: 'TN-TVR-2026-B415',
    farmerName: 'K. Muthuvel',
    farmerLocation: 'Mannargudi, Tiruvarur',
    farmerDistrict: 'Tiruvarur',
    cropName: 'Paddy (Rice)',
    cropVariety: 'ADT 53 Medium Grain',
    availableQuantity: 175,
    minOrderQuantity: 30,
    askingPricePerQ: 2180,
    qualityGrade: 'Grade B Commercial',
    moisturePercent: 13.6,
    harvestDate: '2026-10-22',
    distanceKm: 34,
    deliveryOption: 'Mandi Delivery',
    apmcRegistered: true,
    labReportId: 'TNSAMB-ANALYSIS-2026-789',
    labTestSummary: 'Moisture 13.6%, Broken grains 4.1%, APMC regulated mandi standard compliant.'
  },
  {
    id: 'batch-509',
    batchCode: 'TN-CDL-2026-B509',
    farmerName: 'P. Vetrivel',
    farmerLocation: 'Kurinjipadi, Cuddalore',
    farmerDistrict: 'Cuddalore',
    cropName: 'Black Gram',
    cropVariety: 'VBN 8 Certified Bold',
    availableQuantity: 65,
    minOrderQuantity: 10,
    askingPricePerQ: 7800,
    qualityGrade: 'Grade A Export',
    moisturePercent: 10.2,
    harvestDate: '2026-10-18',
    distanceKm: 88,
    deliveryOption: 'Ex-Farm Gate',
    apmcRegistered: true,
    labReportId: 'TNAU-PULSE-2026-302',
    labTestSummary: 'Protein 24.1%, Germination capacity 94%, Certified breeder foundation stock.'
  }
];

const INITIAL_OFFERS: PurchaseOffer[] = [
  {
    id: 'PO-2026-081',
    batchId: 'batch-108',
    batchCode: 'TN-THJ-2026-B108',
    cropName: 'Paddy (CR 1009 Sub-1)',
    farmerName: 'Rajesh Kumar',
    farmerDistrict: 'Thanjavur',
    requestedQty: 100,
    offerPricePerQ: 2240,
    produceSubtotal: 224000,
    estimatedTransportCost: 2640,
    apmcCessAmount: 3360,
    totalLandedCost: 230000,
    deliveryOption: 'Ex-Farm Gate (Buyer Transport)',
    status: 'Confirmed',
    submittedAt: '2026-10-26 14:30',
    notes: 'Direct mill gate supply agreement with 48h electronic weighbridge settlement.'
  },
  {
    id: 'PO-2026-082',
    batchId: 'batch-204',
    batchCode: 'TN-ERD-2026-B204',
    cropName: 'Turmeric (Erode Finger)',
    farmerName: 'M. Sengottaiyan',
    farmerDistrict: 'Erode',
    requestedQty: 50,
    offerPricePerQ: 6450,
    produceSubtotal: 322500,
    estimatedTransportCost: 8700,
    apmcCessAmount: 4837,
    totalLandedCost: 336037,
    deliveryOption: 'Ex-Farm Gate (Buyer Transport)',
    status: 'Submitted',
    submittedAt: '2026-10-27 10:15',
    notes: 'Sample verified for curcumin index; awaiting final farmer price consent.'
  }
];

const TRANSPORT_RATE_PER_KM_PER_Q = 1.20; // ₹1.20/km/quintal standard freight benchmark

export const BuyerProcurementHub: React.FC<BuyerProcurementHubProps> = ({
  language,
  currentUser,
  onNavigateTab
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'available' | 'contracts'>('available');
  const [batches] = useState<ProduceBatch[]>(INITIAL_BATCHES);
  const [offers, setOffers] = useState<PurchaseOffer[]>(INITIAL_OFFERS);

  // Search & Filtering State
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDistrict, setFilterDistrict] = useState('ALL');
  const [filterCrop, setFilterCrop] = useState('ALL');
  const [filterGrade, setFilterGrade] = useState('ALL');
  const [sortBy, setSortBy] = useState<'price_asc' | 'price_desc' | 'qty_desc' | 'distance_asc'>('qty_desc');
  const [isFilterDropdownOpen, setIsFilterDropdownOpen] = useState(false);
  const [expandedBatchId, setExpandedBatchId] = useState<string | null>(null);
  const [activeActionMenuId, setActiveActionMenuId] = useState<string | null>(null);
  const [contractStatusFilter, setContractStatusFilter] = useState<'ALL' | 'Submitted' | 'Confirmed' | 'Completed'>('ALL');

  // Modal States
  const [selectedBatchForDossier, setSelectedBatchForDossier] = useState<ProduceBatch | null>(null);
  const [selectedBatchForOffer, setSelectedBatchForOffer] = useState<ProduceBatch | null>(null);
  const [selectedBatchForContact, setSelectedBatchForContact] = useState<ProduceBatch | null>(null);

  // Offer Form State
  const [offerQty, setOfferQty] = useState<number>(50);
  const [offerPrice, setOfferPrice] = useState<number>(2250);
  const [offerDeliveryMode, setOfferDeliveryMode] = useState<'Ex-Farm Gate (Buyer Transport)' | 'Mandi Delivery' | 'Cold-Chain Transit'>('Ex-Farm Gate (Buyer Transport)');
  const [offerNotes, setOfferNotes] = useState<string>('');
  const [offerSuccessMsg, setOfferSuccessMsg] = useState<string | null>(null);

  // Filtered & Sorted batches
  const filteredBatches = batches.filter((b) => {
    const matchesSearch =
      b.batchCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.farmerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.cropName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.cropVariety.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDistrict = filterDistrict === 'ALL' || b.farmerDistrict === filterDistrict;
    const matchesCrop = filterCrop === 'ALL' || b.cropName.toLowerCase().includes(filterCrop.toLowerCase());
    const matchesGrade = filterGrade === 'ALL' || b.qualityGrade === filterGrade;

    return matchesSearch && matchesDistrict && matchesCrop && matchesGrade;
  }).sort((a, b) => {
    if (sortBy === 'price_asc') return a.askingPricePerQ - b.askingPricePerQ;
    if (sortBy === 'price_desc') return b.askingPricePerQ - a.askingPricePerQ;
    if (sortBy === 'qty_desc') return b.availableQuantity - a.availableQuantity;
    if (sortBy === 'distance_asc') return a.distanceKm - b.distanceKm;
    return 0;
  });

  // Calculate live offer landed breakdown
  const computeOfferBreakdown = () => {
    if (!selectedBatchForOffer) {
      return { produceSubtotal: 0, transportEstimate: 0, apmcCess: 0, totalLanded: 0 };
    }
    const produceSubtotal = offerQty * offerPrice;
    const transportEstimate = Math.round(offerQty * selectedBatchForOffer.distanceKm * TRANSPORT_RATE_PER_KM_PER_Q);
    const apmcCess = selectedBatchForOffer.apmcRegistered ? Math.round(produceSubtotal * 0.015) : 0;
    const totalLanded = produceSubtotal + transportEstimate + apmcCess;
    return { produceSubtotal, transportEstimate, apmcCess, totalLanded };
  };

  const handleOpenOfferModal = (batch: ProduceBatch) => {
    setSelectedBatchForOffer(batch);
    setOfferQty(batch.minOrderQuantity || 25);
    setOfferPrice(batch.askingPricePerQ);
    setOfferNotes('');
    setOfferSuccessMsg(null);
  };

  const handleSubmitOffer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBatchForOffer) return;

    const breakdown = computeOfferBreakdown();
    const newOffer: PurchaseOffer = {
      id: `PO-2026-${String(offers.length + 83).padStart(3, '0')}`,
      batchId: selectedBatchForOffer.id,
      batchCode: selectedBatchForOffer.batchCode,
      cropName: selectedBatchForOffer.cropName,
      farmerName: selectedBatchForOffer.farmerName,
      farmerDistrict: selectedBatchForOffer.farmerDistrict,
      requestedQty: offerQty,
      offerPricePerQ: offerPrice,
      produceSubtotal: breakdown.produceSubtotal,
      estimatedTransportCost: breakdown.transportEstimate,
      apmcCessAmount: breakdown.apmcCess,
      totalLandedCost: breakdown.totalLanded,
      deliveryOption: offerDeliveryMode,
      status: 'Submitted',
      submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      notes: offerNotes || 'Standard direct trade contract under TNAU GAP compliance.'
    };

    setOffers([newOffer, ...offers]);
    setOfferSuccessMsg(`Purchase offer ${newOffer.id} submitted successfully to ${selectedBatchForOffer.farmerName}!`);
    setTimeout(() => {
      setSelectedBatchForOffer(null);
      setOfferSuccessMsg(null);
      setActiveSubTab('contracts');
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* 1. Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-blue-50 to-teal-50 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 relative z-10">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-xs font-bold font-mono">
                {language === 'ta' ? 'மொத்த கொள்முதல் தளம்' : 'Wholesale Procurement Hub'}
              </span>
              <span className="flex items-center gap-1.5 text-xs text-slate-500">
                <MapPin className="w-3.5 h-3.5 text-teal-600" />
                <span>Cauvery Delta Agritech Corridor</span>
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-baseline gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {language === 'ta' ? 'நேரடி விவசாய கொள்முதல் மையம்' : 'Direct Produce Procurement Hub'}
              </h1>
              <span className="text-xs sm:text-sm text-slate-500">
                (Logged in as <strong className="text-slate-800">{currentUser.name}</strong>)
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 max-w-3xl leading-relaxed">
              Discover quality agricultural produce, connect directly with farmers, compare prices, and optimise procurement.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigateTab('buyer_allocation')}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white font-bold text-xs shadow-sm transition cursor-pointer"
            >
              <Truck className="w-4 h-4" />
              <span>OR-Tools Multi-Batch Solver</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('market')}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 font-semibold text-xs transition cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5 text-slate-500" />
              <span>Market Intelligence</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Overview KPI Cards (Dynamic Calculations From Actual Records) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Active Produce Batches */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Active Produce Batches
              </span>
              <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold border border-blue-200">
                Live Records
              </span>
            </div>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono">
                {batches.length}
              </span>
              <span className="text-xs font-semibold text-slate-500">Batches</span>
            </div>
          </div>
          <p className="text-xs text-slate-500 mt-2 pt-2 border-t border-slate-100">
            Thanjavur, Erode & Trichy clusters
          </p>
        </div>

        {/* Card 2: Total Available Quantity */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Total Available Quantity
              </span>
              <span className="px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 text-[10px] font-bold border border-teal-200">
                Saleable Volume
              </span>
            </div>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-2xl sm:text-3xl font-extrabold text-teal-600 font-mono">
                {batches.reduce((sum, b) => sum + b.availableQuantity, 0).toLocaleString('en-IN')}
              </span>
              <span className="text-xs font-semibold text-slate-500">Quintals</span>
            </div>
          </div>
          <p className="text-xs text-slate-500 mt-2 pt-2 border-t border-slate-100">
            Paddy, Turmeric, Banana & Tomato
          </p>
        </div>

        {/* Card 3: Pending Offers */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Pending Offers
              </span>
              <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[10px] font-bold border border-amber-200">
                Awaiting Consent
              </span>
            </div>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-2xl sm:text-3xl font-extrabold text-amber-600 font-mono">
                {offers.filter((o) => o.status === 'Submitted').length}
              </span>
              <span className="text-xs font-semibold text-slate-500">Offers</span>
            </div>
          </div>
          <p className="text-xs text-slate-500 mt-2 pt-2 border-t border-slate-100">
            Under review by delta farmers
          </p>
        </div>

        {/* Card 4: Confirmed Contracts */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Confirmed Contracts
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                Fulfillment Active
              </span>
            </div>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-2xl sm:text-3xl font-extrabold text-emerald-700 font-mono">
                {offers.filter((o) => o.status === 'Confirmed' || o.status === 'Completed').length}
              </span>
              <span className="text-xs font-semibold text-slate-500">Contracts</span>
            </div>
          </div>
          <p className="text-xs text-slate-500 mt-2 pt-2 border-t border-slate-100">
            Verified electronic purchase agreements
          </p>
        </div>
      </div>

      {/* 3. Sub-Navigation Tabs */}
      <div className="flex border-b border-slate-200 gap-6">
        <button
          type="button"
          onClick={() => setActiveSubTab('available')}
          className={`pb-3 text-sm font-bold flex items-center gap-2 cursor-pointer transition border-b-2 ${
            activeSubTab === 'available'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <ShoppingCart className="w-4 h-4" />
          <span>Live Farmer Produce Batches ({filteredBatches.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('contracts')}
          className={`pb-3 text-sm font-bold flex items-center gap-2 cursor-pointer transition border-b-2 ${
            activeSubTab === 'contracts'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>My Procurement Offers & Contracts ({offers.length})</span>
        </button>
      </div>

      {/* 4. Tab A: Live Available Produce Batches Table */}
      {activeSubTab === 'available' && (
        <div className="space-y-4">
          {/* Streamlined Search & Filters Bar */}
          <div className="bg-white border border-slate-200 rounded-2xl p-3.5 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Search by crop, batch code, farmer name, or district..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
              />
            </div>

            <div className="flex items-center gap-2 relative">
              {/* Filter Popover Toggle */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsFilterDropdownOpen(!isFilterDropdownOpen)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                    (filterDistrict !== 'ALL' || filterCrop !== 'ALL' || filterGrade !== 'ALL')
                      ? 'bg-blue-50 border-blue-300 text-blue-700'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Filter className="w-3.5 h-3.5 text-slate-500" />
                  <span>Filters</span>
                  {(filterDistrict !== 'ALL' || filterCrop !== 'ALL' || filterGrade !== 'ALL') && (
                    <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                  )}
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>

                {isFilterDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-72 bg-white border border-slate-200 rounded-2xl shadow-xl z-30 p-4 space-y-3 animate-fadeIn text-xs">
                    <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                      <span className="font-bold text-slate-900">Filter Batches</span>
                      {(filterDistrict !== 'ALL' || filterCrop !== 'ALL' || filterGrade !== 'ALL') && (
                        <button
                          type="button"
                          onClick={() => {
                            setFilterDistrict('ALL');
                            setFilterCrop('ALL');
                            setFilterGrade('ALL');
                          }}
                          className="text-blue-600 hover:underline text-[11px] font-semibold"
                        >
                          Reset All
                        </button>
                      )}
                    </div>

                    <div>
                      <label className="block text-slate-600 font-semibold mb-1">District</label>
                      <select
                        value={filterDistrict}
                        onChange={(e) => setFilterDistrict(e.target.value)}
                        className="w-full py-1.5 px-2.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-800"
                      >
                        <option value="ALL">All Districts</option>
                        <option value="Thanjavur">Thanjavur</option>
                        <option value="Tiruvarur">Tiruvarur</option>
                        <option value="Erode">Erode</option>
                        <option value="Trichy">Trichy</option>
                        <option value="Cuddalore">Cuddalore</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-slate-600 font-semibold mb-1">Crop</label>
                      <select
                        value={filterCrop}
                        onChange={(e) => setFilterCrop(e.target.value)}
                        className="w-full py-1.5 px-2.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-800"
                      >
                        <option value="ALL">All Crops</option>
                        <option value="Paddy">Paddy (Rice)</option>
                        <option value="Turmeric">Turmeric</option>
                        <option value="Banana">Banana</option>
                        <option value="Black Gram">Black Gram</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-slate-600 font-semibold mb-1">Quality Grade</label>
                      <select
                        value={filterGrade}
                        onChange={(e) => setFilterGrade(e.target.value)}
                        className="w-full py-1.5 px-2.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-800"
                      >
                        <option value="ALL">All Quality Grades</option>
                        <option value="Grade A Export">Grade A Export</option>
                        <option value="Grade A Organic">Grade A Organic</option>
                        <option value="Grade B Commercial">Grade B Commercial</option>
                      </select>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex justify-end">
                      <button
                        type="button"
                        onClick={() => setIsFilterDropdownOpen(false)}
                        className="px-3 py-1.5 rounded-lg bg-blue-600 text-white font-bold text-xs"
                      >
                        Apply Filters
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Sort Order Dropdown */}
              <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1 text-xs">
                <span className="text-slate-400 font-medium">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-transparent text-xs font-semibold text-slate-800 focus:outline-none cursor-pointer"
                >
                  <option value="qty_desc">Quantity: High to Low</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="distance_asc">Proximity: Nearest First</option>
                </select>
              </div>
            </div>
          </div>

          {/* Batches Table (7 Clean Primary Columns + Expandable Row) */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-600">
                <thead className="bg-slate-50 text-slate-700 uppercase font-bold text-[10px] tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3">Batch Code</th>
                    <th className="px-4 py-3">Farmer & Location</th>
                    <th className="px-4 py-3">Crop & Variety</th>
                    <th className="px-4 py-3">Available Qty</th>
                    <th className="px-4 py-3">Asking Price</th>
                    <th className="px-4 py-3">Distance</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredBatches.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-10 text-center text-sm text-slate-500">
                        No produce batches found matching the selected filters.
                      </td>
                    </tr>
                  ) : (
                    filteredBatches.map((b) => {
                      const isExpanded = expandedBatchId === b.id;
                      const isMenuOpen = activeActionMenuId === b.id;

                      return (
                        <React.Fragment key={b.id}>
                          <tr className="hover:bg-slate-50/80 transition">
                            {/* Column 1: Batch Code */}
                            <td className="px-4 py-3.5 font-mono font-bold text-blue-600">
                              {b.batchCode}
                            </td>

                            {/* Column 2: Farmer & Location */}
                            <td className="px-4 py-3.5">
                              <div className="font-semibold text-slate-900">{b.farmerName}</div>
                              <div className="text-[11px] text-slate-500">{b.farmerLocation}</div>
                            </td>

                            {/* Column 3: Crop & Variety */}
                            <td className="px-4 py-3.5">
                              <div className="font-semibold text-slate-900">{b.cropName}</div>
                              <div className="text-[11px] text-slate-500">{b.cropVariety}</div>
                            </td>

                            {/* Column 4: Available Qty */}
                            <td className="px-4 py-3.5 font-mono">
                              <span className="font-bold text-slate-900 text-sm">{b.availableQuantity}</span>
                              <span className="text-slate-500 ml-1">q</span>
                            </td>

                            {/* Column 5: Asking Price */}
                            <td className="px-4 py-3.5 font-mono">
                              <span className="font-bold text-teal-700 text-sm">₹{b.askingPricePerQ.toLocaleString('en-IN')}</span>
                              <span className="text-[10px] text-slate-400 block">/ quintal</span>
                            </td>

                            {/* Column 6: Distance */}
                            <td className="px-4 py-3.5">
                              <span className="font-semibold text-slate-800">{b.distanceKm} km</span>
                              <span className="text-[10px] text-slate-400 block">{b.deliveryOption}</span>
                            </td>

                            {/* Column 7: Actions */}
                            <td className="px-4 py-3.5 text-right relative">
                              <div className="flex items-center justify-end gap-2">
                                <button
                                  type="button"
                                  onClick={() => setExpandedBatchId(isExpanded ? null : b.id)}
                                  className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition cursor-pointer flex items-center gap-1"
                                >
                                  <Eye className="w-3.5 h-3.5 text-slate-500" />
                                  <span>{isExpanded ? 'Hide' : 'Details'}</span>
                                </button>

                                <button
                                  type="button"
                                  onClick={() => handleOpenOfferModal(b)}
                                  className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition cursor-pointer shadow-xs"
                                >
                                  Submit Offer
                                </button>

                                {/* 3-Dot More Actions Menu */}
                                <div className="relative">
                                  <button
                                    type="button"
                                    onClick={() => setActiveActionMenuId(isMenuOpen ? null : b.id)}
                                    className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition cursor-pointer"
                                    title="More Options"
                                  >
                                    <MoreVertical className="w-4 h-4" />
                                  </button>

                                  {isMenuOpen && (
                                    <div className="absolute right-0 mt-1 w-48 bg-white border border-slate-200 rounded-xl shadow-xl z-20 py-1 text-left text-xs animate-fadeIn">
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setActiveActionMenuId(null);
                                          setSelectedBatchForContact(b);
                                        }}
                                        className="w-full px-3 py-2 hover:bg-slate-50 text-slate-700 flex items-center gap-2 cursor-pointer"
                                      >
                                        <Phone className="w-3.5 h-3.5 text-teal-600" />
                                        <span>Contact Farmer / FPO</span>
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setActiveActionMenuId(null);
                                          setSelectedBatchForDossier(b);
                                        }}
                                        className="w-full px-3 py-2 hover:bg-slate-50 text-slate-700 flex items-center gap-2 cursor-pointer"
                                      >
                                        <Download className="w-3.5 h-3.5 text-blue-600" />
                                        <span>Quality Dossier</span>
                                      </button>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </td>
                          </tr>

                          {/* Expandable Details Row */}
                          {isExpanded && (
                            <tr className="bg-slate-50/70 border-b border-slate-100">
                              <td colSpan={7} className="px-6 py-4">
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                                  <div className="space-y-1">
                                    <span className="font-bold text-slate-700 block">Quality & Lab Verification:</span>
                                    <div className="flex items-center gap-2">
                                      <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-bold border border-blue-200">
                                        {b.qualityGrade}
                                      </span>
                                      <span className="text-slate-600">Moisture: <strong>{b.moisturePercent}%</strong></span>
                                    </div>
                                    <p className="text-slate-500 text-[11px] mt-1">{b.labTestSummary}</p>
                                  </div>

                                  <div className="space-y-1">
                                    <span className="font-bold text-slate-700 block">Fulfillment & Commercials:</span>
                                    <p className="text-slate-600">Minimum Order Quantity (MOQ): <strong>{b.minOrderQuantity} Quintals</strong></p>
                                    <p className="text-slate-600">Harvest Date: <strong>{b.harvestDate}</strong></p>
                                    <p className="text-slate-600">Delivery Terms: <strong>{b.deliveryOption}</strong></p>
                                  </div>

                                  <div className="space-y-2 flex flex-col justify-between">
                                    <div>
                                      <span className="font-bold text-slate-700 block">Compliance Status:</span>
                                      <span className={`inline-flex items-center gap-1 text-[11px] font-semibold ${b.apmcRegistered ? 'text-teal-700' : 'text-slate-600'}`}>
                                        <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
                                        {b.apmcRegistered ? 'APMC Mandi Registered & TNAU GAP Certified' : 'Direct Farm Registered'}
                                      </span>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => setSelectedBatchForDossier(b)}
                                      className="text-blue-600 hover:underline font-bold text-xs flex items-center gap-1 self-start cursor-pointer"
                                    >
                                      <FileText className="w-3.5 h-3.5" />
                                      <span>View Full Lab Certificate ({b.labReportId})</span>
                                    </button>
                                  </div>
                                </div>
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 5. Tab B: Active Offers & Contracts (Clean Table Format) */}
      {activeSubTab === 'contracts' && (
        <div className="space-y-4">
          {/* Status Filter Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200 rounded-2xl p-3 shadow-xs">
            <div className="flex items-center gap-1.5 text-xs">
              <span className="text-slate-500 font-medium mr-1">Filter by Status:</span>
              <button
                type="button"
                onClick={() => setContractStatusFilter('ALL')}
                className={`px-3 py-1.5 rounded-lg font-semibold transition cursor-pointer ${
                  contractStatusFilter === 'ALL'
                    ? 'bg-blue-600 text-white shadow-2xs'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200'
                }`}
              >
                All Offers ({offers.length})
              </button>
              <button
                type="button"
                onClick={() => setContractStatusFilter('Submitted')}
                className={`px-3 py-1.5 rounded-lg font-semibold transition cursor-pointer ${
                  contractStatusFilter === 'Submitted'
                    ? 'bg-amber-600 text-white shadow-2xs'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200'
                }`}
              >
                Pending ({offers.filter(o => o.status === 'Submitted').length})
              </button>
              <button
                type="button"
                onClick={() => setContractStatusFilter('Confirmed')}
                className={`px-3 py-1.5 rounded-lg font-semibold transition cursor-pointer ${
                  contractStatusFilter === 'Confirmed'
                    ? 'bg-emerald-600 text-white shadow-2xs'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200'
                }`}
              >
                Confirmed ({offers.filter(o => o.status === 'Confirmed').length})
              </button>
            </div>

            <button
              type="button"
              onClick={() => onNavigateTab('buyer_allocation')}
              className="px-3.5 py-1.5 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 font-bold text-xs transition cursor-pointer flex items-center gap-1.5"
            >
              <Truck className="w-3.5 h-3.5 text-teal-600" />
              <span>Optimize Sourcing Fleet (OR-Tools)</span>
            </button>
          </div>

          {/* Clean Contracts Table */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-600">
                <thead className="bg-slate-50 text-slate-700 uppercase font-bold text-[10px] tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3">Offer ID</th>
                    <th className="px-4 py-3">Batch & Farmer</th>
                    <th className="px-4 py-3">Produce Item</th>
                    <th className="px-4 py-3">Offered Qty</th>
                    <th className="px-4 py-3">Rate (₹/q)</th>
                    <th className="px-4 py-3">Landed Total</th>
                    <th className="px-4 py-3">Contract Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {offers
                    .filter(o => contractStatusFilter === 'ALL' || o.status === contractStatusFilter)
                    .map((o) => (
                      <tr key={o.id} className="hover:bg-slate-50/80 transition">
                        <td className="px-4 py-3.5 font-mono font-bold text-blue-600">
                          {o.id}
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="font-semibold text-slate-900">{o.farmerName}</div>
                          <div className="text-[11px] text-slate-500 font-mono">{o.batchCode} ({o.farmerDistrict})</div>
                        </td>
                        <td className="px-4 py-3.5 font-semibold text-slate-900">
                          {o.cropName}
                        </td>
                        <td className="px-4 py-3.5 font-mono font-bold text-slate-900">
                          {o.requestedQty} q
                        </td>
                        <td className="px-4 py-3.5 font-mono text-teal-700 font-semibold">
                          ₹{o.offerPricePerQ}
                        </td>
                        <td className="px-4 py-3.5 font-mono font-extrabold text-slate-900">
                          ₹{o.totalLandedCost.toLocaleString('en-IN')}
                        </td>
                        <td className="px-4 py-3.5">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            o.status === 'Confirmed'
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                              : o.status === 'Submitted'
                              ? 'bg-amber-50 text-amber-800 border border-amber-200'
                              : 'bg-blue-50 text-blue-700 border border-blue-200'
                          }`}>
                            {o.status}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => alert(`Exported digital contract manifest for ${o.id}. Verified by TNAU Agmarknet gateway.`)}
                            className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition cursor-pointer flex items-center gap-1 ml-auto"
                            title="Download Agreement PDF"
                          >
                            <Download className="w-3.5 h-3.5 text-slate-500" />
                            <span>PDF</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 1: Submit Offer & Negotiation */}
      {selectedBatchForOffer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex justify-between items-start border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Submit Purchase Offer
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Batch: {selectedBatchForOffer.batchCode} • {selectedBatchForOffer.farmerName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBatchForOffer(null)}
                className="text-slate-400 hover:text-slate-700 text-sm cursor-pointer p-1"
              >
                ✕
              </button>
            </div>

            {offerSuccessMsg ? (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <span>{offerSuccessMsg}</span>
              </div>
            ) : (
              <form onSubmit={handleSubmitOffer} className="space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-600 font-bold mb-1">
                      Quantity (Quintals)
                    </label>
                    <input
                      type="number"
                      min={selectedBatchForOffer.minOrderQuantity}
                      max={selectedBatchForOffer.availableQuantity}
                      value={offerQty}
                      onChange={(e) => setOfferQty(Number(e.target.value) || selectedBatchForOffer.minOrderQuantity)}
                      className="agri-input w-full py-2 px-3 font-mono font-bold"
                    />
                    <span className="text-[10px] text-slate-500 mt-0.5 block">
                      Max available: {selectedBatchForOffer.availableQuantity} q
                    </span>
                  </div>

                  <div>
                    <label className="block text-slate-600 font-bold mb-1">
                      Offer Price (₹ / quintal)
                    </label>
                    <input
                      type="number"
                      min={100}
                      step={10}
                      value={offerPrice}
                      onChange={(e) => setOfferPrice(Number(e.target.value) || selectedBatchForOffer.askingPricePerQ)}
                      className="agri-input w-full py-2 px-3 font-mono font-bold"
                    />
                    <span className="text-[10px] text-slate-500 mt-0.5 block">
                      Farmer asking: ₹{selectedBatchForOffer.askingPricePerQ}/q
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-600 font-bold mb-1">
                    Delivery / Transit Mode
                  </label>
                  <select
                    value={offerDeliveryMode}
                    onChange={(e) => setOfferDeliveryMode(e.target.value as any)}
                    className="agri-select w-full py-2 px-3"
                  >
                    <option value="Ex-Farm Gate (Buyer Transport)">Ex-Farm Gate (Buyer Arranges Transport)</option>
                    <option value="Mandi Delivery">Delivery to Nearest Regulated Mandi</option>
                    <option value="Cold-Chain Transit">Refrigerated Cold-Chain Transit</option>
                  </select>
                </div>

                {/* Real Math Landed Cost Breakdown */}
                {(() => {
                  const b = computeOfferBreakdown();
                  return (
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5 font-mono text-slate-700">
                      <div className="flex justify-between">
                        <span>Produce Subtotal ({offerQty}q × ₹{offerPrice}):</span>
                        <span className="font-bold text-slate-900">₹{b.produceSubtotal.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-slate-500">
                        <span>Transport Est. ({selectedBatchForOffer.distanceKm}km @ ₹1.20/q/km):</span>
                        <span>₹{b.transportEstimate.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-slate-500">
                        <span>APMC Cess / Market Fee (1.5%):</span>
                        <span>₹{b.apmcCess.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between pt-1 border-t border-slate-200 text-sm font-bold text-blue-700">
                        <span>Total Landed Purchase Value:</span>
                        <span>₹{b.totalLanded.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                  );
                })()}

                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setSelectedBatchForOffer(null)}
                    className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white font-bold cursor-pointer shadow-sm"
                  >
                    Confirm & Submit Offer
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* MODAL 2: Batch Quality Dossier */}
      {selectedBatchForDossier && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex justify-between items-start border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Quality Dossier & Lab Test Report
                </h3>
                <p className="text-xs text-blue-600 font-mono mt-0.5">
                  {selectedBatchForDossier.batchCode}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBatchForDossier(null)}
                className="text-slate-400 hover:text-slate-700 text-sm cursor-pointer p-1"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-600">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <div className="flex justify-between">
                  <span className="font-semibold text-slate-700">Test Certificate ID:</span>
                  <span className="font-mono text-blue-600 font-bold">{selectedBatchForDossier.labReportId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-slate-700">Moisture Content:</span>
                  <span className="font-bold text-slate-900">{selectedBatchForDossier.moisturePercent}% (Optimum)</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-slate-700">Quality Classification:</span>
                  <span className="font-bold text-teal-700">{selectedBatchForDossier.qualityGrade}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-slate-700">Harvest Date:</span>
                  <span>{selectedBatchForDossier.harvestDate}</span>
                </div>
              </div>

              <div className="p-3 bg-teal-50/60 rounded-xl border border-teal-200">
                <div className="font-bold text-teal-900 mb-1 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-teal-600" />
                  <span>Lab Analysis Summary</span>
                </div>
                <p className="text-teal-800 leading-relaxed">
                  {selectedBatchForDossier.labTestSummary}
                </p>
              </div>

              <p className="text-[11px] text-slate-400 italic">
                Note: Aadhaar and private citizen identity details are protected under personal data governance. Only harvest agronomics and batch verification are shared.
              </p>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setSelectedBatchForDossier(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold cursor-pointer text-xs"
              >
                Close Dossier
              </button>
              <button
                type="button"
                onClick={() => {
                  const b = selectedBatchForDossier;
                  setSelectedBatchForDossier(null);
                  handleOpenOfferModal(b);
                }}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs cursor-pointer shadow-sm"
              >
                Proceed to Submit Offer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: Contact Farmer / FPO Liaison */}
      {selectedBatchForContact && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex justify-between items-start border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Contact Farmer / FPO Coordinator
                </h3>
                <p className="text-xs text-blue-600 font-mono mt-0.5">
                  Batch: {selectedBatchForContact.batchCode} • {selectedBatchForContact.cropName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBatchForContact(null)}
                className="text-slate-400 hover:text-slate-700 text-sm cursor-pointer p-1"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-600">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                <div className="text-slate-900 font-bold">
                  {selectedBatchForContact.farmerName}
                </div>
                <div>Location: {selectedBatchForContact.farmerLocation} ({selectedBatchForContact.farmerDistrict} District)</div>
                <div className="text-teal-700 flex items-center gap-1.5 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
                  <span>{selectedBatchForContact.apmcRegistered ? 'APMC Mandi Registered & TNAU GAP Certified' : 'Direct Farm Registered'}</span>
                </div>
              </div>

              <div className="p-3 bg-blue-50/50 rounded-xl border border-blue-100 space-y-2">
                <div className="text-blue-800 font-bold">Secure FPO Communication Channel</div>
                <p className="text-slate-600 leading-relaxed">
                  To protect farmer privacy and prevent unscheduled farm visits, communications are routed through the local Farmer Producer Organization (FPO) desk.
                </p>
                <div className="font-mono text-[11px] text-slate-800 bg-white p-2 rounded border border-slate-200">
                  FPO Desk: +91 94432 08910 (Ext: {selectedBatchForContact.batchCode.slice(-4)})
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setSelectedBatchForContact(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold cursor-pointer text-xs"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  alert(`Direct callback request queued for batch ${selectedBatchForContact.batchCode}. An FPO field coordinator will contact you shortly.`);
                  setSelectedBatchForContact(null);
                }}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white font-bold text-xs cursor-pointer shadow-sm"
              >
                Request Priority Callback
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BuyerProcurementHub;
