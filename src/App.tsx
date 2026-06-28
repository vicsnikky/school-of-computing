import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  Award,
  Users,
  GraduationCap,
  School,
  MessageSquare,
  Calendar,
  Clock,
  Filter,
  X,
  ChevronRight,
  BookOpen,
  Info
} from 'lucide-react';
import { ACADEMIC_STAFF } from './data';
import { StaffMember } from './types';
import StaffCard from './components/StaffCard';
import GraduationPlanner from './components/GraduationPlanner';
import OverviewPanel from './components/OverviewPanel';

export default function App() {
  const [activeTab, setActiveTab] = useState<'overview' | 'planner' | 'staff'>('overview');
  
  // Search and Filter States for Staff Directory
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRank, setSelectedRank] = useState('All');
  const [selectedSpec, setSelectedSpec] = useState('All');
  const [selectedType, setSelectedType] = useState('All');

  // Interactive Inquiry Modal/Form State
  const [inquiryStaff, setInquiryStaff] = useState<StaffMember | null>(null);
  const [inquiryType, setInquiryType] = useState('General Program Inquiry');
  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [studentMessage, setStudentMessage] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Available Ranks for filter
  const ranks = useMemo(() => {
    const list = new Set<string>();
    ACADEMIC_STAFF.forEach(s => {
      // Normalise rank groups slightly for cleaner filtering
      if (s.rank.includes('Professor') || s.rank.includes('HOD')) {
        list.add('Professors & HOD');
      } else if (s.rank.includes('Senior Lecturer') || s.rank === 'SL') {
        list.add('Senior Lecturers');
      } else if (s.rank.includes('Lecturer I') || s.rank.includes('Lecturer II') || s.rank.startsWith('L')) {
        list.add('Lecturers');
      } else if (s.rank.includes('Assistant Lecturer') || s.rank.includes('AL')) {
        list.add('Assistant Lecturers');
      } else if (s.rank.includes('Graduate Assistant') || s.rank.includes('GA')) {
        list.add('Graduate Assistants');
      }
    });
    return ['All', ...Array.from(list)];
  }, []);

  // Available general specialisation keywords
  const specialisations = [
    { label: 'All Fields', value: 'All' },
    { label: 'Artificial Intelligence & Neural Nets', value: 'Artificial' },
    { label: 'Software Engineering', value: 'Software' },
    { label: 'Cybersecurity', value: 'Cyber' },
    { label: 'Data Science & Analytics', value: 'Data' },
    { label: 'Networks & Communications', value: 'Network' }
  ];

  // Filtering Logic
  const filteredStaff = useMemo(() => {
    return ACADEMIC_STAFF.filter(staff => {
      // Search text match
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = query === '' || 
        staff.name.toLowerCase().includes(query) || 
        staff.specialisation.toLowerCase().includes(query) ||
        staff.qualifications.some(q => q.toLowerCase().includes(query));

      // Rank match
      let matchesRank = true;
      if (selectedRank !== 'All') {
        if (selectedRank === 'Professors & HOD') {
          matchesRank = staff.rank.includes('Professor') || staff.rank.includes('HOD');
        } else if (selectedRank === 'Senior Lecturers') {
          matchesRank = staff.rank.includes('Senior Lecturer') || staff.rank === 'SL';
        } else if (selectedRank === 'Lecturers') {
          matchesRank = staff.rank.includes('Lecturer I') || staff.rank.includes('Lecturer II') || staff.rank.startsWith('L');
        } else if (selectedRank === 'Assistant Lecturers') {
          matchesRank = staff.rank.includes('Assistant Lecturer') || staff.rank.includes('AL');
        } else if (selectedRank === 'Graduate Assistants') {
          matchesRank = staff.rank.includes('Graduate Assistant') || staff.rank.includes('GA');
        }
      }

      // Specialisation keyword match
      const matchesSpec = selectedSpec === 'All' || 
        staff.specialisation.toLowerCase().includes(selectedSpec.toLowerCase()) ||
        (selectedSpec === 'Artificial' && staff.specialisation.toLowerCase().includes('neural'));

      // Employment Type match (Full-Time vs Part-Time)
      const matchesType = selectedType === 'All' || 
        (selectedType === 'FT' && staff.isFullTime) || 
        (selectedType === 'PT' && !staff.isFullTime);

      return matchesSearch && matchesRank && matchesSpec && matchesType;
    });
  }, [searchQuery, selectedRank, selectedSpec, selectedType]);

  // Reset all directory filters
  const resetFilters = () => {
    setSearchQuery('');
    setSelectedRank('All');
    setSelectedSpec('All');
    setSelectedType('All');
  };

  // Handle Academic Inquiry submission
  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName || !studentEmail || !studentMessage) return;
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setInquiryStaff(null);
      setStudentName('');
      setStudentEmail('');
      setStudentMessage('');
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-slate-800 font-sans selection:bg-amber-100 selection:text-amber-900">
      
      {/* 1. Academic Header Bar */}
      <header className="bg-[#0F2942] text-white shadow-md border-b-4 border-[#D1A153]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between py-4 gap-4">
            
            {/* Logo and branding */}
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-white rounded-lg flex items-center justify-center p-1.5 shadow shrink-0">
                {/* Simulated Royal Academic Shield */}
                <svg viewBox="0 0 100 100" className="w-full h-full text-[#0F2942]" fill="currentColor">
                  <path d="M50 5 L15 25 V60 C15 75 35 90 50 95 C65 90 85 75 85 60 V25 L50 5 Z" fill="#0F2942" />
                  <path d="M50 15 L25 32 V55 C25 67 40 79 50 83 C60 79 75 67 75 55 V32 L50 15 Z" fill="#D1A153" />
                  <text x="50" y="55" textAnchor="middle" fill="white" fontSize="24" fontWeight="bold">AI</text>
                </svg>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase font-extrabold tracking-widest text-[#D1A153] bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">
                    UNISA Partnered Curriculum
                  </span>
                </div>
                <h1 className="text-lg font-bold tracking-tight mt-0.5">University of South Africa</h1>
                <p className="text-xs text-slate-300">Department of Artificial Intelligence & Computer Science</p>
              </div>
            </div>

            {/* Academic Session & Accreditations info */}
            <div className="flex flex-wrap items-center gap-3 md:gap-5 text-xs text-slate-300">
              <div className="flex items-center gap-1.5 bg-slate-800/40 px-2.5 py-1.5 rounded border border-slate-700/50">
                <Calendar className="w-3.5 h-3.5 text-[#D1A153]" />
                <span>Session: <strong>2026 / 2027</strong></span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-800/40 px-2.5 py-1.5 rounded border border-slate-700/50">
                <Clock className="w-3.5 h-3.5 text-[#D1A153]" />
                <span>Status: <strong className="text-emerald-400">Admissions Open</strong></span>
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* 2. Flagship Hero Banner */}
      <section className="bg-gradient-to-r from-[#0F2942] to-[#1E3E62] text-white py-12 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FFF_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="text-xs font-bold text-[#D1A153] uppercase tracking-wider block mb-2">
              Undergraduate Degree Programme
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-none text-white font-sans">
              Bachelor of Science in <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-[#D1A153]">Artificial Intelligence</span>
            </h2>
            <p className="text-sm md:text-base text-slate-300 mt-4 leading-relaxed">
              Equipping pioneers with cutting-edge capacities in advanced deep learning, robotic process engineering, neural design, and secure health informatics. Study under world-renowned researchers and certified field experts.
            </p>

            {/* Mini Quick Stats Band */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-slate-700/50 text-xs text-slate-300">
              <div>
                <span className="text-slate-400 block uppercase tracking-wider text-[9px] font-bold">Director / HOD</span>
                <span className="font-semibold text-white text-xs mt-0.5 block">Dr. A. A. OWOADE</span>
              </div>
              <div>
                <span className="text-slate-400 block uppercase tracking-wider text-[9px] font-bold">Faculty Count</span>
                <span className="font-semibold text-white text-xs mt-0.5 block">26 Active Members</span>
              </div>
              <div>
                <span className="text-slate-400 block uppercase tracking-wider text-[9px] font-bold">Research Areas</span>
                <span className="font-semibold text-white text-xs mt-0.5 block">12 Specialized Streams</span>
              </div>
              <div>
                <span className="text-slate-400 block uppercase tracking-wider text-[9px] font-bold">Affiliation</span>
                <span className="font-semibold text-white text-xs mt-0.5 block">NUC & SAQA Standard</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Main Navigation Tabs */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1 py-3 overflow-x-auto scrollbar-none">
            
            <button
              id="tab-overview"
              onClick={() => setActiveTab('overview')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold transition-all shrink-0 ${
                activeTab === 'overview'
                  ? 'bg-[#0F2942] text-white shadow'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <School className="w-4 h-4 text-[#D1A153]" />
              Overview & Entry Streams
            </button>

            <button
              id="tab-planner"
              onClick={() => setActiveTab('planner')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold transition-all shrink-0 ${
                activeTab === 'planner'
                  ? 'bg-[#0F2942] text-white shadow'
                  : 'text-slate-600 hover:text-[#0F2942] hover:bg-slate-50'
              }`}
            >
              <GraduationCap className="w-4 h-4 text-[#D1A153]" />
              Graduation standing Planner
            </button>

            <button
              id="tab-staff"
              onClick={() => setActiveTab('staff')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold transition-all shrink-0 ${
                activeTab === 'staff'
                  ? 'bg-[#0F2942] text-white shadow'
                  : 'text-slate-600 hover:text-[#0F2942] hover:bg-slate-50'
              }`}
            >
              <Users className="w-4 h-4 text-[#D1A153]" />
              Academic Staff Directory
              <span className="bg-amber-100 text-[#0F2942] text-[10px] font-extrabold px-1.5 py-0.5 rounded-full">
                {ACADEMIC_STAFF.length}
              </span>
            </button>

          </div>
        </div>
      </nav>

      {/* 4. Active Content Display */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'overview' && (
              <div className="space-y-8">
                {/* Welcome Greeting from HOD sidebar embedded cleanly */}
                <div className="bg-amber-50/50 border border-amber-200/60 rounded-xl p-5 flex flex-col md:flex-row gap-5 items-start">
                  <div className="w-12 h-12 rounded-full bg-[#0F2942] flex items-center justify-center text-white shrink-0 shadow-sm text-sm font-bold font-mono">
                    HOD
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
                      Welcome from the Desk of Dr. A. A. OWOADE
                      <span className="text-xs font-normal text-slate-500 italic">(Associate Professor & Head of Department)</span>
                    </h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      "Artificial Intelligence is no longer just a discipline—it is the foundational architect of the next industrial era. At our department, we integrate robust academic theory with applied engineering concepts. Whether you are entering through our 4-Year UTME block or the 3-Year Direct Entry stream, you will find a supportive ecosystem of accomplished tutors ready to guide your potential."
                    </p>
                  </div>
                </div>
                
                {/* Renders the full structured overview and admissions requirements panel */}
                <OverviewPanel />
              </div>
            )}

            {activeTab === 'planner' && (
              /* Renders the highly interactive graduation checklist tracker and simulator */
              <GraduationPlanner />
            )}

            {activeTab === 'staff' && (
              <div className="space-y-6">
                
                {/* Search & Advanced Filters Panel */}
                <div className="bg-white rounded-xl shadow-md border border-slate-100 p-5">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-4">
                    <div>
                      <h3 className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
                        <Filter className="w-4 h-4 text-indigo-600" />
                        Directory Filters
                      </h3>
                      <p className="text-xs text-slate-500">Query and isolate faculty members by specialisation, rank, or status.</p>
                    </div>
                    {/* Clear active filters button */}
                    {(searchQuery || selectedRank !== 'All' || selectedSpec !== 'All' || selectedType !== 'All') && (
                      <button
                        onClick={resetFilters}
                        id="clear-filters-btn"
                        className="text-xs font-bold text-rose-600 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 px-3 py-1.5 rounded transition-colors flex items-center gap-1"
                      >
                        <X className="w-3.5 h-3.5" />
                        Clear Filter settings
                      </button>
                    )}
                  </div>

                  {/* Filter controls row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    
                    {/* Search query field */}
                    <div className="relative">
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Search Keywords</label>
                      <div className="relative">
                        <input
                          type="text"
                          id="staff-search-input"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="e.g. Alaba, PhD, Python, Software..."
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-xs focus:ring-1 focus:ring-[#0F2942] focus:border-[#0F2942] outline-none"
                        />
                        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                      </div>
                    </div>

                    {/* Rank Select dropdown */}
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Faculty Rank</label>
                      <select
                        id="staff-rank-select"
                        value={selectedRank}
                        onChange={(e) => setSelectedRank(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-[#0F2942] outline-none"
                      >
                        {ranks.map((r, i) => (
                          <option key={i} value={r}>{r}</option>
                        ))}
                      </select>
                    </div>

                    {/* Specialisation Select dropdown */}
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Specialisation Area</label>
                      <select
                        id="staff-spec-select"
                        value={selectedSpec}
                        onChange={(e) => setSelectedSpec(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-[#0F2942] outline-none"
                      >
                        {specialisations.map((spec, i) => (
                          <option key={i} value={spec.value}>{spec.label}</option>
                        ))}
                      </select>
                    </div>

                    {/* Employment Type dropdown */}
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Affiliation Type</label>
                      <select
                        id="staff-type-select"
                        value={selectedType}
                        onChange={(e) => setSelectedType(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-[#0F2942] outline-none"
                      >
                        <option value="All">All Statuses</option>
                        <option value="FT">Full Time (FT)</option>
                        <option value="PT">Part Time (PT)</option>
                      </select>
                    </div>

                  </div>
                </div>

                {/* Directory Result Summary Badge */}
                <div className="flex items-center justify-between text-xs text-slate-500 px-1">
                  <span>
                    Showing <strong>{filteredStaff.length}</strong> of <strong>{ACADEMIC_STAFF.length}</strong> academic staff matches.
                  </span>
                  {filteredStaff.length === 0 && (
                    <span className="text-amber-600 font-semibold">Try loosening filter parameters.</span>
                  )}
                </div>

                {/* Staff Cards Grid layout */}
                <motion.div
                  layout
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  <AnimatePresence mode="popLayout">
                    {filteredStaff.map((staff) => (
                      <StaffCard
                        key={staff.id}
                        staff={staff}
                        onContact={(s) => setInquiryStaff(s)}
                      />
                    ))}
                  </AnimatePresence>
                </motion.div>

              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 5. Inquire/Academic Counseling Popup Drawer Dialog */}
      <AnimatePresence>
        {inquiryStaff && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-xl shadow-2xl max-w-lg w-full border border-slate-200 overflow-hidden"
            >
              {/* Modal Banner header */}
              <div className="bg-[#0F2942] text-white p-5 flex items-center justify-between border-b-2 border-[#D1A153]">
                <div>
                  <span className="text-[9px] uppercase font-bold text-amber-400 tracking-widest block">Academic Office</span>
                  <h3 className="text-base font-bold">Contact Faculty Member</h3>
                </div>
                <button
                  id="close-inquiry-modal"
                  onClick={() => setInquiryStaff(null)}
                  className="p-1 rounded-full hover:bg-slate-800 transition-colors"
                >
                  <X className="w-5 h-5 text-slate-300 hover:text-white" />
                </button>
              </div>

              {/* Form body */}
              <form onSubmit={handleInquirySubmit} className="p-6 space-y-4">
                
                <div className="flex gap-3 bg-slate-50 border border-slate-100 p-3 rounded-lg mb-2">
                  <div className="w-10 h-10 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-xs shrink-0 mt-0.5">
                    {inquiryStaff.name.replace(/(Dr\.|Prof\.|Mrs\.|Mr\.|Miss\s*)/g, '').trim()[0]}
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Recipient Faculty</span>
                    <h4 className="font-bold text-slate-800 text-xs">{inquiryStaff.name}</h4>
                    <p className="text-[11px] text-slate-500 italic mt-0.5">{inquiryStaff.rank} • {inquiryStaff.specialisation}</p>
                  </div>
                </div>

                {/* Success report */}
                {formSubmitted ? (
                  <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-6 text-center text-emerald-800">
                    <Award className="w-12 h-12 text-emerald-500 mx-auto mb-2" />
                    <h4 className="font-bold text-sm">Message Transmitted Successfully!</h4>
                    <p className="text-xs text-emerald-700 mt-1">
                      Your inquiry has been logged with the Department office. The faculty member will reply via email at their earliest academic availability.
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Your Full Name</label>
                        <input
                          type="text"
                          required
                          value={studentName}
                          onChange={(e) => setStudentName(e.target.value)}
                          placeholder="e.g. John Doe"
                          className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-1.5 text-xs outline-none focus:ring-1 focus:ring-[#0F2942]"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Your Email Address</label>
                        <input
                          type="email"
                          required
                          value={studentEmail}
                          onChange={(e) => setStudentEmail(e.target.value)}
                          placeholder="j.doe@student.unisa.ac.za"
                          className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-1.5 text-xs outline-none focus:ring-1 focus:ring-[#0F2942]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Inquiry Topic Category</label>
                      <select
                        value={inquiryType}
                        onChange={(e) => setInquiryType(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-1.5 text-xs outline-none focus:ring-1 focus:ring-[#0F2942]"
                      >
                        <option value="General Program Inquiry">General Program Inquiry</option>
                        <option value="Admission Requirements Counsel">Admission Requirements Counsel</option>
                        <option value="Graduation Standing Review">Graduation Standing Review</option>
                        <option value="Research & Specialisation Guidance">Research & Specialisation Guidance</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Your Detailed Query Message</label>
                      <textarea
                        required
                        rows={3}
                        value={studentMessage}
                        onChange={(e) => setStudentMessage(e.target.value)}
                        placeholder="Write your question about course details, entry stream equivalence, or academic guidance..."
                        className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-1.5 text-xs outline-none focus:ring-1 focus:ring-[#0F2942] resize-none"
                      />
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => setInquiryStaff(null)}
                        className="text-xs font-semibold text-slate-500 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 px-4 py-1.5 rounded transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="text-xs font-bold text-white bg-[#0F2942] hover:bg-indigo-950 px-4 py-1.5 rounded transition-colors"
                      >
                        Send Inquiry
                      </button>
                    </div>
                  </>
                )}

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 6. Footer Block */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800 mt-16 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h5 className="text-white font-bold mb-3 uppercase tracking-wider text-[11px]">Academic Office Location</h5>
              <p className="leading-relaxed">
                Department of Artificial Intelligence & Computer Science<br />
                Preller Street, Muckleneuk Ridge<br />
                City of Tshwane, South Africa
              </p>
            </div>
            <div>
              <h5 className="text-white font-bold mb-3 uppercase tracking-wider text-[11px]">Registrar Communications</h5>
              <p className="leading-relaxed">
                General Enquiries: <span className="text-white">infos@unisa.ac.za</span><br />
                Admissions Hotline: <span className="text-white">+27 (0) 12 429 3111</span><br />
                Academic Advising hours: Mon–Fri, 08:00 to 16:00
              </p>
            </div>
            <div>
              <h5 className="text-white font-bold mb-3 uppercase tracking-wider text-[11px]">Quality Guarantee</h5>
              <p className="leading-relaxed">
                Our Bachelor of Science in Artificial Intelligence meets SAQA guidelines and is accredited by the Higher Education Quality Committee (HEQC). All qualifications listed are strictly vetted.
              </p>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px]">
            <span>
              &copy; 2026 University of South Africa. All Rights Reserved. Co-designed matching curriculum specifications.
            </span>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Studentship</a>
              <a href="#" className="hover:text-white transition-colors">Cookie settings</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
