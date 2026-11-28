export const cvReference = {
  name: 'Nihad Rahman Rawdra',
  email: 'rahmannih69@gmail.com',
  phones: ['+8801829737802', '+8801308030370'],
  address: '258/1, West Shewrapara, Mirpur Dhaka-1216',
  linkedin: 'https://www.linkedin.com/in/nihad-rahman-rawdra/',
  github: 'https://github.com/nihadrahman69',
  availability: 'Available for Part-time/Full-time',
  summary: 'Software Engineering student majoring in Cybersecurity with strong process management and technical integration skills. Proven ability to coordinate teams, resolve delivery issues, and adapt quickly in new environments.',
  education: [
    { degree: 'BSc Software Engineering, Cyber Security', institution: 'Daffodil International University — CGPA 3.78', year: 'Current' },
    { degree: 'Higher Secondary Certificate (HSC)', institution: 'BCIC College — GPA 5.00', year: '2022' },
    { degree: 'Secondary School Certificate (SSC)', institution: 'Monipur High School and College — GPA 5.00', year: '2020' },
  ],
  experience: [
    {
      position: 'Teaching and Training', organization: '', duration: '2024–2026 (Ongoing)',
      responsibilities: [
        'Academic teaching for Secondary, Higher Secondary, and undergraduate freshers',
        'Technical training on different projects and learning environments, providing academic and professional role guidance',
      ],
    },
    {
      position: 'Office Attendant', organization: 'Private Law Firm', duration: '2024–2025',
      responsibilities: [
        'Supported daily office operations including administrative coordination, document organization, and workflow management',
        'Reviewed, corrected, and prepared legal documents including property deeds and formal written statements',
        'Maintained professional communication standards and consistent reliability in a legal office environment',
      ],
    },
  ],
  project: {
    name: 'CV Website — Nihad Rahman',
    description: 'Personal CV website presenting my profile, education, projects, and skills, built with React, TypeScript, and Vite.',
    url: 'https://github.com/nihadrahman69/CV-website-NihadRahman',
  },
  skills: [
    { label: 'Tech Skills', value: 'C, Java, Python, Swift, MySQL' },
    { label: 'Professional', value: 'Analytical Thinking, Problem Solving, Communication, Presentation, Business Awareness, Leadership, AI-Assisted Productivity' },
    { label: 'AI Tools', value: 'ChatGPT, Claude, Google Gemini, Google Antigravity, Grok, DeepSeek' },
    { label: 'Content & Documentation', value: 'Content Composition, Workflow Documentation, Proofreading' },
    { label: 'Data Entry Software', value: 'Microsoft Office (MS Word, MS Excel, MS Access), Avro Keyboard, Data Management, Internet Browsing and Verification' },
    { label: 'Typing Speed', value: 'English 55 WPM · Bangla 20 WPM (Avro)' },
  ],
  languages: 'Bangla (Native) · English (Fluent) · Hindi (Fluent)',
  certificates: [
    { title: 'MVC Todo App with Laravel', issuer: 'CodeSignal', label: 'View certificate', url: 'https://codesignal.com/learn/certificates/cmngcnk5t000ql7043hy7t29f/courses/667' },
    { title: 'AWS Academy Graduate — Cloud Security Foundations', issuer: 'AWS Academy / Credly', label: 'View certificate', url: 'https://www.credly.com/earner/earned/badge/6b439e98-5a3d-4632-ad95-0d6f97400438' },
  ],
  extracurriculars: [
    'Participated in Bangladesh Physics Olympiad 2017',
    'Participated in Disaster Management and Protection Workshop by DNCC, 2018',
    'Hobbies: singing and playing guitar',
    'Interests: E-business, Economics, Management, Organizational Operations',
    'Intermediate deed reading, correction, and statement writing',
  ],
} as const;
