import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { PlayerProvider } from './contexts/PlayerContext'
import { UIProvider } from './contexts/UIContext'
import MainLayout from './components/MainLayout'
import Home from './pages/Home'
import Search from './pages/Search'
import Library from './pages/Library'
import Playlist from './pages/Playlist'

function App() {
  return (
    <BrowserRouter>
      <PlayerProvider>
        <UIProvider>
          <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Home />} />
              <Route path="search" element={<Search />} />
              <Route path="library" element={<Library />} />
              <Route path="playlist/:id" element={<Playlist />} />
            </Route>
          </Routes>
        </UIProvider>
      </PlayerProvider>
    </BrowserRouter>
  )
}

export default App
