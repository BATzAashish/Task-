import { Play } from 'lucide-react'
import { Link } from 'react-router-dom'

const Home = () => {
  const quickAccessPlaylists = [
    {
      id: '1',
      title: 'Liked Songs',
      cover: 'https://picsum.photos/seed/quick1/300',
    },
    {
      id: '2',
      title: 'Daily Mix 1',
      cover: 'https://picsum.photos/seed/quick2/300',
    },
    {
      id: '3',
      title: 'Discover Weekly',
      cover: 'https://picsum.photos/seed/quick3/300',
    },
    {
      id: '4',
      title: 'Release Radar',
      cover: 'https://picsum.photos/seed/quick4/300',
    },
    {
      id: '5',
      title: 'Your Top Songs 2025',
      cover: 'https://picsum.photos/seed/quick5/300',
    },
    {
      id: '6',
      title: 'Recently Played',
      cover: 'https://picsum.photos/seed/quick6/300',
    },
  ]

  const madeForYouPlaylists = [
    {
      id: '7',
      title: 'Daily Mix 1',
      description: 'The Weeknd, Drake, Post Malone and more',
      cover: 'https://picsum.photos/seed/mfy1/300',
    },
    {
      id: '8',
      title: 'Daily Mix 2',
      description: 'Dua Lipa, Ariana Grande, Taylor Swift and more',
      cover: 'https://picsum.photos/seed/mfy2/300',
    },
    {
      id: '9',
      title: 'Discover Weekly',
      description: 'Your weekly mixtape of fresh music',
      cover: 'https://picsum.photos/seed/mfy3/300',
    },
    {
      id: '10',
      title: 'Release Radar',
      description: 'Catch all the latest music from artists you follow',
      cover: 'https://picsum.photos/seed/mfy4/300',
    },
    {
      id: '11',
      title: 'On Repeat',
      description: 'Songs you can\'t get enough of',
      cover: 'https://picsum.photos/seed/mfy5/300',
    },
    {
      id: '12',
      title: 'Repeat Rewind',
      description: 'songs you loved and forgot about',
      cover: 'https://picsum.photos/seed/mfy6/300',
    },
    {
      id: '13',
      title: 'Time Capsule',
      description: 'Throwback songs from your past',
      cover: 'https://picsum.photos/seed/mfy7/300',
    },
    {
      id: '14',
      title: 'Your Mix',
      description: 'A mix made just for you',
      cover: 'https://picsum.photos/seed/mfy8/300',
    },
  ]

  return (
    <div className="p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl md:text-4xl font-bold text-white">Good evening</h1>
      </div>

      {/* Quick Access Grid - 2 cols on mobile, 3 on desktop */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {quickAccessPlaylists.map((playlist) => (
          <Link
            key={playlist.id}
            to={`/playlist/${playlist.id}`}
            className="bg-gray-800 hover:bg-gray-700 rounded flex items-center gap-4 
                       cursor-pointer transition-all group overflow-hidden"
          >
            <img
              src={playlist.cover}
              alt={playlist.title}
              className="w-20 h-20 object-cover flex-shrink-0"
            />
            <p className="text-white font-semibold truncate flex-1 pr-2">
              {playlist.title}
            </p>
            <button className="w-12 h-12 bg-spotify-green rounded-full flex items-center 
                             justify-center opacity-0 group-hover:opacity-100 transition-all
                             translate-x-2 group-hover:translate-x-0 mr-4 shadow-xl
                             hover:scale-105">
              <Play size={24} className="text-black ml-1" fill="currentColor" />
            </button>
          </Link>
        ))}
      </div>

      {/* Made For You Section */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Made For You</h2>
          <button className="text-gray-400 hover:text-white text-sm font-semibold 
                           hover:underline transition">
            SEE ALL
          </button>
        </div>
        
        {/* Responsive Grid: 2 cols mobile, 3 tablet, 4 desktop, 5 xl screens */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
          {madeForYouPlaylists.map((playlist) => (
            <Link
              key={playlist.id}
              to={`/playlist/${playlist.id}`}
              className="bg-gray-800 p-4 rounded-lg hover:bg-gray-700 transition-all 
                         cursor-pointer group"
            >
              <div className="relative mb-4 overflow-hidden rounded-md">
                {/* Square aspect ratio cover art */}
                <div className="aspect-square">
                  <img
                    src={playlist.cover}
                    alt={playlist.title}
                    className="w-full h-full object-cover shadow-lg"
                  />
                </div>
                
                {/* Play button with animation from bottom */}
                <button 
                  className="absolute bottom-2 right-2 w-12 h-12 bg-spotify-green 
                           rounded-full flex items-center justify-center 
                           opacity-0 group-hover:opacity-100 
                           translate-y-4 group-hover:translate-y-0
                           transition-all duration-300 ease-out
                           shadow-2xl hover:scale-105"
                  onClick={(e) => {
                    e.preventDefault()
                    // Play logic here
                  }}
                >
                  <Play size={20} className="text-black ml-0.5" fill="currentColor" />
                </button>
              </div>
              
              <h3 className="text-white font-semibold mb-2 truncate">
                {playlist.title}
              </h3>
              <p className="text-gray-400 text-sm line-clamp-2 leading-snug">
                {playlist.description}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
