import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { HiMail } from 'react-icons/hi'
import { resumeData } from '@/lib/resume'

const socialLinks = [
  resumeData.contact.github && {
    icon: FaGithub,
    href: `https://${resumeData.contact.github}`,
    label: 'GitHub',
  },
  resumeData.contact.linkedin && {
    icon: FaLinkedin,
    href: `https://${resumeData.contact.linkedin}`,
    label: 'LinkedIn',
  },
  resumeData.contact.email && {
    icon: HiMail,
    href: `mailto:${resumeData.contact.email}`,
    label: 'Email',
  },
].filter(Boolean) as { icon: typeof FaGithub; href: string; label: string }[]

export default function Footer() {
  return (
    <footer className="py-8 px-4 border-t border-black/5 dark:border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} Maitri Patel. All rights reserved.
        </p>
        {socialLinks.length > 0 && (
          <div className="flex items-center gap-5">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.label !== 'Email' ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={link.label}
                className="text-slate-500 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors text-xl"
              >
                <link.icon />
              </a>
            ))}
          </div>
        )}
      </div>
    </footer>
  )
}
