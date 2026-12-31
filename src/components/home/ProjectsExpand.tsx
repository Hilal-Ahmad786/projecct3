'use client'

import { useState, type ReactNode } from 'react'

// On phones only the first cards are shown; a button reveals the rest.
// Cards marked data-extra stay visible from the md breakpoint up.
export default function ProjectsExpand({ children, moreLabel }: { children: ReactNode; moreLabel: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <div className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ${open ? '' : 'max-md:[&_[data-extra]]:hidden'}`}>{children}</div>
      {!open && (
        <div className="mt-8 md:hidden">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="w-full rounded-md border border-[#101828] px-5 py-3 text-[15px] font-medium text-[#101828] hover:bg-[#101828] hover:text-white transition-colors"
          >
            {moreLabel}
          </button>
        </div>
      )}
    </div>
  )
}
