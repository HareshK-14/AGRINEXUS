import React, { useState, useMemo } from 'react';
import {
  Sprout,
  FileText,
  MapPin,
  Calendar,
  Sparkles,
  TrendingDown,
  Truck,
  Building,
  Download,
  CheckCircle2,
  Calculator
} from './Icons';

interface HarvestPostHarvestProps {
  language: 'en' | 'ta';
  farmerName?: string;
  onNavigateTab?: (tab: string) => void;
}

export interface HarvestBatch {
  id: string;
  batchCode: string;
  crop: string;
  variety: string;
  plotName: string;
  harvestDate: string;
  totalHarvestedQty: number;
  unit: 'quintal' | 'kg' | 'tonne';
  grade: 'Grade A - Premium' | 'Grade B - Standard' | 'Grade C - Lower Commercial' | 'Damaged / Rejected';
  harvestLossQty: number;
  handlingLossQty: number;
  storageLossQty: number;
  transitLossQty: number;
  storedQty: number;
  soldQty: number;
  confirmedBuyerCommitments: number;
  storageType: string;
  storageLocation: string;
  packagingType: string;
  storageExpenses: number;
  expectedStorageDays: number;
  dispatchStatus: 'Stored in Farm Shed' | 'Ready for Dispatch' | 'Partially Dispatched' | 'Fulfilled';
  photoUrl?: string;
  sampurnaPriorityCrop: boolean;
}

const SAMPURNA_PRIORITY_CROPS = ['Tomato', 'Banana', 'Onion', 'Mango', 'Pomegranate', 'Grapes', 'Pineapple'];

const INITIAL_BATCHES: HarvestBatch[] = [
  {
    id: 'b-01', batchCode: 'BATCH-2026-TOM-084', crop: 'Tomato', variety: 'Shivam F1 Hybrid',
    plotName: 'Plot 2 - Riverbank Field', harvestDate: '2026-11-21', totalHarvestedQty: 40,
    unit: 'quintal', grade: 'Grade A - Premium', harvestLossQty: 1.2, handlingLossQty: 0.8,
    storageLossQty: 0.5, transitLossQty: 0.0, storedQty: 25, soldQty: 10, confirmedBuyerCommitments: 12,
    storageType: 'Evaporative Zero-Energy Cool Chamber (ZECC)', storageLocation: 'Papanasam Farm Storage Hub',
    packagingType: 'Ventilated Plastic Crates (20 kg)', storageExpenses: 1200, expectedStorageDays: 7,
    dispatchStatus: 'Ready for Dispatch', sampurnaPriorityCrop: true,
  },
  {
    id: 'b-02', batchCode: 'BATCH-2026-BAN-019', crop: 'Banana', variety: 'Grand Naine (G9)',
    plotName: 'Plot 3 - Highland Garden', harvestDate: '2026-11-20', totalHarvestedQty: 60,
    unit: 'quintal', grade: 'Grade A - Premium', harvestLossQty: 1.5, handlingLossQty: 1.0,
    storageLossQty: 1.0, transitLossQty: 0.5, storedQty: 35, soldQty: 20, confirmedBuyerCommitments: 15,
    storageType: 'De-sapped hanging rack in ventilated shed', storageLocation: 'Delta Agri Farm Shed',
    packagingType: 'Corrugated Fibreboard (CFB) Cartons', storageExpenses: 2100, expectedStorageDays: 10,
    dispatchStatus: 'Partially Dispatched', sampurnaPriorityCrop: true,
  },
  {
    id: 'b-03', batchCode: 'BATCH-2026-PAD-412', crop: 'Paddy (Rice)', variety: 'CR 1009 Sub-1 (Samba)',
    plotName: 'Plot 1 - North Delta Field', harvestDate: '2026-11-18', totalHarvestedQty: 90,
    unit: 'quintal', grade: 'Grade B - Standard', harvestLossQty: 2.0, handlingLossQty: 1.5,
    storageLossQty: 1.0, transitLossQty: 0.5, storedQty: 55, soldQty: 30, confirmedBuyerCommitments: 20,
    storageType: 'Hermetic Grain Pro Bags in Dry Godown', storageLocation: 'Thanjavur PACS Godown #4',
    packagingType: 'Gunny Bags (50 kg)', storageExpenses: 1800, expectedStorageDays: 60,
    dispatchStatus: 'Stored in Farm Shed', sampurnaPriorityCrop: false,
  },
];

export const HarvestPostHarvestManagement: React.FC<HarvestPostHarvestProps> = ({
  language,
  farmerName = 'Rajesh Kumar',
  onNavigateTab,
}) => {
  const [batches, setBatches] = useState<HarvestBatch[]>(INITIAL_BATCHES);
  const [activeTab, setActiveTab] = useState<
    'batches' | 'loss_tracking' | 'storage_packaging' | 'aggregation' | 'packhouse_booking'
  >('batches');

  // Registration Form State
  const [showRegisterModal, setShowRegisterModal] = useState<boolean>(false);
  const [regCrop, setRegCrop] = useState<string>('Tomato');
  const [regVariety, setRegVariety] = useState<string>('Hybrid F1');
  const [regPlot, setRegPlot] = useState<string>('Plot 2 - Riverbank Field');
  const [regDate, setRegDate] = useState<string>('2026-11-23');
  const [regHarvestQty, setRegHarvestQty] = useState<number>(30);
  const [regGrade, setRegGrade] = useState<HarvestBatch['grade']>('Grade A - Premium');
  const [regHarvestLoss, setRegHarvestLoss] = useState<number>(1.0);
  const [regHandlingLoss, setRegHandlingLoss] = useState<number>(0.5);
  const [regStorageLoss, setRegStorageLoss] = useState<number>(0.5);
  const [regStorageType, setRegStorageType] = useState<string>('Ventilated Farm Shade');
  const [regPackaging, setRegPackaging] = useState<string>('Ventilated Plastic Crates (20 kg)');
  const regStorageDays = 7;

  // Aggregation Community Hub State
  const [aggregationGroups] = useState([
    {
      id: 'agg-01', title: 'Cauvery Delta Tomato Aggregation Cluster (FPO Batch #4)', crop: 'Tomato',
      grade: 'Grade A - Premium', totalQtyQuintals: 165, participatingFarmers: 6,
      collectionHub: 'Papanasam Agro Aggregation Center', readiness: '85% Aggregated',
      logisticsSaving: '₹38 / quintal freight reduction', targetBuyer: 'Chennai Fresh Direct wholesale consortium',
    },
    {
      id: 'agg-02', title: 'Delta Banana Export & Metro Hub Aggregation', crop: 'Banana (G9)',
      grade: 'Grade A - Premium', totalQtyQuintals: 240, participatingFarmers: 8,
      collectionHub: 'Kumbakonam Cold Chain Yard', readiness: 'Ready for Truck Dispatch',
      logisticsSaving: '₹55 / quintal bulk transport advantage', targetBuyer: 'Trichy & Bengaluru Retail Distribution',
    },
  ]);

  // ── Feature 2: Packhouse & Transport Booking State ──────────────────────
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showTransportModal, setShowTransportModal] = useState(false);
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const [transportSubmitted, setTransportSubmitted] = useState(false);
  const [bkFacility, setBkFacility] = useState('Papanasam Agro Packhouse');
  const [bkBatch, setBkBatch] = useState('BATCH-2026-TOM-084');
  const [bkDate, setBkDate] = useState('2026-11-28');
  const [bkQty, setBkQty] = useState(25);
  const [bkServices, setBkServices] = useState<string[]>(['Sorting & Grading']);
  const [bkDispatch, setBkDispatch] = useState('2026-11-30');
  const [bkContact, setBkContact] = useState('Rajesh Kumar – 94444 00000');
  const [tpPickup, setTpPickup] = useState('Papanasam');
  const [tpDestination, setTpDestination] = useState('Chennai Koyambedu APMC');
  const [tpQty, setTpQty] = useState(40);
  const [tpDate, setTpDate] = useState('2026-11-30');
  const [tpBatch, setTpBatch] = useState('BATCH-2026-TOM-084');
  const myBookings = [
    { id: 'bk-001', facility: 'Papanasam Agro Packhouse', batch: 'BATCH-2026-TOM-084', date: '2026-11-25', status: 'Confirmed' },
    { id: 'bk-002', facility: 'Delta Refrigerated Transport – TN-07', batch: 'BATCH-2026-BAN-019', date: '2026-11-24', status: 'Requested' },
  ];

  // ── Feature 3: FPO Financial Planning State ──────────────────────────────
  const [fpoCollection, setFpoCollection] = useState(4200);
  const [fpoGrading, setFpoGrading] = useState(3100);
  const [fpoPackaging, setFpoPackaging] = useState(5500);
  const [fpoStorage, setFpoStorage] = useState(3300);
  const [fpoTransport, setFpoTransport] = useState(8800);
  const [fpoOther, setFpoOther] = useState(1200);
  const [fpoExpectedSales, setFpoExpectedSales] = useState(145000);
  const [fpoAvailableFunds, setFpoAvailableFunds] = useState(28000);
  const [fpoAdvances, setFpoAdvances] = useState(12000);

  // Handle Register New Batch
  const handleCreateBatch = (e: React.FormEvent) => {
    e.preventDefault();
    const isSampurna = SAMPURNA_PRIORITY_CROPS.includes(regCrop);
    const newBatch: HarvestBatch = {
      id: `b-${Date.now()}`,
      batchCode: `BATCH-2026-${regCrop.substring(0, 3).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`,
      crop: regCrop, variety: regVariety, plotName: regPlot, harvestDate: regDate,
      totalHarvestedQty: regHarvestQty, unit: 'quintal', grade: regGrade,
      harvestLossQty: regHarvestLoss, handlingLossQty: regHandlingLoss, storageLossQty: regStorageLoss,
      transitLossQty: 0, storedQty: regHarvestQty - regHarvestLoss - regHandlingLoss - regStorageLoss,
      soldQty: 0, confirmedBuyerCommitments: 0,
      storageType: regStorageType, storageLocation: 'Farm Shed',
      packagingType: regPackaging, storageExpenses: regStorageDays * 100,
      expectedStorageDays: regStorageDays, dispatchStatus: 'Stored in Farm Shed',
      sampurnaPriorityCrop: isSampurna,
    };
    setBatches((prev) => [newBatch, ...prev]);
    setShowRegisterModal(false);
  };

  // Aggregate stats
  const stats = useMemo(() => {
    const totalHarvested = batches.reduce((s, b) => s + b.totalHarvestedQty, 0);
    const totalLost = batches.reduce((s, b) => s + b.harvestLossQty + b.handlingLossQty + b.storageLossQty + b.transitLossQty, 0);
    const totalSold = batches.reduce((s, b) => s + b.soldQty, 0);
    const totalStored = batches.reduce((s, b) => s + b.storedQty, 0);
    const lossPercent = totalHarvested > 0 ? ((totalLost / totalHarvested) * 100).toFixed(1) : '0.0';
    const availableSurplus = totalStored - totalSold;
    return { totalHarvested, totalLost, totalSold, totalStored, lossPercent, availableSurplus };
  }, [batches]);

  const toggleService = (svc: string) => {
    setBkServices((prev) => prev.includes(svc) ? prev.filter((s) => s !== svc) : [...prev, svc]);
  };

  return (
    <div className="space-y-6">
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b border-slate-200 gap-2">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Sprout className="w-7 h-7 text-teal-600" />
            Harvest & Post-Harvest Management
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            {farmerName} • Sampurna Post-Harvest Loss Reduction & Buyer Linkage
          </p>
        </div>
        <span className="text-xs font-semibold bg-teal-50 text-teal-700 px-3 py-1 rounded-full border border-teal-200">
          {batches.length} Active Batches
        </span>
      </div>

      {/* 2. Summary KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs space-y-1">
          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Total Harvested</p>
          <p className="text-2xl font-black text-slate-900">{stats.totalHarvested} <span className="text-xs font-bold text-slate-500">q</span></p>
        </div>
        <div className="bg-white border border-red-200 rounded-2xl p-4 shadow-xs space-y-1">
          <p className="text-[11px] font-bold text-red-600 uppercase tracking-wider">Total Loss</p>
          <p className="text-2xl font-black text-red-700">{stats.totalLost.toFixed(1)} <span className="text-xs font-bold text-slate-500">q ({stats.lossPercent}%)</span></p>
        </div>
        <div className="bg-white border border-emerald-200 rounded-2xl p-4 shadow-xs space-y-1">
          <p className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">Sold / Dispatched</p>
          <p className="text-2xl font-black text-emerald-700">{stats.totalSold} <span className="text-xs font-bold text-slate-500">q</span></p>
        </div>
        <div className="bg-white border border-blue-200 rounded-2xl p-4 shadow-xs space-y-1">
          <p className="text-[11px] font-bold text-blue-700 uppercase tracking-wider">Available Surplus</p>
          <p className="text-2xl font-black text-blue-700">{stats.availableSurplus} <span className="text-xs font-bold text-slate-500">q</span></p>
        </div>
      </div>

      {/* 3. Tab Navigation */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-2">
        {([
          { id: 'batches', label: language === 'ta' ? 'அறுவடை தொகுதிகள்' : `Harvest Batches (${batches.length})` },
          { id: 'loss_tracking', label: language === 'ta' ? 'உணவு இழப்பு பகுப்பாய்வு' : 'Food-Loss & Damage Tracking' },
          { id: 'storage_packaging', label: language === 'ta' ? 'சேமிப்பு & பேக்கேஜிங்' : 'Storage & Packaging Solutions' },
          { id: 'aggregation', label: language === 'ta' ? 'விவசாயி குழு திரட்டல்' : 'FPO / Farmer Aggregation' },
          { id: 'packhouse_booking', label: language === 'ta' ? 'பேக்ஹவுஸ் & போக்குவரத்து' : 'Packhouse & Transport' },
        ] as { id: typeof activeTab; label: string }[]).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              activeTab === tab.id
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── TAB 1: HARVEST BATCHES TABLE ── */}
      {activeTab === 'batches' && (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-600" />
                <span>Registered Harvest Batches & Grading Dossier</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Each batch records field provenance, grading inspection, and storage readiness
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowRegisterModal(true)}
              className="px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs border border-blue-200 transition cursor-pointer"
            >
              + Add New Batch
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700 border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] text-slate-500 uppercase tracking-wider">
                  <th className="px-4 py-3">Batch / Crop</th>
                  <th className="px-4 py-3">Plot</th>
                  <th className="px-4 py-3">Harvested (q)</th>
                  <th className="px-4 py-3">Total Loss (q)</th>
                  <th className="px-4 py-3">Stored (q)</th>
                  <th className="px-4 py-3">Sold (q)</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {batches.map((b) => {
                  const totalLoss = b.harvestLossQty + b.handlingLossQty + b.storageLossQty + b.transitLossQty;
                  return (
                    <tr key={b.id} className="hover:bg-blue-50/30 transition">
                      <td className="px-4 py-3">
                        <div className="font-bold text-slate-900">{b.crop} – {b.variety}</div>
                        <div className="text-[10px] text-slate-500 font-mono">{b.batchCode}</div>
                        {b.sampurnaPriorityCrop && (
                          <span className="text-[9px] font-bold bg-teal-100 text-teal-800 px-1.5 py-0.5 rounded-full">Sampurna</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-slate-600">{b.plotName}</td>
                      <td className="px-4 py-3 font-bold text-slate-900">{b.totalHarvestedQty}</td>
                      <td className="px-4 py-3 font-bold text-red-600">{totalLoss.toFixed(1)}</td>
                      <td className="px-4 py-3 font-bold text-slate-800">{b.storedQty}</td>
                      <td className="px-4 py-3 font-bold text-emerald-700">{b.soldQty}</td>
                      <td className="px-4 py-3">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          b.dispatchStatus === 'Fulfilled' ? 'bg-emerald-100 text-emerald-800' :
                          b.dispatchStatus === 'Ready for Dispatch' ? 'bg-blue-100 text-blue-800' :
                          b.dispatchStatus === 'Partially Dispatched' ? 'bg-amber-100 text-amber-800' :
                          'bg-slate-100 text-slate-700'
                        }`}>{b.dispatchStatus}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Demand-Based Harvest Schedule (Feature 1 – in Batches tab) */}
          <div className="p-4 sm:p-5 border-t border-slate-100 bg-blue-50/40">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-blue-600" />
              Demand-Based Harvest Schedule
              <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full border border-amber-200">
                Indicative Recommendation – Not a Verified Forecast
              </span>
            </h3>
            <div className="space-y-2 text-xs">
              {batches.map((b) => {
                const totalLoss = b.harvestLossQty + b.handlingLossQty + b.storageLossQty + b.transitLossQty;
                const surplusQty = b.storedQty - b.soldQty - b.confirmedBuyerCommitments;
                const lossRate = b.totalHarvestedQty > 0 ? (totalLoss / b.totalHarvestedQty) * 100 : 0;
                const rec = b.dispatchStatus === 'Fulfilled' ? 'Completed'
                  : surplusQty > 20 ? 'Store & Sell Gradually'
                  : lossRate > 8 ? 'Harvest Now / Dispatch Urgently'
                  : b.confirmedBuyerCommitments > 0 ? 'Harvest Now – Buyer Committed'
                  : 'Wait 7-10 Days – Monitor Market';
                const recColor = rec === 'Harvest Now – Buyer Committed' || rec === 'Harvest Now / Dispatch Urgently'
                  ? 'bg-emerald-100 text-emerald-900 border-emerald-200'
                  : rec === 'Store & Sell Gradually' ? 'bg-blue-100 text-blue-900 border-blue-200'
                  : rec === 'Completed' ? 'bg-slate-100 text-slate-600 border-slate-200'
                  : 'bg-amber-100 text-amber-900 border-amber-200';
                return (
                  <div key={b.id} className="flex items-center justify-between p-3 bg-white border border-slate-200 rounded-xl gap-2">
                    <div>
                      <span className="font-bold text-slate-900">{b.crop}</span>
                      <span className="text-slate-500 ml-1">({b.plotName})</span>
                      {surplusQty > 20 && (
                        <span className="ml-2 text-[10px] font-bold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded">
                          Surplus Warning: {surplusQty}q unsold
                        </span>
                      )}
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-1 rounded-full border shrink-0 ${recColor}`}>
                      {rec}
                    </span>
                  </div>
                );
              })}
              <p className="text-[10px] text-slate-400 italic mt-1">
                Rule-based logic only. Based on current batch records, buyer commitments, and loss rate. No live market data feed.
                Historical mandi trend: Tomato modal price at Thanjavur APMC was ₹1,480–₹1,920/q over last 4 weeks (Agmarknet data, illustrative).
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ── TAB 2: POST-HARVEST LOSS TRACKING ── */}
      {activeTab === 'loss_tracking' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <TrendingDown className="w-4 h-4 text-red-500" />
              Food-Loss & Damage Tracking — All Batches
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">4-stage loss breakdown: Harvest → Handling → Storage → Transit</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[10px] text-slate-500 uppercase">
                  <th className="text-left px-3 py-2">Crop / Batch</th>
                  <th className="text-right px-3 py-2">Harvested (q)</th>
                  <th className="text-right px-3 py-2">Harvest Loss</th>
                  <th className="text-right px-3 py-2">Handling Loss</th>
                  <th className="text-right px-3 py-2">Storage Loss</th>
                  <th className="text-right px-3 py-2">Transit Loss</th>
                  <th className="text-right px-3 py-2">Total Loss %</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {batches.map((b) => {
                  const total = b.harvestLossQty + b.handlingLossQty + b.storageLossQty + b.transitLossQty;
                  const pct = b.totalHarvestedQty > 0 ? ((total / b.totalHarvestedQty) * 100).toFixed(1) : '0.0';
                  return (
                    <tr key={b.id} className="hover:bg-red-50/30">
                      <td className="px-3 py-2 font-bold text-slate-800">{b.crop}<br /><span className="font-mono text-[10px] text-slate-400">{b.batchCode}</span></td>
                      <td className="px-3 py-2 text-right font-semibold">{b.totalHarvestedQty}</td>
                      <td className="px-3 py-2 text-right text-red-600">{b.harvestLossQty}</td>
                      <td className="px-3 py-2 text-right text-orange-600">{b.handlingLossQty}</td>
                      <td className="px-3 py-2 text-right text-amber-600">{b.storageLossQty}</td>
                      <td className="px-3 py-2 text-right text-slate-600">{b.transitLossQty}</td>
                      <td className="px-3 py-2 text-right font-black">
                        <span className={`px-2 py-0.5 rounded-full ${parseFloat(pct) > 8 ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'}`}>
                          {pct}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
                <tr className="bg-slate-100 font-bold border-t-2 border-slate-300">
                  <td className="px-3 py-2 text-slate-900">Total</td>
                  <td className="px-3 py-2 text-right">{stats.totalHarvested}</td>
                  <td className="px-3 py-2 text-right text-red-600">{batches.reduce((s, b) => s + b.harvestLossQty, 0).toFixed(1)}</td>
                  <td className="px-3 py-2 text-right text-orange-600">{batches.reduce((s, b) => s + b.handlingLossQty, 0).toFixed(1)}</td>
                  <td className="px-3 py-2 text-right text-amber-600">{batches.reduce((s, b) => s + b.storageLossQty, 0).toFixed(1)}</td>
                  <td className="px-3 py-2 text-right text-slate-600">{batches.reduce((s, b) => s + b.transitLossQty, 0).toFixed(1)}</td>
                  <td className="px-3 py-2 text-right font-black">
                    <span className="px-2 py-0.5 rounded-full bg-red-100 text-red-700">{stats.lossPercent}%</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900">
            <span className="font-bold">Sampurna Target: </span>Reduce total post-harvest loss to below 6% through ZECC storage, timely buyer dispatch, and FPO aggregation. Current overall loss rate: <strong>{stats.lossPercent}%</strong>.
          </div>
        </div>
      )}

      {/* ── TAB 3: STORAGE & PACKAGING SOLUTIONS ── */}
      {activeTab === 'storage_packaging' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-teal-600" />
              Storage & Packaging Solutions
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">ZECC, hermetic bags, cold storage options for Cauvery Delta produce</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: 'Zero-Energy Cool Chamber (ZECC)', badge: 'Tomato / Vegetable', capacity: '5-20 quintals', cost: '₹1,200/week', note: 'Evaporative cooling using brick and sand. Extends shelf life by 5-7 days. No electricity required.', color: 'teal' },
              { title: 'Hermetic Grain Pro Bags', badge: 'Paddy / Cereals', capacity: '50-100 kg/bag', cost: '₹180/bag', note: 'Airtight storage. Prevents weevil infestation and moisture. Recommended for 60+ day storage at PACS godowns.', color: 'blue' },
              { title: 'De-sapped Hanging Rack', badge: 'Banana', capacity: '30-60 quintals', cost: '₹900/lot', note: 'Ventilated shed hanging for de-sapping and uniform ripening. Reduces bruise loss during transit.', color: 'emerald' },
              { title: 'CFB Carton Export Packaging', badge: 'Mango / Premium', capacity: 'Per carton (5-15 kg)', cost: '₹28-55/carton', note: 'Corrugated fibreboard cartons for export-grade produce. Prevents compression and transit damage.', color: 'purple' },
            ].map((s) => (
              <div key={s.title} className={`p-4 rounded-2xl border border-${s.color}-200 bg-${s.color}-50/30 space-y-2`}>
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-bold text-slate-900 text-sm">{s.title}</h4>
                  <span className={`text-[10px] font-bold bg-${s.color}-100 text-${s.color}-800 px-2 py-0.5 rounded-full shrink-0`}>{s.badge}</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div><span className="text-slate-400">Capacity: </span><strong>{s.capacity}</strong></div>
                  <div><span className="text-slate-400">Est. Cost: </span><strong className="text-emerald-700">{s.cost}</strong></div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{s.note}</p>
              </div>
            ))}
          </div>
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-800">
            <strong>TNAU / Sampurna Recommendation:</strong> Use ZECC for tomatoes and vegetables during 7-10 day buyer dispatch window to reduce handling losses by up to 40%.{' '}
            <button type="button" onClick={() => onNavigateTab && onNavigateTab('packhouse_booking')} className="underline font-bold cursor-pointer">
              Book packhouse facility →
            </button>
          </div>
        </div>
      )}

      {/* ── TAB 4: FPO / FARMER AGGREGATION + FPO Financial Planning ── */}
      {activeTab === 'aggregation' && (
        <div className="space-y-5">
          {/* Aggregation Clusters */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
            <div className="border-b border-slate-100 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Truck className="w-4 h-4 text-blue-600" />
                  <span>Community-Led Farmer Produce Aggregation Clusters</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Pool compatible harvest lots with nearby FPO growers to access bulk wholesale buyers and reduce transport costs
                </p>
              </div>
              <span className="text-xs font-semibold text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
                Active Clusters: {aggregationGroups.length}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {aggregationGroups.map((group) => (
                <div key={group.id} className="p-4 bg-slate-50/80 rounded-2xl border border-slate-200 hover:border-blue-300 transition space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-bold text-teal-800 bg-teal-100 px-2 py-0.5 rounded-full">
                        {group.crop} • {group.grade}
                      </span>
                      <h4 className="font-bold text-slate-900 text-sm mt-1">{group.title}</h4>
                    </div>
                    <span className="font-black text-slate-900 text-base bg-white px-3 py-1 rounded-xl border border-slate-200 shadow-2xs">
                      {group.totalQtyQuintals} q
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs text-slate-600">
                    <div><span className="text-slate-400">Farmers: </span><strong className="text-slate-800">{group.participatingFarmers} smallholders</strong></div>
                    <div><span className="text-slate-400">Readiness: </span><strong className="text-emerald-700">{group.readiness}</strong></div>
                    <div className="col-span-2"><span className="text-slate-400">Hub: </span><strong className="text-slate-800">{group.collectionHub}</strong></div>
                    <div className="col-span-2"><span className="text-slate-400">Target Buyer: </span><strong className="text-blue-700">{group.targetBuyer}</strong></div>
                  </div>
                  <div className="p-2.5 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center justify-between text-xs font-semibold text-emerald-900">
                    <span>Logistics Savings:</span>
                    <span>{group.logisticsSaving}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── FEATURE 3: FPO Financial Planning & Working Capital Calculator ── */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Calculator className="w-4 h-4 text-blue-600" />
                  <span>FPO Financial Planning & Working Capital Calculator</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Calculate operating costs, expected realisation, and working capital gap for the current aggregation cycle
                </p>
              </div>
              <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full border border-amber-200 shrink-0">
                Planning Tool Only
              </span>
            </div>

            {/* Income & Expense Ledger */}
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="text-left px-3 py-2 font-bold text-slate-700">Expense Category</th>
                    <th className="text-right px-3 py-2 font-bold text-slate-700">Amount (₹)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    { label: 'Collection & Procurement Expenses', val: fpoCollection, setter: setFpoCollection },
                    { label: 'Sorting, Grading & Inspection', val: fpoGrading, setter: setFpoGrading },
                    { label: 'Packaging & Labelling', val: fpoPackaging, setter: setFpoPackaging },
                    { label: 'Cold Storage / ZECC Charges', val: fpoStorage, setter: setFpoStorage },
                    { label: 'Transportation & Freight', val: fpoTransport, setter: setFpoTransport },
                    { label: 'Other Recorded Expenses', val: fpoOther, setter: setFpoOther },
                  ].map((row) => (
                    <tr key={row.label} className="hover:bg-slate-50/50">
                      <td className="px-3 py-2 text-slate-700">{row.label}</td>
                      <td className="px-3 py-2 text-right">
                        <input
                          type="number"
                          value={row.val}
                          onChange={(e) => row.setter(parseFloat(e.target.value) || 0)}
                          className="w-28 text-right font-semibold bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-slate-100 font-bold border-t-2 border-slate-300">
                    <td className="px-3 py-2 text-slate-900">Total Operational Cost</td>
                    <td className="px-3 py-2 text-right font-black text-slate-900">
                      ₹{(fpoCollection + fpoGrading + fpoPackaging + fpoStorage + fpoTransport + fpoOther).toLocaleString('en-IN')}
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-50/50">
                    <td className="px-3 py-2 text-slate-700">Expected Total Sales Value</td>
                    <td className="px-3 py-2 text-right">
                      <input
                        type="number"
                        value={fpoExpectedSales}
                        onChange={(e) => setFpoExpectedSales(parseFloat(e.target.value) || 0)}
                        className="w-28 text-right font-semibold bg-emerald-50 border border-emerald-200 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                      />
                    </td>
                  </tr>
                  <tr className="bg-emerald-50 font-bold border-t border-emerald-200">
                    <td className="px-3 py-2 text-emerald-900">Expected Net Realisation</td>
                    <td className={`px-3 py-2 text-right font-black text-lg ${
                      fpoExpectedSales - (fpoCollection + fpoGrading + fpoPackaging + fpoStorage + fpoTransport + fpoOther) >= 0
                        ? 'text-emerald-700' : 'text-red-600'
                    }`}>
                      ₹{(fpoExpectedSales - (fpoCollection + fpoGrading + fpoPackaging + fpoStorage + fpoTransport + fpoOther)).toLocaleString('en-IN')}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Farmer-wise Payment Records */}
            <div>
              <h4 className="text-xs font-bold text-slate-800 mb-2">Farmer-wise Payment Records (Demo Data – Update with Actual Values)</h4>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      <th className="text-left px-3 py-2 font-bold text-slate-600">Farmer</th>
                      <th className="text-right px-3 py-2 font-bold text-slate-600">Qty (q)</th>
                      <th className="text-right px-3 py-2 font-bold text-slate-600">Rate (₹/q)</th>
                      <th className="text-right px-3 py-2 font-bold text-slate-600">Payment Due (₹)</th>
                      <th className="text-center px-3 py-2 font-bold text-slate-600">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {[
                      { name: 'Rajesh Kumar', qty: 40, rate: 1850, status: 'Pending' },
                      { name: 'Murugesan S.', qty: 35, rate: 1800, status: 'Paid' },
                      { name: 'Kavitha Devi', qty: 30, rate: 1830, status: 'Pending' },
                      { name: 'Suresh M.', qty: 25, rate: 1850, status: 'Paid' },
                      { name: 'Annamalai P.', qty: 35, rate: 1780, status: 'Pending' },
                    ].map((f) => (
                      <tr key={f.name} className="hover:bg-slate-50/50">
                        <td className="px-3 py-2 font-semibold text-slate-800">{f.name}</td>
                        <td className="px-3 py-2 text-right text-slate-700">{f.qty}</td>
                        <td className="px-3 py-2 text-right text-slate-700">₹{f.rate.toLocaleString('en-IN')}</td>
                        <td className="px-3 py-2 text-right font-semibold text-slate-900">₹{(f.qty * f.rate).toLocaleString('en-IN')}</td>
                        <td className="px-3 py-2 text-center">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            f.status === 'Paid' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                          }`}>{f.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Working Capital Requirement */}
            {(() => {
              const totalCost = fpoCollection + fpoGrading + fpoPackaging + fpoStorage + fpoTransport + fpoOther;
              const wcGap = totalCost - fpoAvailableFunds - fpoAdvances;
              return (
                <div className={`p-4 rounded-2xl border ${wcGap > 0 ? 'bg-amber-50 border-amber-200' : 'bg-emerald-50 border-emerald-200'} space-y-3`}>
                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-blue-600" />
                    Working Capital Requirement
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div>
                      <label className="block font-bold text-slate-600 mb-1">Available FPO Funds (₹)</label>
                      <input type="number" value={fpoAvailableFunds}
                        onChange={(e) => setFpoAvailableFunds(parseFloat(e.target.value) || 0)}
                        className="w-full font-semibold bg-white border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-600 mb-1">Confirmed Buyer Advances (₹)</label>
                      <input type="number" value={fpoAdvances}
                        onChange={(e) => setFpoAdvances(parseFloat(e.target.value) || 0)}
                        className="w-full font-semibold bg-white border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                      />
                    </div>
                    <div className="flex flex-col justify-end">
                      <span className="text-[10px] font-bold text-slate-500 uppercase">Working Capital Gap</span>
                      <span className={`text-2xl font-black mt-1 ${wcGap > 0 ? 'text-amber-700' : 'text-emerald-700'}`}>
                        {wcGap > 0 ? '+' : ''}₹{Math.abs(wcGap).toLocaleString('en-IN')}
                      </span>
                      <span className="text-[10px] text-slate-500">{wcGap > 0 ? 'Additional financing may be required' : 'Funds adequate for this cycle'}</span>
                    </div>
                  </div>
                  {wcGap > 0 && (
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-900 space-y-1">
                      <span className="font-bold">Relevant Financing Scheme:</span>
                      <p>
                        <strong>Agriculture Infrastructure Fund (AIF)</strong> – Provides interest subvention loans for post-harvest management and farm aggregation infrastructure.{' '}
                        <a href="https://agriinfra.dac.gov.in/" target="_blank" rel="noreferrer"
                          className="underline text-blue-700 font-bold">Visit AIF Portal →</a>
                      </p>
                      <p className="text-slate-600">Also explore: NABARD FPO Promotion Scheme, SFAC Equity Grant Fund, TN TNEDF Agri Credit.</p>
                    </div>
                  )}
                  <p className="text-[10px] text-slate-500 italic">
                    Disclaimer: This calculator is for planning purposes only. It does not constitute loan approval, guaranteed financing, or bank integration.
                  </p>
                </div>
              );
            })()}

            {/* Download CSV */}
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  const totalCost = fpoCollection + fpoGrading + fpoPackaging + fpoStorage + fpoTransport + fpoOther;
                  const rows = [
                    'FPO Financial Planning Report – AgriNexus AI (Planning Data Only)',
                    `Generated: ${new Date().toLocaleDateString('en-IN')}`,
                    '',
                    'Expense Category,Amount (INR)',
                    `Collection Expenses,${fpoCollection}`,
                    `Grading & Inspection,${fpoGrading}`,
                    `Packaging,${fpoPackaging}`,
                    `Storage / ZECC,${fpoStorage}`,
                    `Transportation,${fpoTransport}`,
                    `Other Expenses,${fpoOther}`,
                    `Total Operational Cost,${totalCost}`,
                    `Expected Sales Value,${fpoExpectedSales}`,
                    `Expected Net Realisation,${fpoExpectedSales - totalCost}`,
                    `Available FPO Funds,${fpoAvailableFunds}`,
                    `Confirmed Advances,${fpoAdvances}`,
                    `Working Capital Gap,${totalCost - fpoAvailableFunds - fpoAdvances}`,
                  ];
                  const blob = new Blob([rows.join('\n')], { type: 'text/csv' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url; a.download = 'FPO_Financial_Plan.csv'; a.click();
                  URL.revokeObjectURL(url);
                }}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Download Expense Report (CSV)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── TAB 5: PACKHOUSE, PRE-COOLING & TRANSPORT BOOKING ── */}
      {activeTab === 'packhouse_booking' && (
        <div className="space-y-5">
          {/* Success Banners */}
          {bookingSubmitted && (
            <div className="p-3 bg-emerald-50 border border-emerald-300 rounded-xl text-xs text-emerald-900 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span><strong>Booking Request Submitted.</strong> The facility will confirm availability within 24 hours. No automatic confirmation is generated.</span>
            </div>
          )}
          {transportSubmitted && (
            <div className="p-3 bg-emerald-50 border border-emerald-300 rounded-xl text-xs text-emerald-900 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span><strong>Transport Request Logged.</strong> The transporter will contact you to confirm route and schedule. No automatic confirmation is generated.</span>
            </div>
          )}

          <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-800">
            <strong>Demo Data Notice:</strong> Facility and transporter listings below are sample entries for demonstration. In production, registered facility providers and transporters maintain their own records on the platform.
          </div>

          {/* Registered Packhouses */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Building className="w-4 h-4 text-blue-600" />
                Registered Packhouse & Pre-Cooling Facilities
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  name: 'Papanasam Agro Packhouse', location: 'Papanasam, Thanjavur Dist.',
                  crops: 'Tomato, Banana, Onion', services: ['Washing & Sorting', 'Grading', 'Pre-Cooling', 'Packaging'],
                  capacity: '80 quintals/day', slots: '3 slots available this week',
                  charges: '₹65/quintal (sorting+grading); ₹120/quintal (full service incl. pre-cooling)',
                },
                {
                  name: 'Delta Cold Chain & Packhouse Hub', location: 'Kumbakonam, Thanjavur Dist.',
                  crops: 'Banana, Mango, Grapes', services: ['Pre-Cooling', 'Packaging', 'Cold Storage', 'Grading'],
                  capacity: '120 quintals/day', slots: '1 slot available (25 Nov)',
                  charges: '₹85/quintal (grading+packaging); ₹180/quintal (full cold-chain)',
                },
                {
                  name: 'Trichy Agri Processing Centre', location: 'Srirangam, Trichy Dist.',
                  crops: 'Paddy, Black Gram, Turmeric', services: ['Sorting', 'Grading', 'Bagging'],
                  capacity: '200 quintals/day', slots: '5 slots available',
                  charges: '₹40/quintal (sorting+bagging)',
                },
              ].map((f) => (
                <div key={f.name} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{f.name}</h4>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3" />{f.location}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {f.services.map((sv) => (
                      <span key={sv} className="text-[10px] font-bold bg-teal-100 text-teal-800 px-2 py-0.5 rounded-full">{sv}</span>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div><span className="text-slate-400">Supported Crops: </span><strong>{f.crops}</strong></div>
                    <div><span className="text-slate-400">Capacity: </span><strong>{f.capacity}</strong></div>
                    <div className="col-span-2"><span className="text-slate-400">Available Slots: </span><strong className="text-emerald-700">{f.slots}</strong></div>
                    <div className="col-span-2"><span className="text-slate-400">Charges: </span><strong className="text-blue-700">{f.charges}</strong></div>
                  </div>
                  <button
                    type="button"
                    onClick={() => { setBkFacility(f.name); setShowBookingModal(true); setBookingSubmitted(false); }}
                    className="w-full py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition cursor-pointer"
                  >
                    Request Booking at {f.name.split(' ')[0]} →
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Registered Transporters */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Truck className="w-4 h-4 text-blue-600" />
                Registered Agri Transporters
              </h3>
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-xs">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="text-left px-3 py-2 font-bold text-slate-600">Transporter / Vehicle</th>
                    <th className="text-left px-3 py-2 font-bold text-slate-600">Pickup District</th>
                    <th className="text-right px-3 py-2 font-bold text-slate-600">Capacity</th>
                    <th className="text-right px-3 py-2 font-bold text-slate-600">Charge (₹/q/km)</th>
                    <th className="text-center px-3 py-2 font-bold text-slate-600">Availability</th>
                    <th className="px-3 py-2"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    { name: 'Delta Refrigerated Transport – TN-07', vehicle: 'Refrigerated 7-tonne lorry', pickup: 'Thanjavur', capacity: '70 q', charge: '₹1.40', avail: 'Available 24-28 Nov' },
                    { name: 'Murugan Agri Transport – TN-14', vehicle: 'Mini lorry (open deck)', pickup: 'Thanjavur / Pudukkottai', capacity: '40 q', charge: '₹1.10', avail: 'Available from 26 Nov' },
                    { name: 'Cauvery Freight – TN-45', vehicle: 'Covered tarpaulin lorry', pickup: 'Trichy / Thanjavur', capacity: '100 q', charge: '₹0.95', avail: 'Available 25-30 Nov' },
                  ].map((t) => (
                    <tr key={t.name} className="hover:bg-slate-50/50">
                      <td className="px-3 py-2">
                        <div className="font-bold text-slate-900">{t.name}</div>
                        <div className="text-[10px] text-slate-500">{t.vehicle}</div>
                      </td>
                      <td className="px-3 py-2 text-slate-600">{t.pickup}</td>
                      <td className="px-3 py-2 text-right font-semibold">{t.capacity}</td>
                      <td className="px-3 py-2 text-right font-semibold text-blue-700">{t.charge}</td>
                      <td className="px-3 py-2 text-center">
                        <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">{t.avail}</span>
                      </td>
                      <td className="px-3 py-2">
                        <button type="button"
                          onClick={() => { setShowTransportModal(true); setTransportSubmitted(false); }}
                          className="px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold border border-blue-200 transition cursor-pointer">
                          Request Transport
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* My Bookings Summary */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-blue-600" />
              My Bookings & Transport Requests
            </h3>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-xs">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="text-left px-3 py-2 font-bold text-slate-600">Facility / Transporter</th>
                    <th className="text-left px-3 py-2 font-bold text-slate-600">Batch</th>
                    <th className="text-left px-3 py-2 font-bold text-slate-600">Booking Date</th>
                    <th className="text-center px-3 py-2 font-bold text-slate-600">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {myBookings.map((bk) => (
                    <tr key={bk.id} className="hover:bg-slate-50/50">
                      <td className="px-3 py-2 font-semibold text-slate-800">{bk.facility}</td>
                      <td className="px-3 py-2 font-mono text-slate-600">{bk.batch}</td>
                      <td className="px-3 py-2 text-slate-600">{bk.date}</td>
                      <td className="px-3 py-2 text-center">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          bk.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>{bk.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ── BOOKING MODAL ── */}
      {showBookingModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Request Facility Booking</h2>
                <p className="text-xs text-slate-500">Booking at: <strong>{bkFacility}</strong></p>
              </div>
              <button type="button" onClick={() => setShowBookingModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition cursor-pointer">✕</button>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); setBookingSubmitted(true); setShowBookingModal(false); }} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Facility</label>
                  <select value={bkFacility} onChange={(e) => setBkFacility(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Papanasam Agro Packhouse</option>
                    <option>Delta Cold Chain & Packhouse Hub</option>
                    <option>Trichy Agri Processing Centre</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Select Batch</label>
                  <select value={bkBatch} onChange={(e) => setBkBatch(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500">
                    {batches.map((b) => <option key={b.id} value={b.batchCode}>{b.batchCode} – {b.crop}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Preferred Date</label>
                  <input type="date" value={bkDate} onChange={(e) => setBkDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Quantity (Quintals)</label>
                  <input type="number" value={bkQty} onChange={(e) => setBkQty(parseFloat(e.target.value) || 0)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
                </div>
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Services Required</label>
                <div className="flex flex-wrap gap-2">
                  {['Washing & Sorting', 'Grading', 'Pre-Cooling', 'Packaging', 'Cold Storage'].map((svc) => (
                    <label key={svc} className="flex items-center gap-1.5 cursor-pointer">
                      <input type="checkbox" checked={bkServices.includes(svc)} onChange={() => toggleService(svc)} className="rounded" />
                      <span>{svc}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Expected Dispatch Date</label>
                  <input type="date" value={bkDispatch} onChange={(e) => setBkDispatch(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Contact Name & Number</label>
                  <input type="text" value={bkContact} onChange={(e) => setBkContact(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-2 border-t border-slate-100">
                <button type="button" onClick={() => setShowBookingModal(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold cursor-pointer">Cancel</button>
                <button type="submit"
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-xs transition cursor-pointer">
                  Submit Booking Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── TRANSPORT MODAL ── */}
      {showTransportModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Request Transport</h2>
                <p className="text-xs text-slate-500">Fill details to log your transport requirement</p>
              </div>
              <button type="button" onClick={() => setShowTransportModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition cursor-pointer">✕</button>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); setTransportSubmitted(true); setShowTransportModal(false); }} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Pickup Location</label>
                  <input type="text" value={tpPickup} onChange={(e) => setTpPickup(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Destination</label>
                  <input type="text" value={tpDestination} onChange={(e) => setTpDestination(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Quantity (Quintals)</label>
                  <input type="number" value={tpQty} onChange={(e) => setTpQty(parseFloat(e.target.value) || 0)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Required Date</label>
                  <input type="date" value={tpDate} onChange={(e) => setTpDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
                </div>
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Batch Reference</label>
                <select value={tpBatch} onChange={(e) => setTpBatch(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500">
                  {batches.map((b) => <option key={b.id} value={b.batchCode}>{b.batchCode} – {b.crop}</option>)}
                </select>
              </div>
              <div className="flex justify-end gap-3 pt-2 border-t border-slate-100">
                <button type="button" onClick={() => setShowTransportModal(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold cursor-pointer">Cancel</button>
                <button type="submit"
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-xs transition cursor-pointer">
                  Log Transport Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── REGISTER NEW HARVEST BATCH MODAL ── */}
      {showRegisterModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-7 space-y-5 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Register New Harvest Batch</h2>
                <p className="text-xs text-slate-500">Record harvest volume, quality grade, and loss checkpoints</p>
              </div>
              <button type="button" onClick={() => setShowRegisterModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition cursor-pointer">✕</button>
            </div>
            <form onSubmit={handleCreateBatch} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Crop</label>
                  <select value={regCrop} onChange={(e) => setRegCrop(e.target.value)}
                    className="w-full font-semibold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="Tomato">Tomato (தக்காளி) [Sampurna]</option>
                    <option value="Banana">Banana (வாழை) [Sampurna]</option>
                    <option value="Onion">Onion (வெங்காயம்) [Sampurna]</option>
                    <option value="Mango">Mango (மாம்பழம்) [Sampurna]</option>
                    <option value="Paddy (Rice)">Paddy (நெல்)</option>
                    <option value="Black Gram">Black Gram (உளுந்து)</option>
                    <option value="Turmeric">Turmeric (மஞ்சள்)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Variety</label>
                  <input type="text" value={regVariety} onChange={(e) => setRegVariety(e.target.value)}
                    className="w-full font-semibold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Plot Details</label>
                  <input type="text" value={regPlot} onChange={(e) => setRegPlot(e.target.value)}
                    className="w-full font-semibold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Harvest Date</label>
                  <input type="date" value={regDate} onChange={(e) => setRegDate(e.target.value)}
                    className="w-full font-semibold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Total Harvested Quantity (Quintals)</label>
                  <input type="number" step="0.5" value={regHarvestQty} onChange={(e) => setRegHarvestQty(parseFloat(e.target.value) || 0)}
                    className="w-full font-semibold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Assessed Quality Grade</label>
                  <select value={regGrade} onChange={(e) => setRegGrade(e.target.value as HarvestBatch['grade'])}
                    className="w-full font-semibold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="Grade A - Premium">Grade A - Premium (Wholesale/Export)</option>
                    <option value="Grade B - Standard">Grade B - Standard (Local Mandi/Retail)</option>
                    <option value="Grade C - Lower Commercial">Grade C - Lower Commercial (Processing)</option>
                    <option value="Damaged / Rejected">Damaged / Rejected (Loss recovery)</option>
                  </select>
                </div>
              </div>
              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <span className="font-bold text-slate-800">Initial Loss Checkpoints (Quintals):</span>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[10px] text-slate-500 mb-0.5">Harvest Loss</label>
                    <input type="number" step="0.1" value={regHarvestLoss} onChange={(e) => setRegHarvestLoss(parseFloat(e.target.value) || 0)}
                      className="w-full text-xs font-semibold bg-white border border-slate-200 rounded-lg px-2 py-1.5" />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-500 mb-0.5">Handling Loss</label>
                    <input type="number" step="0.1" value={regHandlingLoss} onChange={(e) => setRegHandlingLoss(parseFloat(e.target.value) || 0)}
                      className="w-full text-xs font-semibold bg-white border border-slate-200 rounded-lg px-2 py-1.5" />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-500 mb-0.5">Storage Loss</label>
                    <input type="number" step="0.1" value={regStorageLoss} onChange={(e) => setRegStorageLoss(parseFloat(e.target.value) || 0)}
                      className="w-full text-xs font-semibold bg-white border border-slate-200 rounded-lg px-2 py-1.5" />
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Storage Type</label>
                  <input type="text" value={regStorageType} onChange={(e) => setRegStorageType(e.target.value)}
                    className="w-full font-semibold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900" />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Packaging Used</label>
                  <input type="text" value={regPackaging} onChange={(e) => setRegPackaging(e.target.value)}
                    className="w-full font-semibold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900" />
                </div>
              </div>
              <div className="pt-2 flex justify-end gap-3 border-t border-slate-100">
                <button type="button" onClick={() => setShowRegisterModal(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold transition cursor-pointer">Cancel</button>
                <button type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-xs transition cursor-pointer">
                  Confirm & Save Batch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default HarvestPostHarvestManagement;
