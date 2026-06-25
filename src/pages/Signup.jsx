import './Signup.css'
import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Signup() {
  const [showPassword, setShowPassword]        = useState(false)
  const [showConfirm, setShowConfirm]          = useState(false)
  const [agreed, setAgreed]                    = useState(false)
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: hook up your auth logic here
    console.log('Signup submitted', form)
  }

  return (
    <div className="signup-page">

      {/* ── Navbar ── */}
      <nav className="signup-nav">
        <Link to="/" className="logo">
          <span className="logo-mark">Z</span>
          ZORO
        </Link>
        <Link to="/" className="signup-back">
          ← Back to Home
        </Link>
      </nav>

      {/* ── Body ── */}
      <div className="signup-body">

        {/* ── Left: Form ── */}
        <div className="signup-left">
          <h1 className="signup-heading">
            Create Your <span className="signup-heading-accent">Account</span>
          </h1>
          <p className="signup-subtext">
            Join thousands exchanging money worldwide securely.
          </p>

          <form onSubmit={handleSubmit} className="signup-form" noValidate>

            {/* Full Name */}
            <div className="form-field">
              <label className="form-label" htmlFor="fullName">Full Name</label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                placeholder="John Doe"
                value={form.fullName}
                onChange={handle}
                className="form-input"
                required
              />
            </div>

            {/* Email */}
            <div className="form-field">
              <label className="form-label" htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="john@example.com"
                value={form.email}
                onChange={handle}
                className="form-input"
                required
              />
            </div>

            {/* Password */}
            <div className="form-field">
              <label className="form-label" htmlFor="password">Password</label>
              <div className="input-wrap">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Min. 8 characters"
                  value={form.password}
                  onChange={handle}
                  className="form-input"
                  required
                />
                <button
                  type="button"
                  className="eye-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? '🙈' : '👁'}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="form-field">
              <label className="form-label" htmlFor="confirmPassword">Confirm Password</label>
              <div className="input-wrap">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirm ? 'text' : 'password'}
                  placeholder="Re-enter your password"
                  value={form.confirmPassword}
                  onChange={handle}
                  className="form-input"
                  required
                />
                <button
                  type="button"
                  className="eye-btn"
                  onClick={() => setShowConfirm(!showConfirm)}
                  aria-label={showConfirm ? 'Hide password' : 'Show password'}
                >
                  {showConfirm ? '🙈' : '👁'}
                </button>
              </div>
            </div>

            {/* Terms checkbox */}
            <label className="terms-row">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="terms-checkbox"
              />
              <span className="terms-text">
                I agree to the{' '}
                <Link to="/terms" className="terms-link">Terms of Service</Link>
                {' '}and{' '}
                <Link to="/privacy" className="terms-link">Privacy Policy</Link>
              </span>
            </label>

            {/* Submit */}
            <button type="submit" className="btn-primary" disabled={!agreed}>
              Create Account
            </button>

            {/* Divider */}
            <div className="divider">
              <span className="divider-line" />
              <span className="divider-text">OR</span>
              <span className="divider-line" />
            </div>

            {/* Google */}
            <button
              type="button"
              className="btn-google"
              onClick={() => console.log('Google OAuth')}
            >
              <GoogleIcon />
              Continue with Google
            </button>

            {/* Login link */}
            <p className="login-row">
              Already have an account?{' '}
              <Link to="/login" className="login-link">Login</Link>
            </p>

          </form>
        </div>

        {/* ── Right: Illustration ── */}
        <div className="signup-right">
          <IllustrationSVG />

          <div className="stats-grid">
            {[
              { num: '2M+',  lbl: 'Active users'  },
              { num: '80+',  lbl: 'Countries'      },
              { num: '0%',   lbl: 'Hidden fees'    },
              { num: '4.9★', lbl: 'App rating'     },
            ].map(({ num, lbl }) => (
              <div key={lbl} className="stat-card">
                <div className="stat-num">{num}</div>
                <div className="stat-lbl">{lbl}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

/* ── Google icon ── */
function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  )
}

/* ── Illustration SVG ── */
function IllustrationSVG() {
  return (
    <svg viewBox="0 0 260 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="illustration-svg" aria-hidden="true">
      <circle cx="130" cy="105" r="75" fill="rgba(34,197,94,0.06)" stroke="rgba(34,197,94,0.12)" strokeWidth="1"/>
      <circle cx="130" cy="105" r="52" fill="rgba(34,197,94,0.07)" stroke="rgba(34,197,94,0.15)" strokeWidth="1"/>

      {/* Centre card */}
      <rect x="92" y="72" width="76" height="66" rx="10" fill="#0f3322" stroke="rgba(34,197,94,0.3)" strokeWidth="1"/>
      <rect x="100" y="82" width="38" height="5" rx="2.5" fill="rgba(74,222,128,0.4)"/>
      <rect x="100" y="92" width="56" height="3" rx="1.5" fill="rgba(255,255,255,0.1)"/>
      <rect x="100" y="99" width="44" height="3" rx="1.5" fill="rgba(255,255,255,0.07)"/>
      <rect x="100" y="110" width="56" height="16" rx="5" fill="rgba(34,197,94,0.2)" stroke="rgba(34,197,94,0.35)" strokeWidth="0.8"/>
      <rect x="106" y="116" width="32" height="4" rx="2" fill="rgba(74,222,128,0.5)"/>

      {/* Currency bubbles */}
      <circle cx="65"  cy="78"  r="17" fill="#0f3322" stroke="rgba(34,197,94,0.25)" strokeWidth="1"/>
      <text x="65"  y="84"  textAnchor="middle" fontSize="15" fill="#4ade80" fontFamily="Inter" fontWeight="700">$</text>

      <circle cx="197" cy="85"  r="17" fill="#0f3322" stroke="rgba(34,197,94,0.25)" strokeWidth="1"/>
      <text x="197" y="91"  textAnchor="middle" fontSize="14" fill="#4ade80" fontFamily="Inter" fontWeight="700">€</text>

      <circle cx="72"  cy="142" r="15" fill="#0f3322" stroke="rgba(34,197,94,0.25)" strokeWidth="1"/>
      <text x="72"  y="147" textAnchor="middle" fontSize="13" fill="#4ade80" fontFamily="Inter" fontWeight="700">£</text>

      <circle cx="190" cy="140" r="15" fill="#0f3322" stroke="rgba(34,197,94,0.25)" strokeWidth="1"/>
      <text x="190" y="145" textAnchor="middle" fontSize="12" fill="#4ade80" fontFamily="Inter" fontWeight="700">¥</text>

      {/* Dashed connectors */}
      <line x1="82"  y1="83"  x2="92"  y2="88"  stroke="rgba(34,197,94,0.25)" strokeWidth="1" strokeDasharray="3 2"/>
      <line x1="168" y1="91"  x2="180" y2="88"  stroke="rgba(34,197,94,0.25)" strokeWidth="1" strokeDasharray="3 2"/>
      <line x1="87"  y1="135" x2="92"  y2="128" stroke="rgba(34,197,94,0.25)" strokeWidth="1" strokeDasharray="3 2"/>
      <line x1="168" y1="128" x2="175" y2="134" stroke="rgba(34,197,94,0.25)" strokeWidth="1" strokeDasharray="3 2"/>

      {/* Bottom diamond */}
      <circle cx="130" cy="185" r="6" fill="rgba(34,197,94,0.2)" stroke="rgba(34,197,94,0.4)" strokeWidth="1"/>
      <path d="M127 185 L130 182 L133 185 L130 188 Z" fill="#4ade80"/>
    </svg>
  )
}
