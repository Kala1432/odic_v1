import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowRight, CalendarDays, CheckCircle2, Eye, EyeOff, LockKeyhole, LogOut, Mail, Plus, Sparkles } from 'lucide-react'
import './styles.css'

function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [isRegistering, setIsRegistering] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [status, setStatus] = useState({ type: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [user, setUser] = useState(null)

  async function handleSubmit(event) {
    event.preventDefault()
    setStatus({ type: '', message: '' })
    setLoading(true)
    try {
      const response = await fetch(isRegistering ? '/api/auth/register' : '/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(isRegistering ? { name, email, password } : { email, password })
      })
      const contentType = response.headers.get('content-type') || ''
      const data = contentType.includes('application/json') ? await response.json() : { message: await response.text() }
      if (!response.ok) throw new Error(data.message || 'Unable to sign in.')
      setUser(data)
    } catch (error) {
      setStatus({ type: 'error', message: error.message })
    } finally {
      setLoading(false)
    }
  }

  if (user) {
    return <HomePage user={user} onSignOut={() => setUser(null)} />
  }

  return (
    <main className="page-shell">
      <section className="welcome-panel">
        <div className="brand-mark"><Sparkles size={18} /> odic</div>
        <div className="welcome-copy">
          <p className="eyebrow">A calmer way to work</p>
          <h1>Make room for<br /><em>good work.</em></h1>
          <p className="intro">Your focused workspace for thoughtful teams, clear decisions, and momentum that lasts.</p>
        </div>
        <div className="signal"><span /> All systems operational</div>
      </section>

      <section className="form-panel">
        <div className="form-wrap">
          <div className="mobile-brand"><div className="brand-mark"><Sparkles size={18} /> odic</div></div>
          <p className="eyebrow">{isRegistering ? 'Get started' : 'Welcome back'}</p>
          <h2>{isRegistering ? 'Create your workspace' : 'Sign in to your workspace'}</h2>
          <p className="subheading">{isRegistering ? 'Set up your account in a moment.' : 'Enter your details to continue.'}</p>
          <form onSubmit={handleSubmit}>
            {isRegistering && <><label htmlFor="name">Full name</label><div className="input-wrap"><input id="name" type="text" value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" required /></div></>}
            <label htmlFor="email">Email address</label>
            <div className="input-wrap"><Mail size={17} /><input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@company.com" required /></div>
            <div className="password-label"><label htmlFor="password">Password</label>{!isRegistering && <button type="button" className="text-button">Forgot password?</button>}</div>
            <div className="input-wrap"><LockKeyhole size={17} /><input id="password" type={showPassword ? 'text' : 'password'} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" required minLength="6" /><button type="button" className="icon-button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div>
            <button className="submit-button" type="submit" disabled={loading}>{loading ? 'Please wait...' : <>{isRegistering ? 'Create account' : 'Continue'} <ArrowRight size={17} /></>}</button>
            {status.message && <p className={`status ${status.type}`} role="alert">{status.message}</p>}
          </form>
          <p className="signup">{isRegistering ? 'Already have an account?' : 'New to odic?'} <button type="button" className="text-button" onClick={() => { setIsRegistering(!isRegistering); setStatus({ type: '', message: '' }) }}>{isRegistering ? 'Sign in' : 'Create an account'}</button></p>
          <p className="legal">By continuing, you agree to our Terms and Privacy Policy.</p>
        </div>
      </section>
    </main>
  )
}

function HomePage({ user, onSignOut }) {
  const firstName = user.name.split(' ')[0].toLowerCase()

  return (
    <main className="home-shell">
      <header className="home-header">
        <div className="brand-mark"><Sparkles size={18} /> odic</div>
        <div className="header-actions"><span className="avatar">{firstName[0].toUpperCase()}</span><button className="signout-button" onClick={onSignOut}><LogOut size={16} /> Sign out</button></div>
      </header>
      <section className="home-content">
        <div className="home-intro"><div><p className="eyebrow">Monday, August 30, 2026</p><h1>Welcome back, <em>{firstName}.</em></h1><p className="home-subheading">Here is what is happening across your workspace.</p></div><button className="primary-action"><Plus size={17} /> New project</button></div>
        <div className="home-grid">
          <article className="home-card progress-card"><div className="card-heading"><span>Weekly focus</span><CalendarDays size={18} /></div><strong>72%</strong><div className="progress-track"><span /></div><p>Keep the momentum going. You are ahead of last week.</p></article>
          <article className="home-card"><div className="card-heading"><span>Today</span><CheckCircle2 size={18} /></div><h3>Three things to move forward</h3><ul className="task-list"><li><span className="task-dot done" />Review product brief</li><li><span className="task-dot" />Plan the afternoon sprint</li><li><span className="task-dot" />Share the weekly update</li></ul></article>
          <article className="home-card next-card"><p className="eyebrow">Next up</p><h3>Make space for the work that matters.</h3><p>Your projects and notes will appear here as you build your workspace.</p><button className="text-button">Explore your workspace <ArrowRight size={15} /></button></article>
        </div>
      </section>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)