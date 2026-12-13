// Single source of truth for the dynamically-generated resume PDF.
// Edit values here and the downloadable CV updates automatically.

export const resumeData = {
  name: 'Maitri Patel',
  title: 'Software Developer',
  contact: {
    email: 'maitri240205@gmail.com',
    phone: '+91 7984814453',
    github: 'github.com/MaitriPatel242',
    linkedin: 'linkedin.com/in/maitri-patel-b64378256',
    stackoverflow: '',
    portfolio: 'maitripatel-portfolio.vercel.app',
  },
  summary:
    'Computer Engineering graduate from LJ University, Ahmedabad, currently working as a Software Developer at Kenexai. Joined the company as an intern in December 2024 and was offered a full-time position in June 2026. Specialise in building scalable full-stack applications, including role-based dashboards, secure authentication flows, and data-driven interfaces, using React.js, Next.js, Django REST Framework, and PostgreSQL.',
  experience: [
    {
      company: 'Kenexai',
      role: 'Software Developer',
      date: 'June 2026 – Present',
      bullets: [
        'Converted from internship to full-time Software Developer, owning full-stack feature delivery end to end.',
        'Continue building and improving scalable React.js and Django REST applications with PostgreSQL and JWT auth.',
        'Design role-based dashboards, admin workflows, and data-driven interfaces for multi-user systems.',
        'Collaborate on API design, validation flows, and secure session handling across production features.',
      ],
    },
    {
      company: 'Kenexai',
      role: 'Software Developer (Internship)',
      date: 'December 2024 – June 2026',
      bullets: [
        'DBQuery Chatbot (React.js): Built an AI-powered chatbot for uploading structured database files and querying them interactively, with keyword-based session tracking and responsive UI.',
        'Smart Exam & Interview Portal (React.js, Django REST Framework): Contributed to a full-stack system with RBAC for test administration and candidate evaluation — admin dashboards, candidate test panels, and interviewer feedback modules.',
        'DataSetu (Next.js, shadcn/ui): Built reusable components and guided migration flows for an AI-powered platform automating legacy-to-Databricks data migration.',
        'Stack: React.js, Django REST Framework, PostgreSQL, JWT, Tailwind CSS, Axios, React Router, Next.js, shadcn/ui.',
      ],
    },
  ],
  projects: [
    {
      name: 'RCF — Candidate Assessment & Hiring Platform',
      tech: 'React.js, Django REST Framework, PostgreSQL, WebSockets, JWT, Tailwind CSS',
      description:
        'End-to-end hiring platform with online exams (MCQ, programming, SQL), AI voice interviews, interview scheduling, recruitment pipeline, LMS and performance reviews, secured by role-based access control.',
    },
    {
      name: 'DataSetu Platform',
      tech: 'Next.js, shadcn/ui',
      description:
        'AI-powered data migration platform with reusable UI, schema translation flows, visual reconciliation, and guided steps from legacy systems to Databricks.',
    },
    {
      name: 'DBQuery Chatbot',
      tech: 'React.js, JavaScript',
      description:
        'AI-powered chatbot for querying structured datasets with session tracking, dynamic Q&A UI, and responsive UX.',
    },
    {
      name: 'BookNGo — Travel Booking',
      tech: 'React, Django REST Framework, PostgreSQL, JWT, Axios',
      description:
        'Full-stack travel platform with secure JWT authentication — explore, book, and manage travel plans with a responsive UI.',
    },
  ],
  education: [
    {
      school: 'LJ University, Ahmedabad',
      degree: 'Bachelor of Engineering – Computer Engineering (CGPA: 9.02)',
      date: 'July 2022 – June 2026',
    },
  ],
  skills: [
    {
      category: 'Languages',
      items: 'JavaScript, Python, Java, SQL',
    },
    {
      category: 'Web Technologies',
      items: 'React.js, Next.js, Node.js, Express.js, Django, Tailwind CSS, Bootstrap',
      pdfItems: 'React.js, Next.js, Node.js, Express.js, Django, Tailwind, Bootstrap',
    },
    {
      category: 'Databases',
      items: 'PostgreSQL, MySQL, MongoDB, SQLite',
    },
    {
      category: 'Tools',
      items: 'Git, GitHub, VS Code',
    },
    {
      category: 'Other',
      items: 'Machine Learning, Problem Solving, JWT Authentication, Role-Based Access',
      pdfItems: 'Machine Learning, Problem Solving, JWT, RBAC',
    },
  ],
  certifications: [
    'HTML/CSS/JS — Coursera (2024)',
    'EDA for ML — Coursera (2024)',
    'PostgreSQL — Coursera (2023)',
  ],
}

export type ResumeData = typeof resumeData
