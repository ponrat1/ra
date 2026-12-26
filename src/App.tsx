import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Rules from './pages/Rules'
import Events from './pages/Events'
import Maps from './pages/Maps'
import Cards from './pages/Cards'
import Dungeon from './pages/Dungeon'
import Gacha from './pages/Gacha'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])

  return null
}

export default function App() {
  return (
    <Layout>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/rules" element={<Rules />} />
        <Route path="/events" element={<Events />} />
        <Route path="/maps" element={<Maps />} />
        <Route path="/cards" element={<Cards />} />
        <Route path="/dungeon" element={<Dungeon />} />
        <Route path="/gacha" element={<Gacha />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </Layout>
  )
}
