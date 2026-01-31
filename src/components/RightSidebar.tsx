import { User, Clock, Heart } from 'lucide-react'

const RightSidebar = () => {
  const friendActivity = [
    {
      id: '1',
      name: 'John Doe',
      track: 'Blinding Lights',
      artist: 'The Weeknd',
      time: '2 hours ago',
    },
    {
      id: '2',
      name: 'Jane Smith',
      track: 'Shape of You',
      artist: 'Ed Sheeran',
      time: '3 hours ago',
    },
    {
      id: '3',
      name: 'Mike Johnson',
      track: 'Levitating',
      artist: 'Dua Lipa',
      time: '5 hours ago',
    },
    {
      id: '4',
      name: 'Sarah Williams',
      track: 'good 4 u',
      artist: 'Olivia Rodrigo',
      time: '6 hours ago',
    },
  ]

  return (
    <aside className="w-80 bg-black border-l border-gray-800 flex flex-col h-full hidden lg:flex">
      {/* Header */}
      <div className="p-6 border-b border-gray-800">
        <h2 className="text-white font-semibold text-lg">Friend Activity</h2>
      </div>

      {/* Friend Activity List */}
      <div className="flex-1 overflow-y-auto">
        {friendActivity.map((friend) => (
          <div
            key={friend.id}
            className="p-4 hover:bg-gray-900 transition-colors cursor-pointer"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center flex-shrink-0">
                <User size={20} className="text-gray-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-semibold truncate">
                  {friend.name}
                </p>
                <p className="text-gray-400 text-xs truncate mt-1">
                  {friend.track}
                </p>
                <p className="text-gray-500 text-xs truncate">{friend.artist}</p>
                <div className="flex items-center gap-1 mt-2 text-gray-500 text-xs">
                  <Clock size={12} />
                  <span>{friend.time}</span>
                </div>
              </div>
              <button className="text-gray-400 hover:text-white flex-shrink-0">
                <Heart size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-800">
        <p className="text-gray-400 text-xs text-center">
          Connect with friends to see what they're listening to
        </p>
      </div>
    </aside>
  )
}

export default RightSidebar
