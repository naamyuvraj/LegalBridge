'use client'

import { ReactNode } from 'react'

export default function Page({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="page bg-white shadow-xl mb-10"
      style={{
        width: "816px",
        height: "1056px",
      }}
    >
      <div
        style={{
          padding: "96px",
          boxSizing: "border-box",
          height: "100%",
        }}
      >
        {children}
      </div>
    </div>
  )
}
