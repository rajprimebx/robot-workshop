import { HashRouter, Route, Routes } from 'react-router-dom'
import { CollectionPage } from './pages/CollectionPage'
import { HomePage } from './pages/HomePage'
import { ManualPage } from './pages/ManualPage'
import { TrophyPage } from './pages/TrophyPage'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/manual/:id" element={<ManualPage />} />
        <Route path="/trophies" element={<TrophyPage />} />
        <Route path="/collection" element={<CollectionPage />} />
      </Routes>
    </HashRouter>
  )
}
