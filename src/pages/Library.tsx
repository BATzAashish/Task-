import { Link } from 'react-router-dom'

const Library = () => {
  const items = [
    {
      id: '1',
      title: 'Liked Songs',
      type: 'Playlist',
      creator: 'You',
      cover: 'https://picsum.photos/seed/lib1/100',
    },
    {
      id: '2',
      title: 'Daily Mix 1',
      type: 'Playlist',
      creator: 'Spotify',
      cover: 'https://picsum.photos/seed/lib2/100',
    },
    {
      id: '3',
      title: 'After Hours',
      type: 'Album',
      creator: 'The Weeknd',
      cover: 'https://picsum.photos/seed/lib3/100',
    },
    {
      id: '4',
      title: 'Discover Weekly',
      type: 'Playlist',
      creator: 'Spotify',
      cover: 'https://picsum.photos/seed/lib4/100',
    },
    {
      id: '5',
      title: 'Future Nostalgia',
      type: 'Album',
      creator: 'Dua Lipa',
      cover: 'https://picsum.photos/seed/lib5/100',
    },
    {
      id: '6',
      title: 'Chill Vibes',
      type: 'Playlist',
      creator: 'You',
      cover: 'https://picsum.photos/seed/lib6/100',
    },
    {
      id: '7',
      title: 'Workout Mix',
      type: 'Playlist',
      creator: 'Spotify',
      cover: 'https://picsum.photos/seed/lib7/100',
    },
    {
      id: '8',
      title: 'SOUR',
      type: 'Album',
      creator: 'Olivia Rodrigo',
      cover: 'https://picsum.photos/seed/lib8/100',
    },
    {
      id: '9',
      title: 'Release Radar',
      type: 'Playlist',
      creator: 'Spotify',
      cover: 'https://picsum.photos/seed/lib9/100',
    },
    {
      id: '10',
      title: 'Justice',
      type: 'Album',
      creator: 'Justin Bieber',
      cover: 'https://picsum.photos/seed/lib10/100',
    },
    {
      id: '11',
      title: 'Rock Classics',
      type: 'Playlist',
      creator: 'Spotify',
      cover: 'https://picsum.photos/seed/lib11/100',
    },
    {
      id: '12',
      title: 'Positions',
      type: 'Album',
      creator: 'Ariana Grande',
      cover: 'https://picsum.photos/seed/lib12/100',
    },
    {
      id: '13',
      title: 'Your Top Songs 2025',
      type: 'Playlist',
      creator: 'Spotify',
      cover: 'https://picsum.photos/seed/lib13/100',
    },
    {
      id: '14',
      title: 'folklore',
      type: 'Album',
      creator: 'Taylor Swift',
      cover: 'https://picsum.photos/seed/lib14/100',
    },
    {
      id: '15',
      title: 'Focus Flow',
      type: 'Playlist',
      creator: 'You',
      cover: 'https://picsum.photos/seed/lib15/100',
    },
    {
      id: '16',
      title: 'Happier Than Ever',
      type: 'Album',
      creator: 'Billie Eilish',
      cover: 'https://picsum.photos/seed/lib16/100',
    },
    {
      id: '17',
      title: 'Party Hits',
      type: 'Playlist',
      creator: 'Spotify',
      cover: 'https://picsum.photos/seed/lib17/100',
    },
    {
      id: '18',
      title: 'Planet Her',
      type: 'Album',
      creator: 'Doja Cat',
      cover: 'https://picsum.photos/seed/lib18/100',
    },
    {
      id: '19',
      title: 'Sleep Sounds',
      type: 'Playlist',
      creator: 'You',
      cover: 'https://picsum.photos/seed/lib19/100',
    },
    {
      id: '20',
      title: 'Certified Lover Boy',
      type: 'Album',
      creator: 'Drake',
      cover: 'https://picsum.photos/seed/lib20/100',
    },
  ]

  return (
    <div className="p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-white">Your Library</h1>
      </div>

      {/* Filter Buttons */}
      <div className="flex gap-2 mb-6 overflow-x-auto">
        <button className="px-4 py-2 bg-white/10 text-white rounded-full text-sm font-semibold 
                         whitespace-nowrap hover:bg-white/20 transition">
          Playlists
        </button>
        <button className="px-4 py-2 bg-white/10 text-white rounded-full text-sm font-semibold 
                         whitespace-nowrap hover:bg-white/20 transition">
          Artists
        </button>
        <button className="px-4 py-2 bg-white/10 text-white rounded-full text-sm font-semibold 
                         whitespace-nowrap hover:bg-white/20 transition">
          Albums
        </button>
      </div>

      {/* Library Items List */}
      <div className="space-y-2">
        {items.map((item) => (
          <Link
            key={item.id}
            to={`/playlist/${item.id}`}
            className="flex items-center gap-4 p-2 rounded-md hover:bg-white/10 
                     transition cursor-pointer group"
          >
            {/* 48x48px Cover Art */}
            <img
              src={item.cover}
              alt={item.title}
              className="w-12 h-12 rounded object-cover flex-shrink-0"
            />
            
            {/* Item Info */}
            <div className="flex-1 min-w-0">
              <p className="text-white font-medium truncate">{item.title}</p>
              <p className="text-gray-400 text-sm truncate">
                {item.type} • {item.creator}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Library
