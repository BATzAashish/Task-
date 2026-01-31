import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'

interface UIContextType {
  sidebarCollapsed: boolean
  toggleSidebar: () => void
  rightSidebarVisible: boolean
  toggleRightSidebar: () => void
}

const UIContext = createContext<UIContextType | undefined>(undefined)

export const UIProvider = ({ children }: { children: ReactNode }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [rightSidebarVisible, setRightSidebarVisible] = useState(true)

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed)
  }

  const toggleRightSidebar = () => {
    setRightSidebarVisible(!rightSidebarVisible)
  }

  return (
    <UIContext.Provider
      value={{
        sidebarCollapsed,
        toggleSidebar,
        rightSidebarVisible,
        toggleRightSidebar,
      }}
    >
      {children}
    </UIContext.Provider>
  )
}

export const useUI = () => {
  const context = useContext(UIContext)
  if (!context) {
    throw new Error('useUI must be used within UIProvider')
  }
  return context
}
