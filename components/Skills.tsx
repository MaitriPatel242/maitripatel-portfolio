'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import type { IconType } from 'react-icons'
import {
  SiJavascript,
  SiPython,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiDjango,
  SiTailwindcss,
  SiBootstrap,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiSqlite,
  SiGit,
  SiGithub,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import { FaJava, FaDatabase, FaBrain, FaPuzzlePiece, FaKey, FaUserShield } from 'react-icons/fa'
import SectionHeading from './SectionHeading'

type Skill = {
  name: string
  icon: IconType
  /** Brand colour used for the glow / tint. */
  color: string
  /** Icons that are black/white in their brand look need to adapt to the theme. */
  adaptive?: boolean
}

type Category = {
  id: string
  name: string
  blurb: string
  skills: Skill[]
}

const categories: Category[] = [
  {
    id: 'languages',
    name: 'Languages',
    blurb: 'What I write logic in',
    skills: [
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'Java', icon: FaJava, color: '#E76F00' },
      { name: 'SQL', icon: FaDatabase, color: '#38BDF8' },
    ],
  },
  {
    id: 'web',
    name: 'Web Technologies',
    blurb: 'Frontend, backend and styling',
    skills: [
      { name: 'React.js', icon: SiReact, color: '#61DAFB' },
      { name: 'Next.js', icon: SiNextdotjs, color: '#94A3B8', adaptive: true },
      { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
      { name: 'Express.js', icon: SiExpress, color: '#94A3B8', adaptive: true },
      { name: 'Django', icon: SiDjango, color: '#44B78B' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
      { name: 'Bootstrap', icon: SiBootstrap, color: '#7952B3' },
    ],
  },
  {
    id: 'databases',
    name: 'Databases',
    blurb: 'Where the data lives',
    skills: [
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
      { name: 'SQLite', icon: SiSqlite, color: '#62B0D9' },
    ],
  },
  {
    id: 'tools',
    name: 'Tools',
    blurb: 'Day-to-day workflow',
    skills: [
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'GitHub', icon: SiGithub, color: '#94A3B8', adaptive: true },
      { name: 'VS Code', icon: VscVscode, color: '#007ACC' },
    ],
  },
  {
    id: 'other',
    name: 'Other',
    blurb: 'Concepts I work with',
    skills: [
      { name: 'Machine Learning', icon: FaBrain, color: '#F472B6' },
      { name: 'Problem Solving', icon: FaPuzzlePiece, color: '#FBBF24' },
      { name: 'JWT Authentication', icon: FaKey, color: '#A78BFA' },
      { name: 'Role-Based Access', icon: FaUserShield, color: '#34D399' },
    ],
  },
]

const ALL = 'all'

function SkillTile({ skill, index }: { skill: Skill; index: number }) {
  const Icon = skill.icon
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.85, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.85 }}
      transition={{ duration: 0.3, delay: index * 0.03 }}
      whileHover={{ y: -6 }}
      style={{ ['--c' as string]: skill.color }}
      className="group relative flex flex-col items-center justify-center gap-3 px-3 py-6 rounded-2xl bg-black/[0.03] dark:bg-white/5 border border-black/10 dark:border-white/10 hover:border-[color:var(--c)] hover:shadow-[0_12px_32px_-12px_var(--c)] transition-[border-color,box-shadow] duration-300 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `radial-gradient(circle at 50% 0%, ${skill.color}26, transparent 70%)` }}
      />
      <div
        className="relative flex items-center justify-center w-14 h-14 rounded-xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
        style={{ backgroundColor: `${skill.color}22` }}
      >
        <Icon
          className={`text-3xl ${skill.adaptive ? 'text-slate-800 dark:text-white' : ''}`}
          style={skill.adaptive ? undefined : { color: skill.color }}
          aria-hidden
        />
      </div>
      <span className="relative text-sm font-medium text-slate-700 dark:text-slate-200 text-center leading-tight">
        {skill.name}
      </span>
    </motion.div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [active, setActive] = useState<string>(ALL)

  const visible =
    active === ALL
      ? categories.flatMap((c) => c.skills)
      : categories.find((c) => c.id === active)?.skills ?? []
  const activeCategory = categories.find((c) => c.id === active)
  const total = categories.reduce((n, c) => n + c.skills.length, 0)

  return (
    <section id="skills" className="py-24 px-4">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <SectionHeading number="05" title="Skills" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap gap-2 mb-3"
          role="tablist"
          aria-label="Skill categories"
        >
          {[{ id: ALL, name: `All (${total})` }, ...categories.map((c) => ({ id: c.id, name: c.name }))].map((tab) => {
            const selected = active === tab.id
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(tab.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-300 ${
                  selected
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/25'
                    : 'border-black/10 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:border-indigo-500/50 hover:text-indigo-500 dark:hover:text-indigo-300'
                }`}
              >
                {tab.name}
              </button>
            )
          })}
        </motion.div>

        <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 h-5">
          {activeCategory ? activeCategory.blurb : 'Everything I use to design, build and ship web applications'}
        </p>

        <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {isInView &&
              visible.map((skill, i) => <SkillTile key={`${active}-${skill.name}`} skill={skill} index={i} />)}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
