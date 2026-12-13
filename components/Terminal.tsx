'use client'

import { useState, useEffect, useRef, KeyboardEvent } from 'react'
import { motion } from 'framer-motion'
import { resumeData } from '@/lib/resume'
import { RESUME_URL } from './DownloadResumeButton'
type Line = { type: 'input' | 'output' | 'error'; text: string }

const RESPONSES: Record<string, string[]> = {
  whoami: [
    `  ${resumeData.name} — ${resumeData.title}`,
    '  Software Developer @ Kenexai (Ahmedabad).',
    '  Software Developer intern Dec 2024 – June 2026 → full-time June 2026.',
    '  React.js · Next.js · Django REST · PostgreSQL',
  ],
  skills: [
    '  Languages  → JavaScript, Python, Java, SQL',
    '  Web        → React.js, Next.js, Node.js, Express.js, Django, Tailwind',
    '  Databases  → PostgreSQL, MySQL, MongoDB, SQLite',
    '  Tools      → Git, GitHub, VS Code',
  ],
  projects: [
    '  1. RCF Platform   Assessment & hiring        (React, Django REST, PostgreSQL)',
    '  2. DataSetu       Data migration platform    (Next.js, shadcn/ui)',
    '  3. BookNGo        Travel booking             (React, Django REST, PostgreSQL)',
    '  4. DBQuery        AI dataset chatbot         (React.js)',
  ],
  experience: [
    '  Kenexai  · Software Developer              June 2026 – Present',
    '  Kenexai  · Software Developer (Internship) Dec 2024 – June 2026',
  ],
  education: [
    '  BE Computer Engineering · LJ University, Ahmedabad  (2022–2026 · CGPA 9.02)',
  ],
  contact: [
    resumeData.contact.email && `  Email     → ${resumeData.contact.email}`,
    resumeData.contact.phone && `  Phone     → ${resumeData.contact.phone}`,
    resumeData.contact.linkedin && `  LinkedIn  → ${resumeData.contact.linkedin}`,
    resumeData.contact.github && `  GitHub    → ${resumeData.contact.github}`,
  ].filter(Boolean) as string[],
  resume: [
    '  Opening my CV in a new tab...',
    '  You can download it from the PDF viewer.',
  ],
  help: [
    '  Available commands:',
    '  whoami      Who is Maitri?',
    '  skills      Tech stack overview',
    '  projects    Featured projects',
    '  experience  Work history',
    '  education   Academic background',
    '  contact     Get in touch',
    '  resume      Download CV',
    '  clear       Clear terminal',
  ],
}

const BOOT_LINES = [
  'Maitri Portfolio OS v1.0.0',
  "Type 'help' to see available commands.",
  '',
]

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>([])
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [histIdx, setHistIdx] = useState(-1)
  const [booted, setBooted] = useState(false)
  const bodyRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    let i = 0
    let timer: ReturnType<typeof setTimeout> | undefined
    setLines([])
    const tick = () => {
      if (i < BOOT_LINES.length) {
        const text = BOOT_LINES[i]
        setLines((prev) => [...prev, { type: 'output', text }])
        i++
        timer = setTimeout(tick, 120)
      } else {
        setBooted(true)
      }
    }
    tick()
    // Cleanup stops the boot sequence from running twice (React Strict Mode in dev).
    return () => {
      if (timer) clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    const body = bodyRef.current
    if (body) body.scrollTop = body.scrollHeight
  }, [lines])

  const runCommand = async (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase()
    setLines((prev) => [...prev, { type: 'input', text: `$ ${cmd}` }])
    setHistory((h) => [cmd, ...h].slice(0, 50))
    setHistIdx(-1)

    if (trimmed === 'clear') {
      setLines([])
      return
    }
    if (trimmed === '') return

    const response = RESPONSES[trimmed]
    if (response) {
      if (trimmed === 'resume') {
        setLines((prev) => [...prev, ...response.map((t) => ({ type: 'output' as const, text: t }))])
        window.open(RESUME_URL, '_blank', 'noopener,noreferrer')
      } else {
        setLines((prev) => [...prev, ...response.map((t) => ({ type: 'output' as const, text: t }))])
      }
    } else {
      setLines((prev) => [
        ...prev,
        { type: 'error', text: `  command not found: ${trimmed}. Type 'help' for options.` },
      ])
    }
  }

  const handleKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      runCommand(input)
      setInput('')
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const next = Math.min(histIdx + 1, history.length - 1)
      setHistIdx(next)
      setInput(history[next] ?? '')
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const next = Math.max(histIdx - 1, -1)
      setHistIdx(next)
      setInput(next === -1 ? '' : history[next])
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1.4 }}
      className="block w-full max-w-2xl mx-auto mt-8 sm:mt-10"
      onClick={() => inputRef.current?.focus({ preventScroll: true })}
    >
      <div className="flex items-center gap-2 px-4 py-2.5 bg-zinc-800 rounded-t-xl border border-white/10 border-b-0">
        <span className="w-3 h-3 rounded-full bg-red-500/80" />
        <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
        <span className="w-3 h-3 rounded-full bg-green-500/80" />
        <span className="ml-2 text-xs text-zinc-400 font-mono">maitri@portfolio — terminal</span>
      </div>

      <div ref={bodyRef} className="bg-zinc-900/95 border border-white/10 border-t-0 rounded-b-xl p-3 sm:p-4 h-44 sm:h-64 overflow-y-auto font-mono text-xs sm:text-sm cursor-text">
        {lines.map((line, i) => (
          <div
            key={i}
            className={
              line.type === 'input'
                ? 'text-indigo-400 mb-0.5'
                : line.type === 'error'
                ? 'text-red-400 mb-0.5'
                : 'text-zinc-300 mb-0.5'
            }
          >
            {line.text || ' '}
          </div>
        ))}

        {booted && (
          <div className="flex items-center gap-1 text-indigo-400">
            <span>$</span>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              className="flex-1 bg-transparent outline-none text-zinc-100 caret-indigo-400 ml-1"
              autoComplete="off"
              spellCheck={false}
              aria-label="Terminal input"
            />
          </div>
        )}
      </div>
    </motion.div>
  )
}
