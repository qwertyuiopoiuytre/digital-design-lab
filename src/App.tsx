import { Routes, Route } from 'react-router-dom'
import Layout from '@/components/layout/Layout'
import Home from '@/pages/Home'
import Portfolio from '@/pages/Portfolio'
import Industry from '@/pages/Industry'
import Lab from '@/pages/Lab'
import OpenSource from '@/pages/OpenSource'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/industry" element={<Industry />} />
        <Route path="/lab" element={<Lab />} />
        <Route path="/opensource" element={<OpenSource />} />
      </Route>
    </Routes>
  )
}
