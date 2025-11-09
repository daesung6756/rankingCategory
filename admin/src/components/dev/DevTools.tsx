'use client'

import { useState, useEffect } from 'react'

interface DevToolsComponent {
  id: string
  name: string
  element: HTMLElement
  depth: number
  children: DevToolsComponent[]
  isExpanded: boolean
}

export default function DevTools() {
  // Development only
  if (process.env.NODE_ENV !== 'development') {
    return null
  }

  const [isOpen, setIsOpen] = useState(false)
  const [components, setComponents] = useState<DevToolsComponent[]>([])
  const [hoveredElement, setHoveredElement] = useState<HTMLElement | null>(null)
  const [isScanning, setIsScanning] = useState(false)
  const [currentPath, setCurrentPath] = useState('')

  // Get current path
  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCurrentPath(window.location.pathname)
    }
  }, [])

  // Scan components with dev-tools-id
  const scanComponents = () => {
    setIsScanning(true)
    
    // Find all elements with dev-tools-id
    const elements = document.querySelectorAll('[dev-tools-id]')
    const elementMap = new Map<HTMLElement, DevToolsComponent>()
    
    // Create component objects
    elements.forEach((el) => {
      const element = el as HTMLElement
      const id = element.getAttribute('dev-tools-id') || ''
      const name = id.split('.').pop() || id // Get last part after dot
      
      elementMap.set(element, {
        id,
        name,
        element,
        depth: 0,
        children: [],
        isExpanded: true,
      })
    })

    // Build tree structure
    const roots: DevToolsComponent[] = []
    
    elementMap.forEach((component, element) => {
      let parent: HTMLElement | null = element.parentElement
      let foundParent = false
      
      // Find parent with dev-tools-id
      while (parent) {
        if (parent.hasAttribute('dev-tools-id')) {
          const parentComponent = elementMap.get(parent)
          if (parentComponent) {
            parentComponent.children.push(component)
            component.depth = parentComponent.depth + 1
            foundParent = true
            break
          }
        }
        parent = parent.parentElement
      }
      
      // If no parent found, it's a root
      if (!foundParent) {
        roots.push(component)
      }
    })

    setComponents(roots)
    setIsScanning(false)
  }

  // Highlight element on hover
  const handleMouseEnter = (element: HTMLElement) => {
    setHoveredElement(element)
    element.style.outline = '2px solid #60a5fa'
    element.style.outlineOffset = '2px'
  }

  const handleMouseLeave = (element: HTMLElement) => {
    setHoveredElement(null)
    element.style.outline = ''
    element.style.outlineOffset = ''
  }

  // Toggle expand/collapse
  const toggleExpand = (component: DevToolsComponent) => {
    component.isExpanded = !component.isExpanded
    setComponents([...components]) // Force re-render
  }

  // Copy to clipboard
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    // Optional: Show toast notification
  }

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (hoveredElement) {
        hoveredElement.style.outline = ''
        hoveredElement.style.outlineOffset = ''
      }
    }
  }, [hoveredElement])

  // Render component tree
  const renderComponent = (component: DevToolsComponent, index: number = 0, parentId: string = '') => {
    const hasChildren = component.children.length > 0
    const marginLeft = component.depth * 20
    // Create unique key by combining parent path with index
    const uniqueKey = parentId ? `${parentId}.${index}` : `root-${index}`

    return (
      <div key={uniqueKey}>
        <div
          className="flex items-center h-9 px-3 hover:bg-[#2a2a2a] cursor-pointer group transition-colors"
          style={{ marginLeft: `${marginLeft}px` }}
          onMouseEnter={() => handleMouseEnter(component.element)}
          onMouseLeave={() => handleMouseLeave(component.element)}
        >
          {/* Expand/Collapse Icon */}
          <button
            onClick={(e) => {
              e.stopPropagation()
              toggleExpand(component)
            }}
            className="mr-2 text-[#888] hover:text-[#e5e5e5] w-4 flex-shrink-0"
          >
            {hasChildren ? (component.isExpanded ? '▼' : '▶') : ' '}
          </button>

          {/* Component Name */}
          <span className="flex-1 text-sm font-mono text-[#e5e5e5] truncate">
            {component.name}
          </span>

          {/* Copy Button */}
          <button
            onClick={(e) => {
              e.stopPropagation()
              copyToClipboard(component.id)
            }}
            className="ml-2 text-[#888] hover:text-[#60a5fa] opacity-0 group-hover:opacity-100 transition-opacity"
            title="Copy component ID"
          >
            📋
          </button>
        </div>

        {/* Children */}
        {hasChildren && component.isExpanded && (
          <div>
            {component.children.map((child, childIndex) => renderComponent(child, childIndex, uniqueKey))}
          </div>
        )}
      </div>
    )
  }

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed left-5 top-[100px] w-14 h-14 rounded-full bg-[#3a3a3a] hover:bg-[#4a4a4a] text-white shadow-lg flex items-center justify-center text-2xl transition-all duration-300 ease-in-out z-[9999] ${
          isOpen ? 'translate-x-[400px]' : 'translate-x-0'
        }`}
        title={isOpen ? "Close DevTools" : "Open DevTools"}
      >
        🛠️
      </button>

      {/* DevTools Panel */}
      <div
        className={`fixed left-0 top-[100px] w-[400px] max-h-[calc(100vh-120px)] bg-[#1a1a1a] border-r border-[#333] shadow-2xl flex flex-col z-[9998] overflow-hidden transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
          {/* Header */}
          <div className="flex items-center justify-between h-12 px-4 bg-[#1a1a1a] border-b border-[#333]">
            <h3 className="text-sm font-semibold text-[#e5e5e5]">DevTools</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-[#888] hover:text-[#e5e5e5] text-lg"
            >
              ✕
            </button>
          </div>

          {/* Page Info */}
          <div className="px-4 py-3 bg-[#252525] border-b border-[#333]">
            <div className="flex items-center gap-2">
              <span className="text-lg">📍</span>
              <div>
                <div className="text-xs text-[#888]">현재 페이지</div>
                <div className="text-sm font-mono text-[#e5e5e5]">{currentPath}</div>
              </div>
            </div>
          </div>

          {/* Component List */}
          <div className="flex-1 overflow-hidden flex flex-col">
            {/* Section Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#1a1a1a] border-b border-[#333]">
              <h4 className="text-sm font-medium text-[#e5e5e5]">컴포넌트 사용현황</h4>
              <button
                onClick={scanComponents}
                disabled={isScanning}
                className="text-[#888] hover:text-[#60a5fa] disabled:opacity-50 transition-colors"
                title="Reload components"
              >
                {isScanning ? '⏳' : '🔄'}
              </button>
            </div>

            {/* Component Tree */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden">
              {components.length === 0 ? (
                <div className="p-4 text-center text-sm text-[#888]">
                  리로드 버튼을 눌러 컴포넌트를 스캔하세요
                </div>
              ) : (
                <div className="py-2">
                  {components.map((component: DevToolsComponent, index: number) => renderComponent(component, index))}
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="px-4 py-2 bg-[#252525] border-t border-[#333] text-xs text-[#888] text-center">
            {components.length > 0 && `${countComponents(components)} components found`}
          </div>
        </div>
    </>
  )
}

// Count total components including children
function countComponents(components: DevToolsComponent[]): number {
  let count = 0
  components.forEach((component) => {
    count += 1
    if (component.children.length > 0) {
      count += countComponents(component.children)
    }
  })
  return count
}
