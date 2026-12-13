'use client'

import { imgSrc } from '@/lib/imgSrc'

interface Props {
  className?: string
  children?: React.ReactNode
}

export const RESUME_URL = imgSrc('/Maitri_Patel_Resume.pdf')

// Same button as before, but instead of forcing a file download it opens the
// CV in the browser's PDF viewer (new tab). Visitors can download from there.
export default function DownloadResumeButton({ className, children }: Props) {
  const handleOpen = () => {
    window.open(RESUME_URL, '_blank', 'noopener,noreferrer')
  }

  return (
    <button type="button" onClick={handleOpen} className={className}>
      {children ?? 'Download CV'}
    </button>
  )
}
