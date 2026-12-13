import React, { useState } from 'react';
import {
  Calendar,
  Check,
  Plus,
  Filter,
  Download
} from './Icons';

interface FarmActionPlannerProps {
  language: 'en' | 'ta';
  farmerName?: string;
}

interface FarmTask {
  id: string;
  task_title: string;
  tamil_title: string;
  category: 'Field Prep' | 'Sowing' | 'Nutrition' | 'Pest Scouting' | 'Harvest';
  days_after_sowing: number;
  planned_date: string;
  reason: string;
  status: 'COMPLETED' | 'PENDING' | 'SKIPPED';
  farmer_notes?: string;
}

export const FarmActionPlanner: React.FC<FarmActionPlannerProps> = ({ language }) => {
  const [selectedCrop, setSelectedCrop] = useState<string>('Paddy (CR 1009 Sub-1)');
  const [sowingDate, setSowingDate] = useState<string>('2026-09-20');
  const [district, setDistrict] = useState<string>('Thanjavur');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');

  // Tasks List
  const [tasks, setTasks] = useState<FarmTask[]>([
    {
      id: 'TASK-1',
      task_title: 'Main Field Puddling & Basal DAP/Potash Application',
      tamil_title: 'நில உழவு & அடி உரம் (டி.ஏ.பி + பொட்டாஷ்) இடுதல்',
      category: 'Field Prep',
      days_after_sowing: -1,
      planned_date: '2026-09-19',
      reason: 'Puddle soil thoroughly. Apply basal dose: 1 bag DAP (18:46:0), 25 kg Potash, and 500g Zinc-EDTA per acre.',
      status: 'COMPLETED',
      farmer_notes: 'Puddling done with tractor rotavator. Applied 1 bag DAP basal.'
    },
    {
      id: 'TASK-2',
      task_title: 'Transplanting / SRI Line Planting',
      tamil_title: 'நாற்று நடுதல் (செம்மை நெல் சாகுபடி)',
      category: 'Sowing',
      days_after_sowing: 0,
      planned_date: '2026-09-20',
      reason: 'Transplant 14-day-old CR 1009 Sub-1 seedlings at 25x25 cm spacing for optimal delta tillering.',
      status: 'COMPLETED',
      farmer_notes: 'Completed with 8 farm laborers. Healthy green stand.'
    },
    {
      id: 'TASK-3',
      task_title: 'Active Tillering First Top-Dress & AWD Check',
      tamil_title: 'முதல் மேலுரம் (யூரியா) & நீர் மேலாண்மை',
      category: 'Nutrition',
      days_after_sowing: 25,
      planned_date: '2026-10-15',
      reason: 'Apply 1 bag Neem-Coated Urea (45 kg) per acre. Implement Alternate Wetting & Drying (AWD) to strengthen root aeration.',
      status: 'COMPLETED',
      farmer_notes: 'Applied urea before rain shower. Tillering count 18-20 per hill.'
    },
    {
      id: 'TASK-4',
      task_title: 'Sheath Blight & Stem Borer Scouting',
      tamil_title: 'தண்டு துளைப்பான் & உறை அழுகல் ஆய்வு',
      category: 'Pest Scouting',
      days_after_sowing: 45,
      planned_date: '2026-11-04',
      reason: 'Check for dead hearts or leaf sheath lesions. Spray Pseudomonas fluorescens @ 2.5 g/L if humidity is >85%.',
      status: 'PENDING',
      farmer_notes: ''
    },
    {
      id: 'TASK-5',
      task_title: 'Panicle Initiation Second Top-Dress',
      tamil_title: 'கதிர் உருவாகும் தருணத்தில் இரண்டாம் மேலுரம்',
      category: 'Nutrition',
      days_after_sowing: 70,
      planned_date: '2026-11-29',
      reason: 'Apply remaining 25 kg Neem Coated Urea + 15 kg Potash per acre to ensure full grain filling and prevent lodging.',
      status: 'PENDING',
      farmer_notes: ''
    },
    {
      id: 'TASK-6',
      task_title: 'Pre-Harvest Drainage & DPC Procurement Booking',
      tamil_title: 'நீர் வடித்தல் & கொள்முதல் நிலைய முன்பதிவு',
      category: 'Harvest',
      days_after_sowing: 125,
      planned_date: '2027-01-23',
      reason: 'Drain standing water 10 days before harvest to hasten uniform grain ripening. Pre-register on TN e-DPC portal.',
      status: 'PENDING',
      farmer_notes: ''
    },
    {
      id: 'TASK-7',
      task_title: 'Combine Harvester Operation & Threshing',
      tamil_title: 'இயந்திர அறுவடை & களம் சேர்த்தல்',
      category: 'Harvest',
      days_after_sowing: 140,
      planned_date: '2027-02-07',
      reason: 'Harvest at 18-20% grain moisture. Bag grain immediately into standard 60 kg gunny bags for Mandi/DPC sale.',
      status: 'PENDING',
      farmer_notes: ''
    }
  ]);

  // New Custom Task Modal State
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [newTitle, setNewTitle] = useState<string>('');
  const [newCategory, setNewCategory] = useState<'Field Prep' | 'Sowing' | 'Nutrition' | 'Pest Scouting' | 'Harvest'>('Nutrition');
  const [newDate, setNewDate] = useState<string>('2026-11-10');
  const [newReason, setNewReason] = useState<string>('');

  const handleReloadCalendar = async () => {
    try {
      const res = await fetch(
        `/api/agri-vision/action-calendar?crop=${encodeURIComponent(selectedCrop)}&sowing_date=${sowingDate}&district=${district}`
      );
      if (res.ok) {
        const json = await res.json();
        if (json.data && json.data.tasks) {
          const apiTasks: FarmTask[] = json.data.tasks.map((t: any, i: number) => ({
            id: `API-TASK-${i}`,
            task_title: t.task_title,
            tamil_title: t.tamil_title,
            category: t.category,
            days_after_sowing: t.days_after_sowing,
            planned_date: t.planned_date,
            reason: t.reason,
            status: t.status || 'PENDING',
            farmer_notes: ''
          }));
          setTasks(apiTasks);
        }
      }
    } catch {
      console.warn('Action calendar API fallback active');
    }
  };

  const handleToggleStatus = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          const nextStatus = t.status === 'COMPLETED' ? 'PENDING' : 'COMPLETED';
          return { ...t, status: nextStatus };
        }
        return t;
      })
    );
  };

  const handleAddCustomTask = () => {
    if (!newTitle) return;
    const diffDays = Math.max(
      0,
      Math.floor((new Date(newDate).getTime() - new Date(sowingDate).getTime()) / (1000 * 3600 * 24))
    );

    const customTask: FarmTask = {
      id: `CUSTOM-${Date.now().toString().slice(-4)}`,
      task_title: newTitle,
      tamil_title: newTitle,
      category: newCategory,
      days_after_sowing: diffDays,
      planned_date: newDate,
      reason: newReason || 'Farmer-scheduled farm activity.',
      status: 'PENDING',
      farmer_notes: ''
    };

    setTasks((prev) => [...prev, customTask]);
    setShowAddModal(false);
    setNewTitle('');
    setNewReason('');
  };

  const filteredTasks = tasks.filter((t) => {
    if (categoryFilter === 'ALL') return true;
    return t.category === categoryFilter;
  });

  const completedCount = tasks.filter((t) => t.status === 'COMPLETED').length;
  const progressPct = Math.round((completedCount / tasks.length) * 100);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-blue-50 to-teal-50 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center font-bold shadow-xs">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                  {language === 'ta' ? 'தனிப்பயனாக்கப்பட்ட பண்ணை செயல் காலண்டர்' : 'Personalised Farm Action Planner'}
                </h1>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200 font-mono font-bold">
                  TNAU CPG 2026
                </span>
              </div>
              <p className="text-xs md:text-sm text-slate-500 mt-0.5">
                {language === 'ta'
                  ? 'விதைப்பு முதல் அறுவடை வரை வேளாண் பல்கலைக்கழக வழிகாட்டுதலின்படி வடிவமைக்கப்பட்ட பணிகளின் காலவரிசை.'
                  : 'Stage-by-stage agronomic activity schedule with task tracking, nutrient timings, and harvest reminders.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 text-xs font-semibold transition cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-slate-500" />
              <span>Print Schedule</span>
            </button>
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white text-xs font-bold shadow-sm transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Custom Task</span>
            </button>
          </div>
        </div>
      </div>

      {/* Farm Config Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div>
          <label className="block text-slate-600 mb-1 font-semibold">Crop Calendar Rule</label>
          <select
            value={selectedCrop}
            onChange={(e) => {
              setSelectedCrop(e.target.value);
              handleReloadCalendar();
            }}
            className="agri-select w-full py-2 px-3 text-xs"
          >
            <option value="Paddy (CR 1009 Sub-1)">Paddy (CR 1009 Sub-1 - 140 Days Samba)</option>
            <option value="Black Gram (TNAU VBN 8)">Black Gram (TNAU VBN 8 - 65 Days Rice Fallow)</option>
            <option value="Maize (TNAU CO 6)">Maize (TNAU CO 6 - 105 Days)</option>
          </select>
        </div>

        <div>
          <label className="block text-slate-600 mb-1 font-semibold">Sowing Date</label>
          <input
            type="date"
            value={sowingDate}
            onChange={(e) => {
              setSowingDate(e.target.value);
              handleReloadCalendar();
            }}
            className="agri-input w-full py-2 px-3 text-xs font-mono"
          />
        </div>

        <div>
          <label className="block text-slate-600 mb-1 font-semibold">Agro-Climatic Zone</label>
          <select
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            className="agri-select w-full py-2 px-3 text-xs"
          >
            <option value="Thanjavur">Thanjavur (Cauvery Delta Zone)</option>
            <option value="Tiruvarur">Tiruvarur (Heavy Alluvial Delta)</option>
            <option value="Cuddalore">Cuddalore (North Eastern Zone)</option>
          </select>
        </div>
      </div>

      {/* Progress & Category Filter Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Progress Tracker */}
        <div className="space-y-1.5 sm:max-w-xs w-full">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 font-medium">Milestone Completion:</span>
            <span className="font-bold text-blue-600 font-mono">{progressPct}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
            <div
              style={{ width: `${progressPct}%` }}
              className="h-full bg-gradient-to-r from-blue-600 to-teal-500 transition-all duration-500 rounded-full"
            ></div>
          </div>
          <span className="text-[11px] text-slate-400">
            {completedCount} of {tasks.length} critical tasks completed
          </span>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-slate-400 mr-1 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" />
            Filter:
          </span>
          {['ALL', 'Field Prep', 'Sowing', 'Nutrition', 'Pest Scouting', 'Harvest'].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                categoryFilter === cat
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Task List Cards */}
      <div className="space-y-3">
        {filteredTasks.map((t) => {
          const isDone = t.status === 'COMPLETED';
          return (
            <div
              key={t.id}
              className={`p-5 rounded-2xl border transition flex flex-col sm:flex-row sm:items-start justify-between gap-4 shadow-xs ${
                isDone
                  ? 'bg-slate-50/70 border-slate-200'
                  : 'bg-white border-slate-200 hover:border-blue-300'
              }`}
            >
              {/* Checkbox & Details */}
              <div className="flex items-start gap-3.5">
                <button
                  type="button"
                  onClick={() => handleToggleStatus(t.id)}
                  className={`mt-1 w-6 h-6 rounded-lg flex items-center justify-center transition cursor-pointer border ${
                    isDone
                      ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                      : 'bg-white border-slate-300 text-transparent hover:border-blue-500'
                  }`}
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                </button>

                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3
                      className={`text-sm font-bold transition ${
                        isDone ? 'line-through text-slate-400' : 'text-slate-900'
                      }`}
                    >
                      {t.task_title}
                    </h3>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold ${
                        t.category === 'Harvest'
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : t.category === 'Pest Scouting'
                          ? 'bg-rose-50 text-rose-700 border border-rose-200'
                          : 'bg-blue-50 text-blue-700 border border-blue-200'
                      }`}
                    >
                      {t.category}
                    </span>
                  </div>

                  <p className="text-[11px] text-teal-700 font-medium">{t.tamil_title}</p>
                  <p className="text-xs text-slate-600 leading-relaxed pt-1">{t.reason}</p>

                  {t.farmer_notes && (
                    <p className="text-[11px] text-blue-800 bg-blue-50/60 p-2 rounded-lg border border-blue-100 italic mt-2">
                      Farmer Log: "{t.farmer_notes}"
                    </p>
                  )}
                </div>
              </div>

              {/* Date & DAS Tag */}
              <div className="flex sm:flex-col items-center sm:items-end justify-between border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-100 pl-9 sm:pl-0 flex-shrink-0 text-right">
                <div className="text-xs font-mono">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Planned Date</span>
                  <span className="font-bold text-slate-900">{t.planned_date}</span>
                </div>
                <span className="text-[11px] font-mono text-blue-700 font-bold px-2 py-0.5 rounded-full bg-blue-50 border border-blue-200 mt-1">
                  {t.days_after_sowing < 0 ? 'Day -1 (Pre-Sowing)' : `Day ${t.days_after_sowing} (DAS)`}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Custom Task Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full p-6 space-y-4 border border-slate-200 rounded-2xl shadow-2xl animate-scaleUp">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Add Custom Farm Task</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-700 text-sm p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-600 font-semibold mb-1">Task Title</label>
                <input
                  type="text"
                  placeholder="e.g. Clean field irrigation channels, install pheromone traps..."
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="agri-input w-full py-2 px-3 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-600 font-semibold mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e: any) => setNewCategory(e.target.value)}
                    className="agri-select w-full py-2 px-3 text-xs"
                  >
                    <option value="Field Prep">Field Prep</option>
                    <option value="Sowing">Sowing</option>
                    <option value="Nutrition">Nutrition</option>
                    <option value="Pest Scouting">Pest Scouting</option>
                    <option value="Harvest">Harvest</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-600 font-semibold mb-1">Planned Date</label>
                  <input
                    type="date"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="agri-input w-full py-2 px-3 text-xs font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-600 font-semibold mb-1">Agronomic Reason / Guidance</label>
                <textarea
                  rows={2}
                  placeholder="Why is this task needed on this plot?"
                  value={newReason}
                  onChange={(e) => setNewReason(e.target.value)}
                  className="agri-input w-full py-2 px-3 text-xs"
                ></textarea>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleAddCustomTask}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white text-xs font-bold shadow-sm cursor-pointer"
              >
                Save Task to Calendar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FarmActionPlanner;
