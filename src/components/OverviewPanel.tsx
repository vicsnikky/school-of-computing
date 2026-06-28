import { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, HelpCircle, Check, ShieldAlert, Award, FileText, ArrowRight, UserPlus } from 'lucide-react';
import { ADMISSION_REQUIREMENTS, PROGRAMME_DURATION } from '../data';

export default function OverviewPanel() {
  const [testStream, setTestStream] = useState<'4-Year' | '3-Year'>('4-Year');
  const [showApplyInfo, setShowApplyInfo] = useState(false);
  
  // 4-year state
  const [utmeScore, setUtmeScore] = useState<string>('240');
  const [sscCount, setSscCount] = useState<number>(5);
  const [hasCoreSsc, setHasCoreSsc] = useState<boolean>(true);
  const [sittings, setSittings] = useState<number>(1);

  // 3-year state
  const [diplomaCredit, setDiplomaCredit] = useState<boolean>(true);
  const [deSscCount, setDeSscCount] = useState<number>(5);
  const [hasDeCoreSsc, setHasDeCoreSsc] = useState<boolean>(true);

  // Admissions check
  const utmeEligible = Number(utmeScore) >= 180 && sscCount >= 5 && hasCoreSsc && sittings <= 2;
  const deEligible = diplomaCredit && deSscCount >= 5 && hasDeCoreSsc;

  return (
    <div id="overview-panel-container" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Welcome & Syllabus overview (Left Side) */}
      <div className="lg:col-span-7 space-y-6">
        <div className="bg-white rounded-xl shadow-md border border-slate-100 p-6">
          <div className="flex items-center gap-2 text-indigo-800 font-bold text-xs uppercase tracking-wider mb-2">
            <BookOpen className="w-4 h-4 text-amber-500" />
            B.Sc. in Artificial Intelligence
          </div>
          <h3 className="text-xl font-bold text-slate-800 tracking-tight">Programme Overview</h3>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            The Bachelor of Science in Artificial Intelligence degree is a comprehensive programme designed to equip future tech leaders with critical skills in Machine Learning, Intelligent Systems, Neural Network Applications, Data Engineering, and Robotics. 
          </p>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            Students go through a rigorous curriculum that bridges traditional computer science foundations with state-of-the-art AI design. Practical training includes the Students Industrial Work Experience Scheme (SIWES), research seminars, and an intensive final-year project overseen by highly specialized international faculty.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
            <div className="border border-slate-150 rounded-xl p-4 bg-slate-50">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">UTME Program Duration</span>
              <p className="text-sm font-bold text-slate-800 mt-1">{PROGRAMME_DURATION.utme.years} Academic Sessions</p>
              <p className="text-xs text-slate-500 mt-0.5">{PROGRAMME_DURATION.utme.description}</p>
            </div>
            <div className="border border-slate-150 rounded-xl p-4 bg-slate-50">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Direct Entry Duration</span>
              <p className="text-sm font-bold text-slate-800 mt-1">{PROGRAMME_DURATION.directEntry.years} Academic Sessions</p>
              <p className="text-xs text-slate-500 mt-0.5">{PROGRAMME_DURATION.directEntry.description}</p>
            </div>
          </div>
        </div>

        {/* Detailed Admission Criteria lists */}
        <div className="space-y-4">
          <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider border-b border-slate-100 pb-2">
            Formal Admission requirements
          </h4>
          
          {ADMISSION_REQUIREMENTS.map((stream, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-md border border-slate-100 p-5">
              <h5 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                {stream.programme}
              </h5>
              <p className="text-xs text-slate-500 mt-1 italic">{stream.description}</p>
              <ul className="mt-3.5 space-y-2.5">
                {stream.requirements.map((req, rIdx) => (
                  <li key={rIdx} className="flex items-start gap-2 text-xs text-slate-600">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Quick admission tool (Right Side) */}
      <div className="lg:col-span-5">
        <div className="bg-white rounded-xl shadow-md border border-slate-100 p-6 sticky top-6">
          <div className="flex items-center gap-1.5 text-amber-600 font-bold text-xs uppercase tracking-wider mb-2">
            <UserPlus className="w-4 h-4" />
            Admissions check
          </div>
          <h3 className="text-lg font-bold text-slate-800">Do You Qualify?</h3>
          <p className="text-xs text-slate-500 mt-1">
            Toggle your credentials below to test eligibility for the B.Sc. Artificial Intelligence.
          </p>

          {/* Toggle Checker streams */}
          <div className="grid grid-cols-2 gap-2 bg-slate-50 border border-slate-150 p-1 rounded-lg mt-4 mb-5">
            <button
              id="switch-check-utme"
              onClick={() => setTestStream('4-Year')}
              className={`py-1.5 px-3 rounded text-xs font-bold transition-all ${
                testStream === '4-Year' ? 'bg-indigo-900 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              4-Year UTME
            </button>
            <button
              id="switch-check-de"
              onClick={() => setTestStream('3-Year')}
              className={`py-1.5 px-3 rounded text-xs font-bold transition-all ${
                testStream === '3-Year' ? 'bg-indigo-900 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              3-Year Direct Entry
            </button>
          </div>

          {/* 4-Year UTME Form options */}
          {testStream === '4-Year' ? (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">
                  UTME Score Target (Min 180 suggested)
                </label>
                <input
                  type="number"
                  value={utmeScore}
                  onChange={(e) => setUtmeScore(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-1.5 text-xs focus:ring-1 focus:ring-indigo-500 outline-none"
                  placeholder="Enter score"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">
                  SSC Credits passes obtained
                </label>
                <select
                  value={sscCount}
                  onChange={(e) => setSscCount(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-1.5 text-xs focus:ring-1 focus:ring-indigo-500 outline-none"
                >
                  <option value="3">3 Passes</option>
                  <option value="4">4 Passes</option>
                  <option value="5">5 Passes (Required)</option>
                  <option value="6">6 Passes</option>
                  <option value="7">7+ Passes</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">
                  Sittings (Max 2 allowed)
                </label>
                <select
                  value={sittings}
                  onChange={(e) => setSittings(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-1.5 text-xs focus:ring-1 focus:ring-indigo-500 outline-none"
                >
                  <option value="1">1 Sitting</option>
                  <option value="2">2 Sittings (Max)</option>
                  <option value="3">3 Sittings</option>
                </select>
              </div>

              <div className="bg-slate-50 p-2.5 rounded border border-slate-100 space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasCoreSsc}
                    onChange={(e) => setHasCoreSsc(e.target.checked)}
                    className="w-4 h-4 rounded text-indigo-600 border-slate-300 accent-indigo-600"
                  />
                  <span className="text-xs text-slate-700 font-medium">Includes English, Math, and Physics credits</span>
                </label>
              </div>
            </div>
          ) : (
            /* 3-Year Direct Entry Form options */
            <div className="space-y-4">
              <div className="bg-slate-50 p-3 rounded border border-slate-100 space-y-2.5">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={diplomaCredit}
                    onChange={(e) => setDiplomaCredit(e.target.checked)}
                    className="w-4 h-4 rounded text-indigo-600 border-slate-300 mt-0.5 accent-indigo-600"
                  />
                  <div className="text-xs text-slate-700">
                    <span className="font-bold block">Credit in ND / NCE</span>
                    <span className="text-slate-500 text-[11px]">Minimum of a credit grade pass at University or College.</span>
                  </div>
                </label>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">
                  SSC Credits passes in relevant sciences
                </label>
                <select
                  value={deSscCount}
                  onChange={(e) => setDeSscCount(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-1.5 text-xs focus:ring-1 focus:ring-indigo-500 outline-none"
                >
                  <option value="3">3 Passes</option>
                  <option value="4">4 Passes</option>
                  <option value="5">5 Passes (Required)</option>
                  <option value="6">6 Passes</option>
                  <option value="7">7+ Passes</option>
                </select>
              </div>

              <div className="bg-slate-50 p-2.5 rounded border border-slate-100 space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasDeCoreSsc}
                    onChange={(e) => setHasDeCoreSsc(e.target.checked)}
                    className="w-4 h-4 rounded text-indigo-600 border-slate-300 accent-indigo-600"
                  />
                  <span className="text-xs text-slate-700 font-medium">Includes English, Math, and Physics passes</span>
                </label>
              </div>
            </div>
          )}

          {/* Verdict Box */}
          <div className="mt-6 border-t border-slate-100 pt-5">
            {testStream === '4-Year' ? (
              utmeEligible ? (
                <div className="bg-emerald-50 border border-emerald-100 text-emerald-800 rounded p-3 text-xs flex items-start gap-2">
                  <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center text-white text-[10px] font-bold mt-0.5 shrink-0">✓</div>
                  <div>
                    <span className="font-bold block">Admission Qualified!</span>
                    <span>You meet the initial baseline requirements for the 4-year UTME stream. Admission is subject to vacancy limits.</span>
                  </div>
                </div>
              ) : (
                <div className="bg-rose-50 border border-rose-100 text-rose-800 rounded p-3 text-xs flex items-start gap-2">
                  <ShieldAlert className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block">Does Not Meet Baseline</span>
                    <span>
                      Please check that your UTME is ≥ 180, you have ≥ 5 SSC credits including core classes (English, Math, Physics), and in ≤ 2 sittings.
                    </span>
                  </div>
                </div>
              )
            ) : (
              deEligible ? (
                <div className="bg-emerald-50 border border-emerald-100 text-emerald-800 rounded p-3 text-xs flex items-start gap-2">
                  <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center text-white text-[10px] font-bold mt-0.5 shrink-0">✓</div>
                  <div>
                    <span className="font-bold block">Direct Entry Qualified!</span>
                    <span>You meet the baseline. Your ND/NCE academic transcripts must be submitted officially for review.</span>
                  </div>
                </div>
              ) : (
                <div className="bg-rose-50 border border-rose-100 text-rose-800 rounded p-3 text-xs flex items-start gap-2">
                  <ShieldAlert className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block">Requirements Outstanding</span>
                    <span>
                      Direct Entry requires at least a credit at Diploma/NCE level, and 5 SSC passes in sciences including English, Math, and Physics.
                    </span>
                  </div>
                </div>
              )
            )}
          </div>

          <div className="mt-5 space-y-3 text-center">
            <button
              id="apply-portal-btn"
              onClick={() => setShowApplyInfo(!showApplyInfo)}
              className="w-full bg-indigo-900 hover:bg-indigo-950 text-white font-bold text-xs py-2.5 px-4 rounded transition-colors flex items-center justify-center gap-1.5 shadow"
            >
              <FileText className="w-4 h-4 text-amber-400" />
              Apply via Admissions Portal
              <ArrowRight className={`w-3.5 h-3.5 transition-transform ${showApplyInfo ? 'rotate-90' : ''}`} />
            </button>

            {showApplyInfo && (
              <motion.div 
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-50 border border-slate-200 text-slate-700 rounded p-4 text-left text-xs space-y-2 mt-2"
              >
                <div className="font-bold text-slate-800">TASUED Admissions Procedure:</div>
                <p className="leading-relaxed">
                  Admission process is fully offline and centralized. Please proceed with your credentials (UTME/Direct Entry transcripts) to the official Tai Solarin Federal University of Education registry or admission portal.
                </p>
                <p className="leading-relaxed text-[11px] text-slate-500 italic">
                  * Verify your course combination carefully to avoid registration delays.
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
