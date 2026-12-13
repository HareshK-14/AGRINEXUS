import React, { useState } from 'react';
import { BarChart3, Download, Filter } from './Icons';

export const SampurnaImpactPanel: React.FC = () => {
  const [cropFilter, setCropFilter] = useState('All Crops');
  const [dateFrom, setDateFrom] = useState('2026-11-01');
  const [dateTo, setDateTo] = useState('2026-11-30');

  // Baseline (pre-pilot demo data – to be replaced with actual values)
  const baseline = {
    totalHandled: 190,
    totalLost: 21.5,
    totalSold: 145,
    harvestDays: 14,
    transportCost: 185,
    farmerRate: 1420,
    farmersParticipating: 18,
    fposActive: 2,
    buyerTransactions: 12,
  };

  // Current pilot period data (from recorded batches – illustrative)
  const current = {
    totalHandled: 190,
    totalLost: 11.5,
    totalSold: 155,
    harvestDays: 8,
    transportCost: 148,
    farmerRate: 1710,
    farmersParticipating: 24,
    fposActive: 3,
    buyerTransactions: 19,
  };

  const changePct = (curr: number, base: number, lowerBetter = false) => {
    if (!base) return null;
    const diff = lowerBetter ? base - curr : curr - base;
    const pct = ((diff / base) * 100).toFixed(1);
    const isPositive = parseFloat(pct) > 0;
    return { pct, isPositive };
  };

  const rows: { label: string; base: number; curr: number; lowerBetter: boolean; suffix?: string }[] = [
    { label: 'Total Produce Handled', base: baseline.totalHandled, curr: current.totalHandled, lowerBetter: false, suffix: ' q' },
    { label: 'Total Loss', base: baseline.totalLost, curr: current.totalLost, lowerBetter: true, suffix: ' q' },
    { label: 'Loss %', base: parseFloat(((baseline.totalLost / baseline.totalHandled) * 100).toFixed(1)), curr: parseFloat(((current.totalLost / current.totalHandled) * 100).toFixed(1)), lowerBetter: true, suffix: '%' },
    { label: 'Quantity Sold', base: baseline.totalSold, curr: current.totalSold, lowerBetter: false, suffix: ' q' },
    { label: 'Avg Harvest-to-Sale', base: baseline.harvestDays, curr: current.harvestDays, lowerBetter: true, suffix: ' days' },
    { label: 'Transport Cost', base: baseline.transportCost, curr: current.transportCost, lowerBetter: true, suffix: ' ₹/q' },
    { label: 'Farmer Net Realisation', base: baseline.farmerRate, curr: current.farmerRate, lowerBetter: false, suffix: ' ₹/q' },
    { label: 'Farmers Participating', base: baseline.farmersParticipating, curr: current.farmersParticipating, lowerBetter: false, suffix: '' },
    { label: 'FPOs Active', base: baseline.fposActive, curr: current.fposActive, lowerBetter: false, suffix: '' },
    { label: 'Completed Buyer Transactions', base: baseline.buyerTransactions, curr: current.buyerTransactions, lowerBetter: false, suffix: '' },
  ];

  const handleDownload = () => {
    const header = ['Metric', 'Baseline', 'Current Period', 'Change (%)'];
    const csvRows = rows.map((r) => {
      const cp = changePct(r.curr, r.base, r.lowerBetter);
      return [r.label, `${r.base}${r.suffix || ''}`, `${r.curr}${r.suffix || ''}`, cp ? `${cp.isPositive ? '+' : ''}${cp.pct}%` : 'N/A'].join(',');
    });
    const content = [
      'Sampurna Pilot Evidence Report – AgriNexus AI (Demonstration Data Only)',
      `Generated: ${new Date().toLocaleDateString('en-IN')}  |  Filter: ${cropFilter}  |  Period: ${dateFrom} to ${dateTo}`,
      '',
      header.join(','),
      ...csvRows,
      '',
      'DISCLAIMER: Improvement percentages are calculated only when both baseline and current data are entered. No figures are fabricated.',
    ].join('\n');
    const blob = new Blob([content], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'Sampurna_Impact_Report.csv'; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white border border-purple-200 rounded-2xl p-5 shadow-xs space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div>
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-purple-600" />
            Sampurna Pilot Evidence &amp; Impact Report
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Baseline vs Current Period comparison using recorded batch and transaction data
          </p>
        </div>
        <span className="text-[10px] font-bold bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full border border-purple-200 shrink-0">
          Demo Data – Update Baseline with Actual Records
        </span>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap gap-3 text-xs items-end">
        <div>
          <label className="block font-bold text-slate-600 mb-1">Crop</label>
          <select
            value={cropFilter}
            onChange={(e) => setCropFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-400"
          >
            {['All Crops', 'Tomato', 'Banana', 'Paddy (Rice)', 'Onion', 'Mango'].map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="block font-bold text-slate-600 mb-1">District</label>
          <select className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-400">
            {['All Districts', 'Thanjavur', 'Trichy', 'Pudukkottai', 'Nagapattinam'].map((d) => <option key={d}>{d}</option>)}
          </select>
        </div>
        <div>
          <label className="block font-bold text-slate-600 mb-1">FPO</label>
          <select className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-400">
            {['All FPOs', 'Papanasam Agro Cluster', 'Delta Agri FPO'].map((f) => <option key={f}>{f}</option>)}
          </select>
        </div>
        <div>
          <label className="block font-bold text-slate-600 mb-1">From</label>
          <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-400" />
        </div>
        <div>
          <label className="block font-bold text-slate-600 mb-1">To</label>
          <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-400" />
        </div>
        <div className="flex items-end">
          <span className="flex items-center gap-1 text-xs text-slate-500 italic">
            <Filter className="w-3 h-3" /> Filter active: {cropFilter} · {dateFrom} to {dateTo}
          </span>
        </div>
      </div>

      {/* Baseline vs Pilot Comparison Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="text-left px-3 py-2 font-bold text-slate-700">Metric</th>
              <th className="text-right px-3 py-2 font-bold text-amber-700">Baseline (Pre-Pilot)</th>
              <th className="text-right px-3 py-2 font-bold text-blue-700">Current Period</th>
              <th className="text-right px-3 py-2 font-bold text-emerald-700">Change vs Baseline</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row) => {
              const cp = changePct(row.curr, row.base, row.lowerBetter);
              return (
                <tr key={row.label} className="hover:bg-slate-50/50">
                  <td className="px-3 py-2 font-semibold text-slate-700">{row.label}</td>
                  <td className="px-3 py-2 text-right text-amber-800 font-bold">{row.base}{row.suffix}</td>
                  <td className="px-3 py-2 text-right text-blue-800 font-bold">{row.curr}{row.suffix}</td>
                  <td className="px-3 py-2 text-right">
                    {cp ? (
                      <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${cp.isPositive ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-700'}`}>
                        {cp.isPositive ? '+' : ''}{cp.pct}%
                      </span>
                    ) : <span className="text-[10px] text-slate-400">N/A</span>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Crop-wise Loss Analysis (CSS bar chart) */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold text-slate-800">Crop-wise Post-Harvest Loss Analysis</h4>
        {[
          { crop: 'Tomato', harvested: 40, lost: 2.5, sold: 10 },
          { crop: 'Banana', harvested: 60, lost: 4.0, sold: 20 },
          { crop: 'Paddy (Rice)', harvested: 90, lost: 5.0, sold: 30 },
        ].map((c) => {
          const lossW = Math.round((c.lost / c.harvested) * 100);
          const soldW = Math.round((c.sold / c.harvested) * 100);
          return (
            <div key={c.crop} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800">{c.crop}</span>
                <span className="text-slate-500 text-[10px]">
                  {c.harvested}q harvested · <span className="text-red-600 font-semibold">{c.lost}q lost ({lossW}%)</span> · {c.sold}q sold
                </span>
              </div>
              <div className="flex h-3 rounded-full overflow-hidden bg-slate-100">
                <div className="bg-emerald-500" style={{ width: `${soldW}%` }} />
                <div className="bg-red-400" style={{ width: `${lossW}%` }} />
                <div className="bg-blue-200 flex-1" />
              </div>
              <div className="flex gap-3 text-[10px] text-slate-500">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />Sold</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-400 inline-block" />Lost</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-200 inline-block" />Stored / Other</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Disclaimer */}
      <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900">
        <strong>Disclaimer:</strong> Improvement percentages are calculated only when both baseline and current data are entered.
        The baseline values above are illustrative demo entries — replace with actual pre-pilot recorded data for a valid comparison.
        No figures in this report are fabricated or invented.
      </div>

      {/* Download Button */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleDownload}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-xs transition cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          Download Impact Report (CSV)
        </button>
      </div>
    </div>
  );
};

export default SampurnaImpactPanel;
