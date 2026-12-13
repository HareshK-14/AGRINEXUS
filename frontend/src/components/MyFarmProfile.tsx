import React, { useState } from 'react';
import {
  User,
  Phone,
  Sprout,
  CheckCircle2,
  FileText,
  Sparkles
} from './Icons';

interface MyFarmProfileProps {
  language: 'en' | 'ta';
  farmerName?: string;
  onNavigateTab?: (tab: string) => void;
}

interface PlotInfo {
  id: string;
  name: string;
  acreage: number;
  soilType: string;
  irrigationSource: string;
  currentCrop: string;
  shcStatus: 'Certified' | 'Needs Retest';
}

export const MyFarmProfile: React.FC<MyFarmProfileProps> = ({
  language,
  farmerName = 'Rajesh Kumar',
  onNavigateTab
}) => {
  // Profile State
  const [name, setName] = useState<string>(farmerName);
  const [phone, setPhone] = useState<string>('+91 98765 43210');
  const [district, setDistrict] = useState<string>('Thanjavur');
  const [block, setBlock] = useState<string>('Papanasam Taluk');
  const [village, setVillage] = useState<string>('Cauvery Delta Green Belt');
  const [totalAcreage, setTotalAcreage] = useState<number>(5.0);
  const [primaryCrop, setPrimaryCrop] = useState<string>('Paddy (Rice)');

  // Plots
  const [plots, setPlots] = useState<PlotInfo[]>([
    {
      id: 'p1',
      name: 'North Delta Field (Plot 1)',
      acreage: 2.0,
      soilType: 'Alluvial Clay Loam',
      irrigationSource: 'Canal (Cauvery Main Channel)',
      currentCrop: 'Samba Paddy (BPT-5204)',
      shcStatus: 'Certified'
    },
    {
      id: 'p2',
      name: 'South Riverbank Field (Plot 2)',
      acreage: 1.5,
      soilType: 'Sandy Loam',
      irrigationSource: 'Borewell with Solar Pump',
      currentCrop: 'Black Gram (VBN-8)',
      shcStatus: 'Certified'
    },
    {
      id: 'p3',
      name: 'Highland Garden Patch (Plot 3)',
      acreage: 1.5,
      soilType: 'Red Loam',
      irrigationSource: 'Drip Micro-irrigation',
      currentCrop: 'Turmeric (Erode Local)',
      shcStatus: 'Needs Retest'
    }
  ]);

  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsEditing(false);
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
    }, 3500);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-10">
      {/* 1. Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs relative">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-200 text-purple-700 flex items-center justify-center">
                <User className="w-5 h-5 text-purple-600" />
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                {language === 'ta' ? 'எனது பண்ணை விவரம்' : 'My Farm Profile'}
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mt-1">
              {language === 'ta'
                ? 'உங்கள் நில பரப்பளவு, மண் வகை, பாசன வசதி மற்றும் பதிவு செய்யப்பட்ட பண்ணை விவரங்களை நிர்வகிக்கவும்.'
                : 'Manage your verified farmer identity, agricultural land holdings, active cultivation plots, and soil health records.'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {onNavigateTab && (
              <button
                type="button"
                onClick={() => onNavigateTab('soil_analysis')}
                className="px-3.5 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-700 font-bold text-xs border border-teal-200 transition cursor-pointer"
              >
                {language === 'ta' ? 'மண் பரிசோதனை செய்க →' : 'Analyze Soil →'}
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsEditing(!isEditing)}
              className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition cursor-pointer"
            >
              {isEditing ? (language === 'ta' ? 'ரத்து செய்க' : 'Cancel Edit') : (language === 'ta' ? 'விவரங்களைத் திருத்து' : 'Edit Profile')}
            </button>
          </div>
        </div>
      </div>

      {/* 2. Success Banner */}
      {saveSuccess && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-semibold flex items-center gap-2.5 shadow-2xs">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>
            {language === 'ta'
              ? 'பண்ணை விவரங்கள் வெற்றிகரமாகப் புதுப்பிக்கப்பட்டன!'
              : 'Farm profile and holding records updated successfully!'}
          </span>
        </div>
      )}

      {/* 3. Main Profile & Plots Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Farmer Personal & Contact Information (5 Cols) */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
            <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <User className="w-4 h-4 text-blue-600" />
                <span>{language === 'ta' ? 'விவசாயி தகவல்' : 'Farmer Credentials'}</span>
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 font-bold text-[11px] border border-teal-200">
                Aadhaar e-KYC Verified
              </span>
            </div>

            {isEditing ? (
              <form onSubmit={handleSave} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {language === 'ta' ? 'விவசாயி பெயர்' : 'Full Name'}
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {language === 'ta' ? 'தொலைபேசி எண்' : 'Mobile Number'}
                  </label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {language === 'ta' ? 'மாவட்டம்' : 'District'}
                    </label>
                    <input
                      type="text"
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {language === 'ta' ? 'வட்டம் / தாலுகா' : 'Block / Taluk'}
                    </label>
                    <input
                      type="text"
                      value={block}
                      onChange={(e) => setBlock(e.target.value)}
                      className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {language === 'ta' ? 'கிராமம் / இருப்பிடம்' : 'Village / Location'}
                  </label>
                  <input
                    type="text"
                    value={village}
                    onChange={(e) => setVillage(e.target.value)}
                    className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {language === 'ta' ? 'மொத்த பரப்பு (ஏக்கர்)' : 'Total Farm Area (Acres)'}
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={totalAcreage}
                      onChange={(e) => setTotalAcreage(parseFloat(e.target.value) || 0)}
                      className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {language === 'ta' ? 'முதன்மை பயிர்' : 'Primary Crop'}
                    </label>
                    <input
                      type="text"
                      value={primaryCrop}
                      onChange={(e) => setPrimaryCrop(e.target.value)}
                      className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition cursor-pointer flex items-center justify-center gap-1.5 shadow-xs"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Save Changes</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-3.5 text-xs">
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center text-base font-black">
                    {name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">{name}</p>
                    <p className="text-slate-500 flex items-center gap-1 mt-0.5">
                      <Phone className="w-3 h-3 text-slate-400" />
                      <span>{phone}</span>
                    </p>
                  </div>
                </div>

                <div className="space-y-2 pt-1 divide-y divide-slate-100">
                  <div className="flex justify-between py-1.5">
                    <span className="text-slate-500">{language === 'ta' ? 'மாவட்டம்' : 'District'}:</span>
                    <span className="font-bold text-slate-800">{district}</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-slate-500">{language === 'ta' ? 'வட்டம் / தாலுகா' : 'Taluk / Block'}:</span>
                    <span className="font-bold text-slate-800">{block}</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-slate-500">{language === 'ta' ? 'கிராமம்' : 'Village'}:</span>
                    <span className="font-bold text-slate-800">{village}</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-slate-500">{language === 'ta' ? 'மொத்த பரப்பு' : 'Total Farm Area'}:</span>
                    <span className="font-black text-blue-700">{totalAcreage} Acres</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-slate-500">{language === 'ta' ? 'முதன்மை பயிர்' : 'Primary Crop'}:</span>
                    <span className="font-bold text-emerald-700">{primaryCrop}</span>
                  </div>
                </div>

                <div className="p-3 bg-blue-50/70 border border-blue-200 rounded-xl text-blue-900 space-y-1">
                  <p className="font-bold flex items-center gap-1.5 text-[11px]">
                    <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                    <span>TNAU KVK Extension Linked</span>
                  </p>
                  <p className="text-[11px] text-blue-700 leading-relaxed">
                    Soil health card #TN-THJ-2024-88419 is on file with the Thanjavur Krishi Vigyan Kendra.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Active Cultivation Plots (7 Cols) */}
        <div className="lg:col-span-7 space-y-5">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
            <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Sprout className="w-4 h-4 text-emerald-600" />
                  <span>{language === 'ta' ? 'பயிரிடப்படும் நிலப்பிரிவுகள்' : 'Active Cultivation Plots'}</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Individual parcels under management ({plots.length} registered plots)
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const newPlot: PlotInfo = {
                    id: `p${plots.length + 1}`,
                    name: `New Parcel (Plot ${plots.length + 1})`,
                    acreage: 1.0,
                    soilType: 'Clay Loam',
                    irrigationSource: 'Borewell',
                    currentCrop: 'Pulses',
                    shcStatus: 'Needs Retest'
                  };
                  setPlots([...plots, newPlot]);
                }}
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition cursor-pointer"
              >
                + Add Plot
              </button>
            </div>

            <div className="space-y-3">
              {plots.map((plot, index) => (
                <div
                  key={plot.id}
                  className="p-4 rounded-xl border border-slate-200 hover:border-blue-300 bg-slate-50/60 hover:bg-blue-50/20 transition space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 font-extrabold text-xs flex items-center justify-center">
                        {index + 1}
                      </span>
                      <h3 className="font-bold text-slate-900 text-sm">{plot.name}</h3>
                    </div>
                    <span className="font-black text-slate-900 text-xs bg-white px-2.5 py-1 rounded-lg border border-slate-200 shadow-2xs">
                      {plot.acreage} Acres
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                    <div>
                      <span className="text-slate-400">{language === 'ta' ? 'மண் வகை' : 'Soil Type'}: </span>
                      <strong className="text-slate-800">{plot.soilType}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400">{language === 'ta' ? 'பாசனம்' : 'Irrigation'}: </span>
                      <strong className="text-slate-800">{plot.irrigationSource}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400">{language === 'ta' ? 'நடப்பு பயிர்' : 'Current Crop'}: </span>
                      <strong className="text-emerald-700">{plot.currentCrop}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400">{language === 'ta' ? 'மண் அட்டை' : 'SHC Status'}: </span>
                      <span className={`font-bold px-1.5 py-0.5 rounded text-[10px] ${
                        plot.shcStatus === 'Certified'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {plot.shcStatus}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Soil Health Certification Dossier */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
              <FileText className="w-4 h-4 text-slate-600" />
              <span>Certified Soil Health Card (SHC) Archive</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-white rounded-xl border border-slate-200">
                <p className="text-[11px] text-slate-400 font-medium">Card Number</p>
                <p className="font-mono font-bold text-slate-800 mt-0.5">TN-THJ-2024-88419</p>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200">
                <p className="text-[11px] text-slate-400 font-medium">Issuing Testing Lab</p>
                <p className="font-bold text-slate-800 mt-0.5">TNAU Dept of Agronomy</p>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200">
                <p className="text-[11px] text-slate-400 font-medium">Cycle Status</p>
                <p className="font-bold text-teal-700 mt-0.5 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
                  <span>Valid for 2026-27</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyFarmProfile;
