import Language from "./pages/Language";

import Login from './pages/Login';
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import RatesAndSend from './components/RatesAndSend'
import TrustBar from './components/TrustBar'

import Signup from './pages/Signup'

function HomePage() {
  return (
    <>
      <header className="dark-section">
        <Navbar />
        <Hero />
      </header>

      <main>
        <Features />
        <RatesAndSend />
      </main>

      <TrustBar />
    </>
  )
}

export default function App() {
  return (
    <Routes>
  <Route path="/" element={<HomePage />} />
  <Route path="/signup" element={<Signup />} />
  <Route path="/login" element={<Login />} />
  <Route path="/language" element={<Language />} />
</Routes>
  )
}

