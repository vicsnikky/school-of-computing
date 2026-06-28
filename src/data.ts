import { StaffMember, AdmissionRequirement, GraduationRequirement } from './types';

export const ADMISSION_REQUIREMENTS: AdmissionRequirement[] = [
  {
    programme: "4 Year Degree Programme",
    description: "Standard entry path for candidates starting from the 100 Level (first year).",
    requirements: [
      "Appropriate UTME (Unified Tertiary Matriculation Examination) Score.",
      "Five Senior Secondary Certificate (SSC) credit passes in relevant Science subjects.",
      "Required credits must include English Language, Mathematics, and Physics.",
      "Credits must be obtained in not more than two sittings."
    ]
  },
  {
    programme: "3 Year Degree Programme: Direct Entry",
    description: "Advanced entry path for candidates with existing qualifications starting from the 200 Level (second year).",
    requirements: [
      "A minimum of a credit at University/National Diploma (ND) or National Certificate in Education (NCE).",
      "Five Senior Secondary Certificate (SSC) credit passes in relevant Science subjects.",
      "At least three of the SSC credits must be in English Language, Mathematics, and Physics."
    ]
  }
];

export const PROGRAMME_DURATION = {
  utme: {
    years: 4,
    description: "Four academic sessions for students admitted through UTME (100 Level)."
  },
  directEntry: {
    years: 3,
    description: "Three academic sessions for candidates admitted to the 200 Level (Direct Entry)."
  }
};

export const GRADUATION_REQUIREMENTS: GraduationRequirement[] = [
  {
    title: "Course Achievements",
    items: [
      "Passed all the core courses, university required courses, faculty/school required courses, and electives.",
      "Successful completion of SIWES (Students Industrial Work Experience Scheme).",
      "Successful presentation of the Undergraduate Seminar.",
      "Successful defense of the Final Year Project."
    ]
  },
  {
    title: "Unit Credit Accumulation",
    items: [
      "Accumulate a minimum of 120 course units if admitted through UTME (100 Level).",
      "Accumulate a minimum of 90 course units if admitted through Direct Entry (200 Level)."
    ]
  },
  {
    title: "Academic standing",
    items: [
      "Attain a minimum Cumulative Grade Point Average (CGPA) of 1.00.",
      "Found worthy in character throughout the entire period of studentship."
    ]
  }
];

export const ACADEMIC_STAFF: StaffMember[] = [
  {
    id: 1,
    name: "Dr. A. A. OWOADE",
    rank: "Associate Professor / HOD",
    qualifications: [
      "PhD (Computer Science) 2022",
      "PGDE (2025)",
      "M.Sc. (Comp Sci.) 2005",
      "B.Sc. (Mathematical Sciences / Computer Science Opt, 1998)"
    ],
    specialisation: "Computer Science (Data Communication and Networks Security)",
    isFullTime: true,
    email: "aa.owoade@tasued.edu.ng"
  },
  {
    id: 2,
    name: "Prof. O. B. ALABA",
    rank: "Professor",
    qualifications: [
      "PhD (Comp Sci., 2011)",
      "PGDE (2025)",
      "M.Sc. (Comp Sci., 2005)",
      "B.Sc.(Hons) (Comp Sci., 1997)",
      "N.C.E (Phy/Maths) 1986"
    ],
    specialisation: "Computer Science (Systems Engineering and Information Systems)",
    isFullTime: true,
    email: "ob.alaba@tasued.edu.ng"
  },
  {
    id: 3,
    name: "Prof. P. A. IDOWU",
    rank: "Professor",
    parentDept: "Computer Science",
    qualifications: [
      "PhD (Comp. Sci.) 2012",
      "M.Phil. (Comp Sci) 2009",
      "M.Sc. (Comp. Sci) 2003",
      "B.Sc. (Hons) Computer Science/Econ 1997"
    ],
    specialisation: "Computer Science (Health Informatics and Software Engineering)",
    isFullTime: false,
    email: "pa.idowu@tasued.edu.ng"
  },
  {
    id: 4,
    name: "Prof. J. O. OKESOLA",
    rank: "Professor",
    parentDept: "Computer Science",
    qualifications: [
      "PhD (Comp Sci) 2015",
      "M.Sc. (Computer Science) 2004",
      "MBA (Finance) 2002",
      "B.Sc. (Mathematics/Computer Science) 1992"
    ],
    specialisation: "Computer Science (Cybersecurity)",
    isFullTime: false,
    email: "jo.okesola@tasued.edu.ng"
  },
  {
    id: 5,
    name: "Dr. A. O. ADENUBI",
    rank: "Associate Professor",
    parentDept: "Computer Science",
    qualifications: [
      "PhD (Comp Sci) 2022",
      "M.Sc. (Computer Science) 2004",
      "B.Sc. (Computer Science) 2008"
    ],
    specialisation: "Computer Science (Information Systems)",
    isFullTime: true,
    email: "ao.adenubi@tasued.edu.ng"
  },
  {
    id: 6,
    name: "Dr. G. O. ODULAJA",
    rank: "Senior Lecturer",
    parentDept: "Computer Science",
    qualifications: [
      "PhD (Comp Sci) 2020",
      "M.Sc. (Comp Sci) 2006",
      "PGDE (2010)",
      "B.Sc. (Comp Sci) 1998",
      "Adv. Dip. (Comp Engineering) 2006"
    ],
    specialisation: "Computer Science (Artificial Intelligence)",
    isFullTime: true,
    email: "go.odulaja@tasued.edu.ng"
  },
  {
    id: 7,
    name: "Dr. A. A. OMILABU",
    rank: "Senior Lecturer",
    parentDept: "Computer Science",
    qualifications: [
      "PhD (Comp Sci) 2023",
      "M.Sc. (Comp Sci) 2012",
      "M.Sc. (Comp Sci) 2008",
      "B.Sc.(Ed) (Comp Sci) 1999",
      "NCE (Phy/Math) 1993"
    ],
    specialisation: "Data Communication and Network",
    isFullTime: true,
    email: "aa.omilabu@tasued.edu.ng"
  },
  {
    id: 8,
    name: "Dr. O. O. OLUSANYA",
    rank: "Senior Lecturer",
    parentDept: "Computer Science",
    qualifications: [
      "PhD (Comp Sci) 2019",
      "M.Sc. (Comp Sci) 2009",
      "PGDE 2005",
      "B.Sc. (Comp Sci) 1998"
    ],
    specialisation: "Computer Science (Software Engineering)",
    isFullTime: true,
    email: "oo.olusanya@tasued.edu.ng"
  },
  {
    id: 9,
    name: "Dr. O. L. USMAN",
    rank: "Senior Lecturer",
    parentDept: "Computer Science",
    qualifications: [
      "PhD (Computer Science) 2023",
      "M.Ed. (Computer Science) 2014",
      "B.Sc. (Ed) 2009"
    ],
    specialisation: "Computer Science (Neural Network and Applications)",
    isFullTime: true,
    email: "ol.usman@tasued.edu.ng"
  },
  {
    id: 10,
    name: "Dr. G. O. OGUNSANWO",
    rank: "Senior Lecturer",
    parentDept: "Computer Science",
    qualifications: [
      "PhD (Comp Sci) 2018",
      "M.Sc. (Info & Comm Tech) 2010",
      "M.Ed. (Comp Sci) 2014",
      "B.Sc (Comp Sci) 2001"
    ],
    specialisation: "Computer Science (Artificial Intelligence)",
    isFullTime: true,
    email: "go.ogunsanwo@tasued.edu.ng"
  },
  {
    id: 11,
    name: "Mrs. B. L. ABIMBOLA",
    rank: "Lecturer I",
    parentDept: "Computer Science",
    qualifications: [
      "M.Sc (Comp Sci) 2008",
      "B.Sc. (Comp Sci) 2002",
      "PGDE 2008",
      "OND (Comp Sci) 1996"
    ],
    specialisation: "Computer Science (E-Learning)",
    isFullTime: true,
    email: "bl.abimbola@tasued.edu.ng"
  },
  {
    id: 12,
    name: "Dr. O. B. ADEDEJI",
    rank: "Lecturer I",
    parentDept: "Computer Science",
    qualifications: [
      "PhD (Computer Science) 2024",
      "M.Ed (Computer Science) 2014",
      "B.Sc (Ed) 2008"
    ],
    specialisation: "Computer Science (Software Engineering)",
    isFullTime: true,
    email: "ob.adedeji@tasued.edu.ng"
  },
  {
    id: 13,
    name: "Dr. A. S. OGUNBANWO",
    rank: "Lecturer I",
    parentDept: "Computer Science",
    qualifications: [
      "PhD (Computer Science) 2021",
      "M.Ed. (Computer Science Education) 2014",
      "B.Sc.(Ed) (Computer Science) 1998"
    ],
    specialisation: "Computer Science (Information Systems)",
    isFullTime: true,
    email: "as.ogunbanwo@tasued.edu.ng"
  },
  {
    id: 14,
    name: "Dr. O. A. AROWOLO",
    rank: "Lecturer I",
    parentDept: "Computer Science",
    qualifications: [
      "PhD (Computer Science, 2024)",
      "M.Sc. Computer Science, 2012",
      "B.Sc. Computer Science, 2000"
    ],
    specialisation: "Computer Science (Software Engineering and Health Informatics)",
    isFullTime: true,
    email: "oa.arowolo@tasued.edu.ng"
  },
  {
    id: 15,
    name: "Dr. A. O. ADEBARE",
    rank: "Lecturer II",
    parentDept: "Computer Science",
    qualifications: [
      "PhD (Computer Science) 2024",
      "M.Ed. (Computer Science) 2015",
      "B.Sc (Ed) (Computer Science) 2010"
    ],
    specialisation: "Computer Science (Sentiment Analysis & Data Science)",
    isFullTime: true,
    email: "ao.adebare@tasued.edu.ng"
  },
  {
    id: 16,
    name: "Dr. O. J. ADEYEMI",
    rank: "Lecturer II",
    parentDept: "Computer Science",
    qualifications: [
      "PhD (Computer Science) 2024",
      "M.Ed. (Computer Science) 2015"
    ],
    specialisation: "Data Science and Health Informatics",
    isFullTime: true,
    email: "oj.adeyemi@tasued.edu.ng"
  },
  {
    id: 17,
    name: "Miss S. O. SHOSANYA",
    rank: "Assistant Lecturer",
    parentDept: "Computer Science",
    qualifications: [
      "M.Sc (Computer Science) 2021",
      "B.Sc.(Ed) 2017"
    ],
    specialisation: "Computer Science (Artificial Intelligence and Health Informatics)",
    isFullTime: true,
    email: "so.shosanya@tasued.edu.ng"
  },
  {
    id: 18,
    name: "Mrs. O. O. OGUNBANJO",
    rank: "Assistant Lecturer",
    parentDept: "Computer Science",
    qualifications: [
      "M.Ed. (Computer Science) 2016",
      "B.Sc. (Ed) 2012"
    ],
    specialisation: "Computer Science (Cybersecurity and Data Science)",
    isFullTime: true,
    email: "oo.ogunbanjo@tasued.edu.ng"
  },
  {
    id: 19,
    name: "Miss M. A. KAREEM",
    rank: "Assistant Lecturer",
    parentDept: "Computer Science",
    qualifications: [
      "M.Sc. Computer Science, 2024",
      "B.Sc.(Ed.) Computer Science, 2021"
    ],
    specialisation: "Computer Science (Artificial Intelligence)",
    isFullTime: true,
    email: "ma.kareem@tasued.edu.ng"
  },
  {
    id: 20,
    name: "Mr. O. D. AKANBI",
    rank: "Assistant Lecturer",
    parentDept: "Computer Science",
    qualifications: [
      "M.Sc. Computer Science, 2024",
      "B.Sc.(Ed.) Computer Science, 2023"
    ],
    specialisation: "Computer Science (Artificial Intelligence and Cybersecurity)",
    isFullTime: true,
    email: "od.akanbi@tasued.edu.ng"
  },
  {
    id: 21,
    name: "Mr. D. O. AKINWANDE",
    rank: "Assistant Lecturer",
    parentDept: "Computer Science",
    qualifications: [
      "M.Sc. Computer Science, 2024",
      "B.Sc.(Ed.) Computer Science, 2021"
    ],
    specialisation: "Computer Science (Artificial Intelligence & Data Science)",
    isFullTime: true,
    email: "do.akinwande@tasued.edu.ng"
  },
  {
    id: 22,
    name: "Mrs. T. D. OKUNOLA",
    rank: "Assistant Lecturer",
    parentDept: "Computer Science",
    qualifications: [
      "M.Ed. Computer Science, 2016",
      "B.Sc.(Ed) Computer Science, 2013"
    ],
    specialisation: "Computer Science (Artificial Intelligence)",
    isFullTime: true,
    email: "td.okunola@tasued.edu.ng"
  },
  {
    id: 23,
    name: "Mrs. N. R. HAMMED",
    rank: "Graduate Assistant",
    parentDept: "Computer Science",
    qualifications: [
      "B.Sc.(Ed.) Computer Science, 2023"
    ],
    specialisation: "Computer Science (Software Engineering)",
    isFullTime: true,
    email: "nr.hammed@tasued.edu.ng"
  },
  {
    id: 24,
    name: "Mr. O. B. BELLO",
    rank: "Graduate Assistant",
    parentDept: "Computer Science",
    qualifications: [
      "B.Sc.(Ed.) Computer Science, 2022"
    ],
    specialisation: "Computer Science (Artificial Intelligence and Science)",
    isFullTime: true,
    email: "ob.bello@tasued.edu.ng"
  },
  {
    id: 25,
    name: "Mr. B. A. FASASI",
    rank: "Graduate Assistant",
    parentDept: "Computer Science",
    qualifications: [
      "B.Sc.(Ed.) Computer Science, 2021"
    ],
    specialisation: "Computer Science (Artificial Intelligence)",
    isFullTime: true,
    email: "ba.fasasi@tasued.edu.ng"
  },
  {
    id: 26,
    name: "Mr. O. H. ETTU",
    rank: "Graduate Assistant",
    parentDept: "Computer Science",
    qualifications: [
      "B.Sc.(Ed.) Computer Science, 2021"
    ],
    specialisation: "Computer Science (Data Communication & Networks / Artificial Intelligence)",
    isFullTime: true,
    email: "oh.ettu@tasued.edu.ng"
  }
];
