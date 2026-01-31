import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import RightSidebar from './RightSidebar'
import PlayerBar from './PlayerBar'
import { useUI } from '../contexts/UIContext'

const MainLayout = () => {
  const { rightSidebarVisible } = useUI()

  return (
    <div className="h-screen flex flex-col bg-gray-900">
      {/* Main Content Area - 3 Panel Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-gradient-to-b from-gray-800 to-gray-900">
          <Outlet />
        </main>

        {/* Right Sidebar */}
        {rightSidebarVisible && <RightSidebar />}
      </div>

      {/* Bottom Player Bar */}
      <PlayerBar />
    </div>
  )
}

export default MainLayout
