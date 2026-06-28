import { StaffMember } from '../types';
import { Award, Mail, GraduationCap, Briefcase, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface StaffCardProps {
  key?: number;
  staff: StaffMember;
  onContact: (staff: StaffMember) => void;
}

export default function StaffCard({ staff, onContact }: StaffCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  // Generate generic initials
  const initials = staff.name
    .replace(/(Dr\.|Prof\.|Mrs\.|Mr\.|Miss\s*)/g, '')
    .trim()
    .split(' ')
    .filter(Boolean)
    .map(n => n[0])
    .slice(0, 2)
    .join('');

  return (
    <motion.div
      layout
      id={`staff-card-${staff.id}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-xl shadow-md border border-slate-100 overflow-hidden flex flex-col hover:shadow-lg transition-shadow duration-300 h-full"
    >
      <div className="p-5 flex-1 flex flex-col">
        {/* Header Block */}
        <div className="flex items-start gap-4 mb-4">
          <div className="w-12 h-12 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-700 font-semibold text-sm shrink-0">
            {initials || 'AI'}
          </div>
          <div className="min-w-0">
            <h4 className="font-bold text-slate-800 text-base tracking-tight truncate" title={staff.name}>
              {staff.name}
            </h4>
            <p className="text-xs font-semibold text-amber-600 tracking-wide uppercase mt-0.5">
              {staff.rank}
            </p>
            {staff.parentDept && (
              <span className="inline-flex items-center gap-1 text-[10px] text-slate-500 mt-1 bg-slate-50 px-1.5 py-0.5 rounded border border-slate-100">
                <Briefcase className="w-3 h-3 text-slate-400" />
                Dept: {staff.parentDept}
              </span>
            )}
          </div>
        </div>

        {/* Specialisation Info */}
        <div className="mb-4 flex-1">
          <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-1">
            Area of Specialisation
          </span>
          <div className="bg-slate-50 border border-slate-100 rounded-lg p-2.5 text-xs text-slate-700 font-medium">
            {staff.specialisation}
          </div>
        </div>

        {/* Info Tags */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
            staff.isFullTime 
              ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' 
              : 'bg-indigo-50 text-indigo-700 border border-indigo-100'
          }`}>
            {staff.isFullTime ? 'Full Time (FT)' : 'Part Time (PT)'}
          </span>
          <span className="text-[10px] bg-slate-100 text-slate-600 font-medium px-2 py-0.5 rounded-full border border-slate-200">
            ID: #{staff.id.toString().padStart(2, '0')}
          </span>
        </div>

        {/* Qualifications Accordion Toggle */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          id={`toggle-quals-${staff.id}`}
          className="w-full flex items-center justify-between text-left text-xs font-semibold text-slate-600 hover:text-slate-800 bg-slate-50 hover:bg-slate-100 px-3 py-2 rounded-lg transition-colors border border-slate-200"
        >
          <span className="flex items-center gap-1.5">
            <GraduationCap className="w-3.5 h-3.5 text-indigo-600" />
            Qualifications ({staff.qualifications.length})
          </span>
          {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </button>

        {/* Expanded Qualifications */}
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="pt-3 pb-1 pl-1 space-y-2 border-l-2 border-indigo-100 ml-3 mt-1.5">
                {staff.qualifications.map((qual, idx) => (
                  <div key={idx} className="text-xs text-slate-600 pl-3 relative flex items-start gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                    <span>{qual}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Action Footer */}
      <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between mt-auto">
        <a
          href={`mailto:${staff.email}`}
          className="text-[11px] text-slate-500 hover:text-indigo-600 transition-colors font-mono flex items-center gap-1 shrink-0"
        >
          <Mail className="w-3.5 h-3.5" />
          {staff.email}
        </a>
        <button
          id={`contact-staff-${staff.id}`}
          onClick={() => onContact(staff)}
          className="text-xs font-bold text-indigo-700 hover:text-indigo-950 bg-indigo-50 hover:bg-indigo-100/80 px-2.5 py-1 rounded transition-colors flex items-center gap-1"
        >
          <Award className="w-3 h-3" />
          Inquire
        </button>
      </div>
    </motion.div>
  );
}
