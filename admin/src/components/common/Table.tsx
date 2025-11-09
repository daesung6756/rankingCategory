'use client'

import { ReactNode } from 'react'

interface TableWrapProps {
  children: ReactNode
}

export function TableWrap({ children }: TableWrapProps) {
  return (
    <div className="overflow-x-auto" dev-tools-id="TableWrap">
      <table className="min-w-full divide-y divide-gray-200">
        {children}
      </table>
    </div>
  )
}

interface TableThProps {
  children: ReactNode
  className?: string
}

export function TableTh({ children, className = '' }: TableThProps) {
  return (
    <th className={`px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider bg-gray-50 ${className}`}>
      {children}
    </th>
  )
}

interface TableTdProps {
  children: ReactNode
  className?: string
  align?: 'left' | 'center' | 'right'
}

export function TableTd({ children, className = '', align = 'center' }: TableTdProps) {
  const alignClass = align === 'left' ? 'text-left' : align === 'right' ? 'text-right' : 'text-center'
  return (
    <td className={`px-6 py-4 whitespace-nowrap text-sm text-gray-900 ${alignClass} ${className}`}>
      {children}
    </td>
  )
}

interface TableEmptyTdProps {
  colSpan: number
  message?: string
}

export function TableEmptyTd({ colSpan, message = '데이터가 없습니다.' }: TableEmptyTdProps) {
  return (
    <tr>
      <td colSpan={colSpan} className="px-6 py-12 text-center text-sm text-gray-500">
        <div className="flex flex-col items-center space-y-2">
          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
          </svg>
          <p>{message}</p>
        </div>
      </td>
    </tr>
  )
}
