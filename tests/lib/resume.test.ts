import { describe, it, expect } from 'vitest'
import { resumeData } from '@/lib/resume'

describe('resumeData', () => {
  it('has required identity fields', () => {
    expect(resumeData.name).toBe('Maitri Patel')
    expect(resumeData.title).toBe('Software Developer')
    expect(resumeData.experience[0].company).toBe('Kenexai')
    expect(resumeData.summary.length).toBeGreaterThan(20)
  })

  it('has experience, projects, education, and skills', () => {
    expect(resumeData.experience.length).toBeGreaterThan(0)
    expect(resumeData.projects.length).toBeGreaterThan(0)
    expect(resumeData.education.length).toBeGreaterThan(0)
    expect(resumeData.skills.length).toBeGreaterThan(0)
  })

  it('contact object exists', () => {
    const { contact } = resumeData
    expect(contact).toBeDefined()
    expect(typeof contact.email).toBe('string')
    expect(typeof contact.github).toBe('string')
    expect(typeof contact.linkedin).toBe('string')
  })
})
