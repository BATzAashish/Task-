import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Shuffle, 
  Repeat,
  Volume2,
  VolumeX,
  Mic2,
  ListMusic,
  Maximize2
} from 'lucide-react'
import { usePlayer } from '../contexts/PlayerContext'
import { useState } from 'react'

const PlayerBar = () => {
  const { currentTrack, isPlaying, volume, setIsPlaying, setVolume } = usePlayer()
  const [isMuted, setIsMuted] = useState(false)

  const togglePlay = () => {
    setIsPlaying(!isPlaying)
  }

  const next = () => {
    // Next track logic
  }

  const previous = () => {
    // Previous track logic
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseInt(e.target.value)
    setVolume(newVolume)
    if (newVolume > 0) setIsMuted(false)
  }

  const toggleMute = () => {
    setIsMuted(!isMuted)
  }

  return (
    <footer className="h-24 bg-black border-t border-gray-800 px-4 flex items-center justify-between">
      {/* Current Track Info */}
      <div className="flex items-center gap-4 w-80">
        {currentTrack ? (
          <>
            <div className="w-14 h-14 bg-gray-800 rounded flex-shrink-0">
              <img
                src={currentTrack.coverUrl}
                alt={currentTrack.title}
                className="w-full h-full object-cover rounded"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-semibold truncate">
                {currentTrack.title}
              </p>
              <p className="text-gray-400 text-xs truncate">{currentTrack.artist}</p>
            </div>
          </>
        ) : (
          <div className="text-gray-500 text-sm">No track playing</div>
        )}
      </div>

      {/* Playback Controls */}
      <div className="flex flex-col items-center gap-2 flex-1 max-w-2xl">
        <div className="flex items-center gap-4">
          <button className="text-gray-400 hover:text-white transition">
            <Shuffle size={16} />
          </button>
          <button
            onClick={previous}
            className="text-gray-400 hover:text-white transition"
          >
            <SkipBack size={20} fill="currentColor" />
          </button>
          <button
            onClick={togglePlay}
            className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:scale-105 transition"
          >
            {isPlaying ? (
              <Pause size={20} className="text-black" fill="currentColor" />
            ) : (
              <Play size={20} className="text-black ml-0.5" fill="currentColor" />
            )}
          </button>
          <button
            onClick={next}
            className="text-gray-400 hover:text-white transition"
          >
            <SkipForward size={20} fill="currentColor" />
          </button>
          <button className="text-gray-400 hover:text-white transition">
            <Repeat size={16} />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center gap-2 w-full">
          <span className="text-xs text-gray-400 w-10 text-right">
            {formatTime(0)}
          </span>
          <div className="flex-1 h-1 bg-gray-700 rounded-full group cursor-pointer">
            <div className="h-full bg-white rounded-full w-0 group-hover:bg-spotify-green transition" />
          </div>
          <span className="text-xs text-gray-400 w-10">
            {currentTrack ? formatTime(180) : '0:00'}
          </span>
        </div>
      </div>

      {/* Volume and Additional Controls */}
      <div className="flex items-center gap-3 w-80 justify-end">
        <button className="text-gray-400 hover:text-white transition hidden md:block">
          <Mic2 size={16} />
        </button>
        <button className="text-gray-400 hover:text-white transition hidden md:block">
          <ListMusic size={16} />
        </button>
        <button onClick={toggleMute} className="text-gray-400 hover:text-white transition">
          {isMuted || volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
        <input
          type="range"
          min="0"
          max="100"
          value={isMuted ? 0 : volume}
          onChange={handleVolumeChange}
          className="w-24 h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer hidden md:block
                     [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 
                     [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full 
                     [&::-webkit-slider-thumb]:bg-white hover:[&::-webkit-slider-thumb]:scale-110"
        />
        <button className="text-gray-400 hover:text-white transition hidden lg:block">
          <Maximize2 size={16} />
        </button>
      </div>
    </footer>
  )
}

export default PlayerBar
