import './login.css'
import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Login() {
  const [showPassword, setShowPassword] = useState(false)

  const [form, setForm] = useState({
    email: '',
    password: '',
    remember: false,
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target

    setForm({
      ...form,
      [name]: type === 'checkbox' ? checked : value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    console.log('Login Data:', form)

    // Add API login here
  }

  return (
    <div className="login-page">

      <nav className="login-nav">
        <Link to="/" className="logo">
          <span className="logo-mark">Z</span>
          ZORO
        </Link>

        <Link to="/" className="login-back">
          ← Back to Home
        </Link>
      </nav>

      <div className="login-body">

        {/* Left Side */}
        <div className="login-left">

          <h1 className="login-heading">
            Welcome <span className="login-accent">Back</span>
          </h1>

          <p className="login-subtext">
            Sign in to access your account and continue exchanging money securely.
          </p>

          <form onSubmit={handleSubmit} className="login-form">

            <div className="form-field">
              <label>Email Address</label>

              <input
                type="email"
                name="email"
                placeholder="john@example.com"
                value={form.email}
                onChange={handleChange}
                className="form-input"
                required
              />
            </div>

            <div className="form-field">
              <label>Password</label>

              <div className="input-wrap">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Enter password"
                  value={form.password}
                  onChange={handleChange}
                  className="form-input"
                  required
                />

                <button
                  type="button"
                  className="eye-btn"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? '🙈' : '👁'}
                </button>
              </div>
            </div>

            <div className="login-options">
              <label className="remember">
                <input
                  type="checkbox"
                  name="remember"
                  checked={form.remember}
                  onChange={handleChange}
                />
                Remember Me
              </label>

              <Link to="/forgot-password" className="forgot-link">
                Forgot Password?
              </Link>
            </div>

            <button type="submit" className="btn-primary">
              Sign In
            </button>

            <div className="divider">
              <span className="divider-line"></span>
              <span className="divider-text">OR</span>
              <span className="divider-line"></span>
            </div>

            <button type="button" className="btn-google">
              Continue with Google
            </button>

            <p className="signup-row">
              Don't have an account?
              <Link to="/signup" className="signup-link">
                {' '}Sign Up
              </Link>
            </p>

          </form>
        </div>

        {/* Right Side */}
        <div className="login-right">

          <div className="feature-card">
            <h3>Why Choose Zoro?</h3>

            <ul>
              <li>✓ Secure Transactions</li>
              <li>✓ Best Exchange Rates</li>
              <li>✓ Fast Transfers</li>
              <li>✓ Trusted Worldwide</li>
            </ul>
          </div>

        </div>

      </div>
    </div>
  )
}