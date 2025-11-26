import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import DaftarAntrian from './pages/DaftarAntrian'
import AntrianStatus from './pages/AntrianStatus'
import PetugasLogin from './pages/PetugasLogin'
import PetugasDashboard from './pages/PetugasDashboard'
import AntrianDetail from './pages/AntrianDetail'
import Monitor from './pages/Monitor'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/daftar" element={<DaftarAntrian />} />
        <Route path="/antrian/:id" element={<AntrianStatus />} />
        <Route path="/petugas/login" element={<PetugasLogin />} />
        <Route path="/petugas/dashboard" element={<PetugasDashboard />} />
        <Route path="/petugas/antrian/:id" element={<AntrianDetail />} />
        <Route path="/monitor" element={<Monitor />} />
      </Routes>
    </Router>
  )
}

export default App



