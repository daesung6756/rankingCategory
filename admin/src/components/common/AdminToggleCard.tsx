'use client'

import { ReactNode, useState } from 'react'

interface AdminToggleCardProps {
  title: string
  children: ReactNode
  defaultOpen?: boolean
  onToggle?: (isOpen: boolean) => void
}

export default function AdminToggleCard({ 
  title, 
  children, 
  defaultOpen = false,
  onToggle 
}: AdminToggleCardProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  const handleToggle = () => {
    const newState = !isOpen
    setIsOpen(newState)
    onToggle?.(newState)
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200" dev-tools-id="AdminToggleCard">
      <button
        onClick={handleToggle}
        className="w-full flex items-center px-6 py-4 hover:bg-gray-50 transition-colors"
      >
        <span className="text-lg mr-2">{isOpen ? '📂' : '📁'}</span>
        <h3 className="text-lg font-semibold text-gray-900 flex-1 text-left">{title}</h3>
        <svg 
          className={`w-5 h-5 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      
      {isOpen && (
        <div className="px-6 py-4 border-t border-gray-200">
          {children}
        </div>
      )}
    </div>
  )
}
