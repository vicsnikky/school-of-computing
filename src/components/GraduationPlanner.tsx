import { useState } from 'react';
import { motion } from 'motion/react';
import { GraduationCap, CheckCircle2, AlertCircle, Sparkles, BookOpen, UserCheck, BarChart2 } from 'lucide-react';
import { GRADUATION_REQUIREMENTS } from '../data';

export default function GraduationPlanner() {
  const [entryLevel, setEntryLevel] = useState<'UTME' | 'Direct Entry'>('UTME');
  const [units, setUnits] = useState<number>(105);
  const [cgpa, setCgpa] = useState<number>(2.85);
  const [passedCore, setPassedCore] = useState<boolean>(true);
  const [worthyCharacter, setWorthyCharacter] = useState<boolean>(true);

  // Targets
  const targetUnits = entryLevel === 'UTME' ? 120 : 90;
  const targetCgpa = 1.00;

  // Checks
  const hasPassedUnits = units >= targetUnits;
  const hasPassedCgpa = cgpa >= targetCgpa && cgpa <= 5.00;
  const isEligible = hasPassedUnits && hasPassedCgpa && passedCore && worthyCharacter;

  // Percentages for visualization
  const unitPercentage = Math.min((units / targetUnits) * 100, 100);
  const cgpaPercentage = Math.min((cgpa / 4.0) * 100, 100); // 4.0 scale or 5.0 scale reference

  return (
    <div id="graduation-planner-container" className="bg-white rounded-xl shadow-md border border-slate-100 overflow-hidden">
      {/* Banner */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-950 p-6 text-white relative">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <GraduationCap className="w-24 h-24" />
        </div>
        <div className="relative z-10">
          <span className="text-[10px] uppercase font-bold tracking-widest text-amber-400 bg-amber-950/40 px-2 py-1 rounded">
            Interactive Eligibility Tool
          </span>
          <h3 className="text-xl font-bold mt-2 font-sans">AI Graduation standing & Planner</h3>
          <p className="text-sm text-slate-300 mt-1">
            Simulate your academic standing to check eligibility for the award of Bachelor of Science in Artificial Intelligence.
          </p>
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Form Simulator */}
        <div className="lg:col-span-7 space-y-6">
          <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wide flex items-center gap-1.5 border-b border-slate-100 pb-2">
            <BarChart2 className="w-4 h-4 text-indigo-600" />
            Academic Parameters
          </h4>

          {/* Entry Level Toggle */}
          <div>
            <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider block mb-2">
              Admission Stream
            </label>
            <div className="grid grid-cols-2 gap-3 bg-slate-100 p-1.5 rounded-xl border border-slate-200">
              <button
                type="button"
                id="select-utme"
                onClick={() => {
                  setEntryLevel('UTME');
                  if (units > 120) setUnits(100);
                }}
                className={`py-2 px-4 rounded-lg text-xs font-bold transition-all ${
                  entryLevel === 'UTME'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                UTME Entry (100 Level)
              </button>
              <button
                type="button"
                id="select-direct-entry"
                onClick={() => {
                  setEntryLevel('Direct Entry');
                  if (units > 90) setUnits(80);
                }}
                className={`py-2 px-4 rounded-lg text-xs font-bold transition-all ${
                  entryLevel === 'Direct Entry'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Direct Entry (200 Level)
              </button>
            </div>
          </div>

          {/* Numeric parameters */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider block mb-2 flex justify-between">
                <span>Units Accumulated</span>
                <span className="font-bold text-indigo-700 font-mono">{units} / {targetUnits}</span>
              </label>
              <input
                type="range"
                min="0"
                max={entryLevel === 'UTME' ? "150" : "120"}
                value={units}
                onChange={(e) => setUnits(Number(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-mono">
                <span>0 units</span>
                <span>Req: {targetUnits} units</span>
                <span>Max</span>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider block mb-2 flex justify-between">
                <span>Current CGPA</span>
                <span className="font-bold text-indigo-700 font-mono">{cgpa.toFixed(2)} / 5.00</span>
              </label>
              <input
                type="range"
                min="0"
                max="5"
                step="0.05"
                value={cgpa}
                onChange={(e) => setCgpa(Number(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-mono">
                <span>0.00</span>
                <span>Req: {targetCgpa.toFixed(2)}</span>
                <span>5.00 CGPA</span>
              </div>
            </div>
          </div>

          {/* Checkbox parameters */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-3">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-1">
              Character & Course Requirements
            </span>

            <label className="flex items-start gap-3 cursor-pointer p-1">
              <input
                type="checkbox"
                checked={passedCore}
                onChange={(e) => setPassedCore(e.target.checked)}
                className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 mt-0.5 accent-indigo-600"
              />
              <div className="text-xs">
                <span className="font-bold text-slate-700 block">Passed All Required Courses</span>
                <span className="text-slate-500 text-[11px]">Includes Core, Faculty, General Studies, SIWES, and Seminar.</span>
              </div>
            </label>

            <label className="flex items-start gap-3 cursor-pointer p-1 border-t border-slate-200 pt-3">
              <input
                type="checkbox"
                checked={worthyCharacter}
                onChange={(e) => setWorthyCharacter(e.target.checked)}
                className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 mt-0.5 accent-indigo-600"
              />
              <div className="text-xs">
                <span className="font-bold text-slate-700 block">Found Worthy in Character</span>
                <span className="text-slate-500 text-[11px]">Approved disciplinary clearance throughout studentship.</span>
              </div>
            </label>
          </div>
        </div>

        {/* Right Column: Dynamic Status & Progress Check */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-slate-50 rounded-xl p-6 border border-slate-100">
          <div>
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">
              Graduation Status Report
            </h4>

            {/* Overall Verdict Banner */}
            {isEligible ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-emerald-800 flex items-start gap-3 shadow-sm mb-6">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-bold text-sm">Eligible for Graduation!</h5>
                  <p className="text-xs text-emerald-700 mt-0.5 leading-relaxed">
                    Outstanding! You have satisfied all academic and character metrics required for the Bachelor of Science in AI.
                  </p>
                </div>
              </div>
            ) : (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-amber-800 flex items-start gap-3 shadow-sm mb-6">
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-bold text-sm">Requirements Incomplete</h5>
                  <p className="text-xs text-amber-700 mt-0.5 leading-relaxed">
                    You do not yet meet the graduation guidelines. Check the details below to complete your path.
                  </p>
                </div>
              </div>
            )}

            {/* Checklist break down */}
            <div className="space-y-4">
              {/* Units */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-700 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
                    Accumulated Course Units
                  </span>
                  <span className={`font-mono text-[11px] font-bold ${hasPassedUnits ? 'text-emerald-600' : 'text-amber-600'}`}>
                    {units} / {targetUnits}
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${hasPassedUnits ? 'bg-emerald-500' : 'bg-amber-500'}`}
                    style={{ width: `${unitPercentage}%` }}
                  />
                </div>
              </div>

              {/* CGPA */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-700 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                    CGPA Target (Min 1.00)
                  </span>
                  <span className={`font-mono text-[11px] font-bold ${hasPassedCgpa ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {cgpa.toFixed(2)} GPA
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${hasPassedCgpa ? 'bg-emerald-500' : 'bg-rose-500'}`}
                    style={{ width: `${cgpaPercentage}%` }}
                  />
                </div>
              </div>

              {/* Status Checklist items */}
              <div className="space-y-2 border-t border-slate-200 pt-4 mt-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-600">Core courses, SIWES, & Seminar status</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    passedCore ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-500'
                  }`}>
                    {passedCore ? 'PASSED ALL' : 'PENDING'}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-600">Worthy in character standing</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    worthyCharacter ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-500'
                  }`}>
                    {worthyCharacter ? 'APPROVED' : 'HOLD'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-200 pt-4 text-[10px] text-slate-400 italic">
            * Minimum requirements conform to standard Nigerian university curriculum regulations under the TASUED Senate and Departmental Council approvals.
          </div>
        </div>
      </div>

      {/* Accordion detail list */}
      <div className="bg-slate-50 border-t border-slate-100 p-6">
        <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-3">
          University Curriculum Directives
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {GRADUATION_REQUIREMENTS.map((group, idx) => (
            <div key={idx} className="bg-white p-3 rounded-lg border border-slate-100 text-xs shadow-sm">
              <h5 className="font-bold text-indigo-900 border-b border-indigo-50 pb-1.5 mb-2 uppercase text-[10px]">
                {group.title}
              </h5>
              <ul className="space-y-1.5 text-slate-600">
                {group.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-1">
                    <span className="text-amber-500 mt-0.5 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
