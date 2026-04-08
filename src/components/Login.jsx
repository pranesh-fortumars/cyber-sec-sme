import React, { useState } from 'react'
import { ShieldCheck, Lock, Mail, ChevronRight, Fingerprint, ShieldAlert, User, Shield as ShieldIcon } from 'lucide-react'
import { motion } from 'framer-motion'

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [role, setRole] = useState('admin') // Default for demo

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      // Logic: if email starts with 'admin', force admin. If starts with 'user', force user. 
      // Otherwise use the toggle.
      let finalRole = role
      if (email.toLowerCase().startsWith('admin')) finalRole = 'admin'
      if (email.toLowerCase().startsWith('user')) finalRole = 'user'
      
      onLogin(finalRole)
      setLoading(false)
    }, 1500)
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      background: 'radial-gradient(circle at center, #1a1f2e 0%, #10131a 100%)',
      padding: '24px'
    }}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card neo-glow"
        style={{ width: '100%', maxWidth: '440px', padding: '40px' }}
      >
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ display: 'inline-flex', padding: '16px', background: 'rgba(0,229,255,0.05)', borderRadius: '24px', marginBottom: '16px' }}>
            <ShieldAlert size={48} color="var(--primary-container)" />
          </div>
          <h1 className="display-font" style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fff', marginBottom: '8px' }}>
            Cyber-Sec-Main
          </h1>
          <p style={{ color: 'var(--on-surface-variant)', fontSize: '0.9rem' }}>
            Secure Enterprise Gateway v2.4.5
          </p>
        </div>

        {/* Role Selector */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', background: 'var(--surface-lowest)', padding: '4px', borderRadius: '12px' }}>
          <button 
            type="button"
            onClick={() => setRole('admin')}
            style={{ 
              flex: 1, 
              padding: '12px', 
              borderRadius: '8px', 
              border: 'none', 
              background: role === 'admin' ? 'var(--primary-container)' : 'transparent',
              color: role === 'admin' ? 'var(--on-primary-container)' : 'var(--on-surface-variant)',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              cursor: 'pointer',
              transition: '0.2s'
            }}
          >
            <ShieldIcon size={16} /> Admin
          </button>
          <button 
            type="button"
            onClick={() => setRole('user')}
            style={{ 
              flex: 1, 
              padding: '12px', 
              borderRadius: '8px', 
              border: 'none', 
              background: role === 'user' ? 'var(--primary-container)' : 'transparent',
              color: role === 'user' ? 'var(--on-primary-container)' : 'var(--on-surface-variant)',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              cursor: 'pointer',
              transition: '0.2s'
            }}
          >
            <User size={16} /> User
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.85rem', color: 'var(--on-surface-variant)', fontWeight: 600 }}>Identity Email</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--on-surface-variant)' }} />
              <input 
                type="text" 
                required
                placeholder={role === 'admin' ? 'admin@cybersec.ai' : 'user@cybersec.ai'}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ 
                  width: '100%', 
                  padding: '14px 48px', 
                  background: 'var(--surface-lowest)', 
                  border: '1px solid var(--glass-border)', 
                  borderRadius: '12px', 
                  color: '#fff',
                  fontSize: '0.9rem'
                }} 
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.85rem', color: 'var(--on-surface-variant)', fontWeight: 600 }}>Security Passcode</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--on-surface-variant)' }} />
              <input 
                type="password" 
                required
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ 
                  width: '100%', 
                  padding: '14px 48px', 
                  background: 'var(--surface-lowest)', 
                  border: '1px solid var(--glass-border)', 
                  borderRadius: '12px', 
                  color: '#fff',
                  fontSize: '0.9rem'
                }} 
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            style={{ 
              all: 'unset', 
              cursor: 'pointer', 
              background: 'var(--primary-container)', 
              color: 'var(--on-primary-container)', 
              padding: '14px', 
              borderRadius: '12px', 
              fontWeight: 700, 
              textAlign: 'center',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              transition: 'var(--transition-fast)',
              boxShadow: '0 8px 24px rgba(0, 229, 255, 0.2)'
            }}
          >
            {loading ? 'Validating Handshake...' : `Login as ${role === 'admin' ? 'Administrator' : 'Standard User'}`}
            <ChevronRight size={20} />
          </button>
        </form>

        <div style={{ marginTop: '32px', textAlign: 'center', borderTop: '1px solid var(--glass-border)', paddingTop: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: 'var(--secondary)', fontSize: '0.8rem', fontWeight: 600 }}>
            <Fingerprint size={16} />
            <span>Biometric TSM Active</span>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Login
