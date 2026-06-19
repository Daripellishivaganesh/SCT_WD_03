import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaEye, FaEyeSlash, FaGoogle, FaGithub, FaApple } from 'react-icons/fa6'
import { motion } from 'framer-motion'

export default function Register() {
  const [showPassword, setShowPassword] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' })

  return (
    <div className="page-frame auth-page">
      <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="auth-card">
        <span className="eyebrow">Create account</span>
        <h1>Build your learning profile</h1>
        <p>Register UI with email validation, password rules, and social sign-up buttons.</p>
        <form className="auth-form" onSubmit={(event) => event.preventDefault()}>
          <label>
            Full name
            <input type="text" required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Alex Morgan" />
          </label>
          <label>
            Email
            <input type="email" required value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="name@company.com" />
          </label>
          <label>
            Password
            <div className="password-field">
              <input
                type={showPassword ? 'text' : 'password'}
                minLength={8}
                required
                pattern="^(?=.*[A-Za-z])(?=.*\\d).{8,}$"
                value={form.password}
                onChange={(event) => setForm({ ...form, password: event.target.value })}
                placeholder="Create a secure password"
              />
              <button type="button" className="icon-button" onClick={() => setShowPassword((value) => !value)}>
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </label>
          <label>
            Confirm password
            <input type="password" minLength={8} required value={form.confirmPassword} onChange={(event) => setForm({ ...form, confirmPassword: event.target.value })} placeholder="Repeat password" />
          </label>
          <button type="submit" className="primary-button full-width">Create Account</button>
        </form>
        <div className="social-grid">
          <button type="button" className="social-button"><FaGoogle /> Google</button>
          <button type="button" className="social-button"><FaGithub /> GitHub</button>
          <button type="button" className="social-button"><FaApple /> Apple</button>
        </div>
        <p className="auth-link">Already have an account? <Link to="/login">Sign in</Link></p>
      </motion.section>
    </div>
  )
}
