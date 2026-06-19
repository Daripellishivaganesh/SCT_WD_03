import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaEye, FaEyeSlash, FaGoogle, FaGithub, FaApple } from 'react-icons/fa6'
import { motion } from 'framer-motion'

export default function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const [form, setForm] = useState({ email: '', password: '' })

  return (
    <div className="page-frame auth-page">
      <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="auth-card">
        <span className="eyebrow">Welcome back</span>
        <h1>Sign in to Quiz Master</h1>
        <p>UI-only authentication with polished validation fields and social login buttons.</p>
        <form className="auth-form" onSubmit={(event) => event.preventDefault()}>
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
                placeholder="••••••••"
              />
              <button type="button" className="icon-button" onClick={() => setShowPassword((value) => !value)}>
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </label>
          <button type="submit" className="primary-button full-width">Sign In</button>
        </form>
        <div className="social-grid">
          <button type="button" className="social-button"><FaGoogle /> Google</button>
          <button type="button" className="social-button"><FaGithub /> GitHub</button>
          <button type="button" className="social-button"><FaApple /> Apple</button>
        </div>
        <p className="auth-link">New here? <Link to="/register">Create an account</Link></p>
      </motion.section>
    </div>
  )
}
