export interface StaffMember {
  id: number;
  name: string;
  rank: string;
  parentDept?: string;
  qualifications: string[];
  specialisation: string;
  isFullTime: boolean;
  email: string;
}

export interface AdmissionRequirement {
  programme: string;
  description: string;
  requirements: string[];
}

export interface GraduationRequirement {
  title: string;
  items: string[];
}

export interface StudentProgress {
  entryLevel: 'UTME' | 'Direct Entry';
  completedUnits: number;
  cgpa: number;
  passedCore: boolean;
  worthyCharacter: boolean;
}
