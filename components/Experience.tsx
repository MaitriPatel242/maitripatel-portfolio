'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { useTilt } from '@/lib/useTilt'

const experiences = [
  {
    company: 'Kenexai',
    role: 'Software Developer',
    date: 'June 2026 – Present',
    gradient: 'from-indigo-500 to-purple-500',
    dot: 'bg-indigo-500',
    bullets: [
      'Converted from internship to full-time Software Developer, owning full-stack feature delivery end to end',
      'Continue building and improving scalable React.js and Django REST applications with PostgreSQL and JWT auth',
      'Design role-based dashboards, admin workflows, and data-driven interfaces for multi-user systems',
      'Collaborate on API design, validation flows, and secure session handling across production features',
    ],
  },
  {
    company: 'Kenexai',
    role: 'Software Developer (Internship)',
    date: 'December 2024 – June 2026',
    gradient: 'from-cyan-500 to-blue-500',
    dot: 'bg-cyan-500',
    bullets: [
      'DBQuery Chatbot (React.js): Built an AI-powered chatbot for uploading and querying structured database files, with session tracking and responsive UI',
      'Smart Exam & Interview Portal (React.js, Django REST): Contributed to a full-stack RBAC system — admin dashboards, candidate test panels, and interviewer feedback modules',
      'DataSetu (Next.js, shadcn/ui): Built reusable components and guided migration flows for legacy-to-Databricks data migration',
      'Stack: React.js, Django REST Framework, PostgreSQL, JWT, Tailwind CSS, Axios, React Router, Next.js',
    ],
  },
]

function ExperienceItem({ exp, index }: { exp: (typeof experiences)[0]; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const tilt = useTilt(5)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -40 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      className="relative pl-10 pb-12 last:pb-0"
    >
      <div className="absolute left-0 top-3 bottom-0 w-px bg-gradient-to-b from-black/10 dark:from-white/10 to-transparent" />
      <div className={`absolute left-0 top-2.5 -translate-x-[5px] w-2.5 h-2.5 rounded-full ${exp.dot} shadow-lg`} />

      <motion.div {...tilt} className="p-6 rounded-xl bg-black/[0.03] dark:bg-white/5 border border-black/10 dark:border-white/10 hover:border-black/20 dark:hover:border-white/20 transition-colors duration-300">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{exp.company}</h3>
            <p className={`text-sm font-medium mt-0.5 bg-gradient-to-r ${exp.gradient} bg-clip-text text-transparent`}>
              {exp.role}
            </p>
          </div>
          <span className="text-xs text-slate-500 font-mono bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 px-3 py-1 rounded-full whitespace-nowrap">
            {exp.date}
          </span>
        </div>
        <ul className="space-y-2">
          {exp.bullets.map((bullet, i) => (
            <li key={i} className="flex gap-3 text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
              <span className="text-indigo-500 dark:text-indigo-400 mt-0.5 flex-shrink-0">▸</span>
              {bullet}
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  )
}

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="experience" className="py-24 px-4 bg-black/[0.02] dark:bg-white/[0.02]">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <SectionHeading number="02" title="Experience" />
        </motion.div>
        <div>
          {experiences.map((exp, i) => (
            <ExperienceItem key={`${exp.company}-${exp.role}`} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
