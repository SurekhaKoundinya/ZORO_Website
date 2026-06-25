import { useState } from 'react'
import { Link } from 'react-router-dom'

const links = [
  'Home',
  'Exchange',
  'Send Money',
  'Business',
  'Rates',
  'About Us',
  'Help'
]

export default function Navbar() {
  const [active, setActive] = useState('Home')

  return (
    <nav className="navbar container">
      <Link to="/" className="logo">
        <span className="logo-mark">Z</span>
        ZORO
      </Link>

      <ul className="nav-links">
        {links.map((link) => (
          <li key={link}>
            <a
              href="#"
              className={active === link ? 'active' : ''}
              onClick={(e) => {
                e.preventDefault()
                setActive(link)
              }}
            >
              {link}
            </a>
          </li>
        ))}
      </ul>

      <div className="nav-right">
       <Link to="/language">
  🌐 English ▼
</Link>

        <Link to="/login">
          <button className="btn btn-ghost">
            Login
          </button>
        </Link>

        <Link to="/signup">
          <button className="btn btn-primary">
            Sign Up
          </button>
        </Link>
      </div>
    </nav>
  )
}
