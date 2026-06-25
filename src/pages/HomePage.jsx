import Hero from '../components/Hero'
import Features from '../components/Features'
import RatesAndSend from '../components/RatesAndSend'

export default function HomePage({ onNavigate, user, onAuthOpen }) {
  return (
    <>
      <div className="dark-section">
        <Hero onNavigate={onNavigate} user={user} onAuthOpen={onAuthOpen} />
      </div>
      <Features />
      <RatesAndSend onNavigate={onNavigate} />
    </>
  )
}
