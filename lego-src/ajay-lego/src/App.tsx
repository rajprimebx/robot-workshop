import { HashRouter, Route, Routes, useParams } from 'react-router-dom'
import { CollectionPage } from './pages/CollectionPage'
import { HomePage } from './pages/HomePage'
import { ManualPage } from './pages/ManualPage'
import { TrophyPage } from './pages/TrophyPage'

/** A new build starts fresh, even when the address changes in place. */
function FreshManual() {
  const { id } = useParams()
  return <ManualPage key={id} />
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/manual/:id" element={<FreshManual />} />
        <Route path="/trophies" element={<TrophyPage />} />
        <Route path="/collection" element={<CollectionPage />} />
      </Routes>
    </HashRouter>
  )
}
