import React from 'react'
import { Settings as SettingsIcon, UserCircle, CreditCard, Lock, Bell, Globe, Shield, Braces, LogOut, ChevronRight, CheckCircle, Smartphone } from 'lucide-react'
import { motion } from 'framer-motion'

const Settings = ({ onLogout }) => {
  const sections = [
    { icon: UserCircle, label: 'Profile & Security', sub: 'Manage personal MFA and access keys.', active: true },
    { icon: CreditCard, label: 'Billing & Tiers', sub: 'Current Plan: Enterprise (Active)', active: false },
    { icon: Bell, label: 'Global Notifications', sub: 'Slack, Email, PagerDuty webhooks.', active: false },
    { icon: Globe, label: 'Geo-Fencing Config', sub: 'Restrict admin access by region.', active: false },
    { icon: Braces, label: 'API Integrations', sub: 'SaaS API tokens and developer portal.', active: false },
  ]

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '24px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {sections.map((section, i) => (
          <div key={i} style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '16px', 
            padding: '16px', 
            background: section.active ? 'var(--surface-high)' : 'var(--surface-low)', 
            borderRadius: '12px', 
            cursor: 'pointer',
            border: section.active ? '1px solid var(--primary-container)' : '1px solid var(--glass-border)',
            transition: 'var(--transition-fast)'
          }}>
            <div style={{ padding: '8px', background: 'var(--surface-lowest)', borderRadius: '8px', color: section.active ? 'var(--primary-container)' : 'var(--on-surface-variant)' }}>
              <section.icon size={20} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: section.active ? '#fff' : 'var(--on-surface-variant)' }}>{section.label}</h4>
              <p style={{ fontSize: '0.7rem', color: 'var(--on-surface-variant)' }}>{section.sub}</p>
            </div>
          </div>
        ))}
        
        <button 
          onClick={onLogout}
          style={{ all: 'unset', marginTop: '24px', display: 'flex', alignItems: 'center', gap: '12px', padding: '16px', color: '#ff1744', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer', background: 'rgba(255,23,68,0.05)', borderRadius: '12px', textAlign: 'center', justifyContent: 'center' }}
        >
          <LogOut size={18} /> Exit Secure Session
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <motion.div className="glass-card" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
           <h3 className="display-font" style={{ fontSize: '1.25rem', marginBottom: '32px' }}>Profile & Security Preferences</h3>
           
           <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                 <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                    <div style={{ width: '64px', height: '64px', background: 'linear-gradient(135deg, var(--primary-container), var(--secondary))', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'var(--on-primary-container)', fontWeight: 800, fontSize: '1.5rem' }}>SA</div>
                    <div>
                       <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Security Admin</h4>
                       <p style={{ fontSize: '0.85rem', color: 'var(--on-surface-variant)' }}>admin@cybersec.ai | Role: Root Admin</p>
                    </div>
                 </div>
                 <button style={{ all: 'unset', background: 'var(--surface-high)', padding: '8px 20px', borderRadius: '8px', fontSize: '0.85rem', fontWeight: 700, cursor: 'pointer' }}>Edit Avatar</button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px', borderTop: '1px solid var(--glass-border)', paddingTop: '32px' }}>
                 <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <h4 className="display-font" style={{ fontSize: '1rem' }}>MFA Settings</h4>
                    <div style={{ padding: '20px', background: 'var(--surface-lowest)', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                             <Smartphone size={24} color="var(--primary-container)" />
                             <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Mobile Authenticator</span>
                          </div>
                          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--secondary)' }}>ENABLED</span>
                       </div>
                       <button style={{ width: '100%', background: 'var(--surface-high)', padding: '10px', borderRadius: '8px', fontSize: '0.8rem', border: 'none', color: '#fff', cursor: 'pointer' }}>Manage MFA Devices</button>
                    </div>
                 </div>

                 <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <h4 className="display-font" style={{ fontSize: '1rem' }}>Admin Access Logs</h4>
                    <div style={{ padding: '16px', background: 'var(--surface-lowest)', borderRadius: '12px', border: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                       {[
                         { loc: 'Chennai, IN', date: 'Just now', device: 'Windows 11' },
                         { loc: 'Chennai, IN', date: '2h ago', device: 'iOS 17' },
                       ].map((log, i) => (
                          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                             <span style={{ fontWeight: 600 }}>{log.loc}</span>
                             <span style={{ color: 'var(--on-surface-variant)' }}>{log.date}</span>
                             <span style={{ color: 'var(--on-surface-variant)' }}>{log.device}</span>
                          </div>
                       ))}
                       <button style={{ all: 'unset', color: 'var(--primary-container)', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', textAlign: 'center' }}>See Full Security Log</button>
                    </div>
                 </div>
              </div>

              <div style={{ padding: '24px', background: 'rgba(255,179,0,0.05)', borderRadius: '16px', border: '1px solid rgba(255,179,0,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                 <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                    <Shield size={32} color="#ffb300" />
                    <div>
                       <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#ffb300' }}>Critical Action Protection</h4>
                       <p style={{ fontSize: '0.8rem', color: 'var(--on-surface-variant)' }}>Biometric re-authentication required for all destructive actions.</p>
                    </div>
                 </div>
                 <div style={{ position: 'relative', width: '48px', height: '24px', background: 'var(--primary-container)', borderRadius: '12px', cursor: 'pointer' }}>
                    <div style={{ position: 'absolute', right: '4px', top: '4px', width: '16px', height: '16px', background: '#fff', borderRadius: '50%' }} />
                 </div>
              </div>
           </div>
        </motion.div>

        <motion.div className="glass-card" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 className="display-font" style={{ fontSize: '1.25rem' }}>Subscription & API Gateway</h3>
              <span style={{ padding: '4px 12px', background: 'var(--primary-container)', color: 'var(--on-primary-container)', borderRadius: '100px', fontSize: '0.75rem', fontWeight: 700 }}>PREMIUM PLAN</span>
           </div>
           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginTop: '24px' }}>
              {[
                { label: 'API Queries', used: '4.5k', limit: '100k' },
                { label: 'Seats Used', used: '12', limit: '50' },
                { label: 'Storage', used: '1.2TB', limit: '5TB' },
              ].map((s, i) => (
                 <div key={i}>
                    <p style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)', marginBottom: '4px' }}>{s.label}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem', fontWeight: 700 }}>
                       <span>{s.used}</span>
                       <span style={{ opacity: 0.4 }}>/ {s.limit}</span>
                    </div>
                    <div style={{ height: '4px', background: 'var(--surface-high)', borderRadius: '2px' }}>
                       <div style={{ width: `${(parseFloat(s.used) / parseFloat(s.limit)) * 100}%`, height: '100%', background: 'var(--primary-container)', borderRadius: '2px' }} />
                    </div>
                 </div>
              ))}
           </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Settings
