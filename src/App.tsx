import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Dashboard } from './pages/Dashboard'
import { Bikes } from './pages/Bikes'
import { Spots } from './pages/Spots'
import { Sessions } from './pages/Sessions'
import { Compare } from './pages/Compare'
import { Trips } from './pages/Trips'

export default function App() {
  const [dark, setDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('bike-decisions:theme')
    if (saved) return saved === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('bike-decisions:theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <BrowserRouter>
      <Layout dark={dark} onToggleDark={() => setDark((d) => !d)}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/bikes" element={<Bikes />} />
          <Route path="/spots" element={<Spots />} />
          <Route path="/sessions" element={<Sessions />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/trips" element={<Trips />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
