import { Search as SearchIcon, X } from 'lucide-react'
import { useState } from 'react'

const Search = () => {
  const [searchQuery, setSearchQuery] = useState('')

  const categories = [
    { id: '1', name: 'Pop', color: 'bg-pink-500', image: 'https://picsum.photos/seed/cat1/300' },
    { id: '2', name: 'Hip-Hop', color: 'bg-red-500', image: 'https://picsum.photos/seed/cat2/300' },
    { id: '3', name: 'Rock', color: 'bg-orange-500', image: 'https://picsum.photos/seed/cat3/300' },
    { id: '4', name: 'Latin', color: 'bg-yellow-500', image: 'https://picsum.photos/seed/cat4/300' },
    { id: '5', name: 'Electronic', color: 'bg-green-500', image: 'https://picsum.photos/seed/cat5/300' },
    { id: '6', name: 'Jazz', color: 'bg-blue-500', image: 'https://picsum.photos/seed/cat6/300' },
    { id: '7', name: 'Classical', color: 'bg-indigo-500', image: 'https://picsum.photos/seed/cat7/300' },
    { id: '8', name: 'Country', color: 'bg-purple-500', image: 'https://picsum.photos/seed/cat8/300' },
  ]

  return (
    <div className="p-8">
      {/* Search Header */}
      <div className="mb-8">
        <div className="relative max-w-md">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={24} />
          <input
            type="text"
            placeholder="What do you want to listen to?"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-14 pr-12 py-3 bg-white rounded-full text-black 
                     placeholder-gray-500 focus:outline-none focus:ring-2 
                     focus:ring-white"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 
                       hover:text-gray-700"
            >
              <X size={20} />
            </button>
          )}
        </div>
      </div>

      {/* Browse Categories */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-6">Browse all</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {categories.map((category) => (
            <div
              key={category.id}
              className={`${category.color} rounded-lg overflow-hidden cursor-pointer 
                         hover:scale-105 transition-transform aspect-square relative`}
            >
              <div className="p-4 h-full flex flex-col justify-between">
                <h3 className="text-white text-2xl font-bold">{category.name}</h3>
                <div className="w-24 h-24 -rotate-12 translate-x-4 translate-y-2">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover rounded shadow-lg"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Search
