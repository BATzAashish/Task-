import { useParams } from 'react-router-dom'
import { Play, Heart, MoreHorizontal, Clock } from 'lucide-react'

const Playlist = () => {
  const { id } = useParams()

  const playlist = {
    id: id,
    title: 'Chill Vibes',
    description: 'Relax and unwind with these chill tracks',
    cover: 'https://picsum.photos/seed/playlist/300',
    owner: 'Spotify',
    followers: '1,234,567',
    songs: 50,
    duration: '2 hr 45 min',
  }

  const tracks = [
    {
      id: '1',
      title: 'Blinding Lights',
      artist: 'The Weeknd',
      album: 'After Hours',
      duration: '3:20',
      addedAt: '5 days ago',
    },
    {
      id: '2',
      title: 'Levitating',
      artist: 'Dua Lipa',
      album: 'Future Nostalgia',
      duration: '3:23',
      addedAt: '1 week ago',
    },
    {
      id: '3',
      title: 'Save Your Tears',
      artist: 'The Weeknd',
      album: 'After Hours',
      duration: '3:35',
      addedAt: '2 weeks ago',
    },
    {
      id: '4',
      title: 'Peaches',
      artist: 'Justin Bieber',
      album: 'Justice',
      duration: '3:18',
      addedAt: '3 weeks ago',
    },
    {
      id: '5',
      title: 'Good 4 U',
      artist: 'Olivia Rodrigo',
      album: 'SOUR',
      duration: '2:58',
      addedAt: '1 month ago',
    },
  ]

  return (
    <div>
      {/* Playlist Header */}
      <div
        className="h-80 bg-gradient-to-b from-indigo-500 to-transparent p-8 
                   flex items-end gap-6"
      >
        <img
          src={playlist.cover}
          alt={playlist.title}
          className="w-56 h-56 shadow-2xl"
        />
        <div className="flex-1">
          <p className="text-sm font-semibold text-white mb-2">PLAYLIST</p>
          <h1 className="text-7xl font-bold text-white mb-6">{playlist.title}</h1>
          <p className="text-gray-200 mb-4">{playlist.description}</p>
          <div className="flex items-center gap-2 text-sm text-white">
            <span className="font-semibold">{playlist.owner}</span>
            <span>•</span>
            <span>{playlist.followers} likes</span>
            <span>•</span>
            <span>{playlist.songs} songs</span>
            <span className="text-gray-300">• {playlist.duration}</span>
          </div>
        </div>
      </div>

      {/* Actions Bar */}
      <div className="bg-gradient-to-b from-gray-900/90 to-gray-900 p-8">
        <div className="flex items-center gap-6 mb-8">
          <button className="w-14 h-14 bg-spotify-green rounded-full flex items-center 
                           justify-center hover:scale-105 transition">
            <Play size={28} className="text-black ml-1" fill="currentColor" />
          </button>
          <button className="text-gray-400 hover:text-white transition">
            <Heart size={32} />
          </button>
          <button className="text-gray-400 hover:text-white transition">
            <MoreHorizontal size={32} />
          </button>
        </div>

        {/* Track List Header */}
        <div className="grid grid-cols-[16px_4fr_3fr_2fr_1fr] gap-4 px-4 py-2 
                       border-b border-gray-800 text-gray-400 text-sm mb-4">
          <div>#</div>
          <div>TITLE</div>
          <div>ALBUM</div>
          <div>DATE ADDED</div>
          <div className="flex justify-end">
            <Clock size={16} />
          </div>
        </div>

        {/* Track List */}
        <div className="space-y-1">
          {tracks.map((track, index) => (
            <div
              key={track.id}
              className="grid grid-cols-[16px_4fr_3fr_2fr_1fr] gap-4 px-4 py-2 
                       rounded group hover:bg-gray-800 transition"
            >
              <div className="text-gray-400 text-sm flex items-center">
                <span className="group-hover:hidden">{index + 1}</span>
                <Play
                  size={16}
                  className="hidden group-hover:block text-white"
                  fill="currentColor"
                />
              </div>
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 bg-gray-700 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-white truncate">{track.title}</p>
                  <p className="text-gray-400 text-sm truncate">{track.artist}</p>
                </div>
              </div>
              <div className="flex items-center text-gray-400 text-sm truncate">
                {track.album}
              </div>
              <div className="flex items-center text-gray-400 text-sm">
                {track.addedAt}
              </div>
              <div className="flex items-center justify-end gap-4">
                <button className="opacity-0 group-hover:opacity-100 text-gray-400 
                                 hover:text-white transition">
                  <Heart size={16} />
                </button>
                <span className="text-gray-400 text-sm">{track.duration}</span>
                <button className="opacity-0 group-hover:opacity-100 text-gray-400 
                                 hover:text-white transition">
                  <MoreHorizontal size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Playlist
