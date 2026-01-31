import { NavLink } from 'react-router-dom'
import { Home, Search, Library, Plus, Heart, ChevronLeft, ChevronRight } from 'lucide-react'
import { useUI } from '../contexts/UIContext'

const Sidebar = () => {
  const { sidebarCollapsed, toggleSidebar } = useUI()

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Search, label: 'Search', path: '/search' },
    { icon: Library, label: 'Your Library', path: '/library' },
  ]

  const playlists = [
    { id: '1', name: 'Liked Songs' },
    { id: '2', name: 'Daily Mix 1' },
    { id: '3', name: 'Chill Vibes' },
    { id: '4', name: 'Workout' },
    { id: '5', name: 'Focus' },
  ]

  return (
    <aside
      className={`bg-black ${
        sidebarCollapsed ? 'w-16' : 'w-60'
      } transition-all duration-300 flex flex-col h-full`}
    >
      {/* Logo and Collapse Button */}
      <div className="p-6 flex items-center justify-between">
        {!sidebarCollapsed && (
          <span className="text-white text-2xl font-bold">Spotify</span>
        )}
        <button
          onClick={toggleSidebar}
          className="text-gray-400 hover:text-white p-1 rounded-full hover:bg-gray-800"
        >
          {sidebarCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-4 px-3 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-gray-800 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-gray-800'
                  }`
                }
              >
                <item.icon size={24} />
                {!sidebarCollapsed && <span className="font-semibold">{item.label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>

        {!sidebarCollapsed && (
          <>
            {/* Create Playlist & Liked Songs */}
            <div className="mt-6 space-y-2">
              <button className="flex items-center gap-4 px-3 py-3 text-gray-400 hover:text-white w-full rounded-lg hover:bg-gray-800 transition-colors">
                <div className="w-6 h-6 bg-gray-300 flex items-center justify-center rounded">
                  <Plus size={16} className="text-black" />
                </div>
                <span className="font-semibold">Create Playlist</span>
              </button>

              <button className="flex items-center gap-4 px-3 py-3 text-gray-400 hover:text-white w-full rounded-lg hover:bg-gray-800 transition-colors">
                <div className="w-6 h-6 bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center rounded">
                  <Heart size={16} className="text-white" fill="white" />
                </div>
                <span className="font-semibold">Liked Songs</span>
              </button>
            </div>

            {/* Playlists */}
            <div className="mt-6 pt-6 border-t border-gray-800">
              <ul className="space-y-2">
                {playlists.map((playlist) => (
                  <li key={playlist.id}>
                    <NavLink
                      to={`/playlist/${playlist.id}`}
                      className="block px-3 py-2 text-gray-400 hover:text-white transition-colors text-sm"
                    >
                      {playlist.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
      </nav>
    </aside>
  )
}

export default Sidebar
