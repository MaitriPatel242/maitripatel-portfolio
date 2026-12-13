'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionHeading from './SectionHeading'
import DownloadResumeButton from './DownloadResumeButton'
import { useTilt } from '@/lib/useTilt'

const stats = [
  { label: 'Years Experience', value: '2', numeric: 2 },
  { label: 'Projects Delivered', value: '5+', numeric: 5 },
  { label: 'Technologies', value: '12+', numeric: 12 },
  { label: 'Companies', value: '1', numeric: 1 },
]

function AnimatedCounter({ numeric, suffix, label }: { numeric: number; suffix: string; label: string }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const [count, setCount] = useState(0)
  const tilt = useTilt(6)

  useEffect(() => {
    if (!isInView) return
    let start: number | null = null
    const duration = 1200

    const step = (ts: number) => {
      if (!start) start = ts
      const progress = Math.min((ts - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * numeric))
      if (progress < 1) requestAnimationFrame(step)
      else setCount(numeric)
    }

    requestAnimationFrame(step)
  }, [isInView, numeric])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.4 }}
      {...tilt}
      className="p-6 rounded-xl bg-black/[0.03] dark:bg-white/5 border border-black/10 dark:border-white/10 hover:border-indigo-500/40 transition-colors duration-300"
    >
      <p className="text-5xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent tabular-nums">
        {count}{suffix}
      </p>
      <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 font-medium">{label}</p>
    </motion.div>
  )
}

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="py-24 px-4">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <SectionHeading number="01" title="About Me" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12 max-w-3xl"
        >
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">
            I am a{' '}
            <span className="text-indigo-500 dark:text-indigo-400 font-medium">Computer Engineering</span> graduate
            from LJ University, Ahmedabad, currently working as a{' '}
            <span className="text-indigo-500 dark:text-indigo-400 font-medium">Software Developer</span> at{' '}
            <span className="text-indigo-500 dark:text-indigo-400 font-medium">Kenexai</span>. I joined the company as
            an intern in December 2024 and was offered a full-time position in June 2026.
          </p>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg mt-4">
            I specialise in building scalable full-stack applications, including role-based dashboards, secure
            authentication flows, and data-driven interfaces. My core stack includes React.js, Next.js, Django REST
            Framework, and PostgreSQL.
          </p>
          <div className="mt-8">
            <DownloadResumeButton className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-70 disabled:cursor-wait text-white rounded-lg font-medium transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/25 hover:-translate-y-0.5">
              Download CV
            </DownloadResumeButton>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => {
            const suffix = stat.value.replace(/[0-9]/g, '')
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.08 }}
              >
                <AnimatedCounter numeric={stat.numeric} suffix={suffix} label={stat.label} />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
