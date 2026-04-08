import React, { useState } from 'react'
import { 
  Settings as SettingsIcon, 
  UserCircle, 
  CreditCard, 
  Lock, 
  Bell, 
  Globe, 
  Shield, 
  Braces, 
  LogOut, 
  Smartphone, 
  Key, 
  Database,
  Terminal,
  Server,
  Mail,
  MessageCircle,
  MessageSquare,
  MapPin,
  LockKeyhole,
  Cpu,
  RefreshCw,
  Eye,
  Activity
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import useSecurityStore from '../store/useSecurityStore'

const Settings = ({ onLogout }) => {
  const { userRole } = useSecurityStore()
  const [activeSection, setActiveSection] = useState('profile')

  const sections = [
    { id: 'profile', icon: UserCircle, label: 'Profile & Security', sub: 'MFA and access keys.' },
    { id: 'billing', icon: CreditCard, label: 'Billing & Tiers', sub: 'Subscription status.' },
    { id: 'notifications', icon: Bell, label: 'Notifications', sub: 'Alert dispatch rules.' },
    { id: 'network', icon: Globe, label: 'Geo-Fencing', sub: 'Access restrictions.' },
    { id: 'api', icon: Braces, label: 'API & Dev', sub: 'OAuth and tokens.' },
  ]

  const renderSectionContent = () => {
    switch (activeSection) {
      case 'profile':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                <div style={{ 
                  width: '64px', height: '64px', 
                  background: 'linear-gradient(135deg, var(--primary-container), var(--secondary))', 
                  borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', 
                  color: 'var(--on-primary-container)', fontWeight: 800, fontSize: '1.5rem' 
                }}>
                  {userRole === 'admin' ? 'SA' : 'JD'}
                </div>
                <div>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{userRole === 'admin' ? 'Security Administrator' : 'John Doe'}</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--on-surface-variant)' }}>
                    {userRole === 'admin' ? 'admin@cybersec.ai' : 'user@cybersec.ai'} | Role: {userRole.toUpperCase()}
                  </p>
                </div>
              </div>
              <button className="sidebar-link" style={{ background: 'var(--surface-high)', padding: '8px 16px' }}>Edit Identity</button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
               <div className="glass-card" style={{ background: 'rgba(255,255,255,0.02)', padding: '20px' }}>
                  <h5 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Key size={16} color="var(--primary-container)" /> Dual-Factor Auth
                  </h5>
                  <div style={{ padding: '12px', background: 'var(--surface-lowest)', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                     <span style={{ fontSize: '0.85rem' }}>Authenticator App</span>
                     <span style={{ fontSize: '0.7rem', color: 'var(--secondary)', fontWeight: 700 }}>VERIFIED</span>
                  </div>
                  <button style={{ width: '100%', marginTop: '12px', background: 'var(--surface-high)', border: 'none', padding: '8px', borderRadius: '4px', cursor: 'pointer', color: '#fff', fontSize: '0.8rem' }}>Change MFA Agent</button>
               </div>

               <div className="glass-card" style={{ background: 'rgba(255,255,255,0.02)', padding: '20px' }}>
                  <h5 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Smartphone size={16} color="var(--primary-container)" /> Trusted Devices
                  </h5>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                      <span>Windows 11 (Session)</span>
                      <span style={{ opacity: 0.5 }}>Active</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                      <span>iPhone 15 Pro</span>
                      <span style={{ opacity: 0.5 }}>Verified</span>
                    </div>
                  </div>
               </div>
            </div>

            <div className="glass-card" style={{ background: 'rgba(255,23,68,0.02)', border: '1px solid rgba(255,23,68,0.1)' }}>
               <h5 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', color: '#ff1744' }}>
                 <LockKeyhole size={16} /> Advanced Session Locking
               </h5>
               <p style={{ fontSize: '0.8rem', color: 'var(--on-surface-variant)', lineHeight: 1.5, marginBottom: '16px' }}>
                 Automatically terminate all active sessions if login is detected from a new IP range.
               </p>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                 <span style={{ fontSize: '0.85rem' }}>Auto-Lock Timer</span>
                 <select style={{ background: 'var(--surface-high)', color: '#fff', border: 'none', padding: '4px 8px', borderRadius: '4px' }}>
                    <option>15 Minutes</option>
                    <option>1 Hour</option>
                    <option>Never</option>
                 </select>
               </div>
            </div>
          </div>
        )
      case 'billing':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div className="glass-card" style={{ background: 'linear-gradient(135deg, rgba(0,229,255,0.1) 0%, transparent 100%)' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h4 className="display-font" style={{ fontSize: '1.25rem' }}>{userRole === 'admin' ? 'Enterprise License' : 'Personal Pro'}</h4>
                    <p style={{ color: 'var(--on-surface-variant)', fontSize: '0.85rem' }}>Billed monthly. Next payment: Nov 14, 2026.</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{userRole === 'admin' ? '₹36,999' : '₹1,599'}</div>
                    <p style={{ fontSize: '0.7rem', color: 'var(--on-surface-variant)' }}>Monthly Cost</p>
                  </div>
               </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
               {[
                 { icon: Database, label: 'Data Retention', value: '365 Days' },
                 { icon: Server, label: 'Agent Limit', value: userRole === 'admin' ? '500' : '5' },
                 { icon: Terminal, label: 'API Access', value: 'Included' },
               ].map((item, i) => (
                 <div key={i} style={{ padding: '16px', background: 'var(--surface-lowest)', borderRadius: '12px', border: '1px solid var(--glass-border)', textAlign: 'center' }}>
                    <item.icon size={20} color="var(--primary-container)" style={{ margin: '0 auto 8px' }} />
                    <p style={{ fontSize: '0.7rem', color: 'var(--on-surface-variant)' }}>{item.label}</p>
                    <p style={{ fontWeight: 700, fontSize: '0.9rem' }}>{item.value}</p>
                 </div>
               ))}
            </div>

            <div className="glass-card">
               <h5 style={{ fontSize: '1rem', marginBottom: '16px' }}>Payment Methods</h5>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', border: '1px solid var(--glass-border)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ padding: '8px', background: 'var(--surface-high)', borderRadius: '6px' }}><CreditCard size={18} /></div>
                    <span style={{ fontSize: '0.9rem' }}>Visa ending in **4242</span>
                  </div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--secondary)', fontWeight: 700 }}>DEFAULT</span>
               </div>
            </div>
          </div>
        )
      case 'notifications':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Alert Dispatch Infrastructure</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
               {[
                 { icon: Mail, label: 'Email Alerts', status: 'Enabled', sub: 'Critical & High events' },
                 { icon: MessageCircle, label: 'Slack Webhook', status: 'Active', sub: 'SOC Team Channel' },
                 { icon: MessageSquare, label: 'SMS Notifications', status: 'Disabled', sub: 'On-call override' },
                 { icon: Bell, label: 'Push Notifications', status: 'Enabled', sub: 'All personal devices' },
               ].map((n, i) => (
                 <div key={i} className="glass-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: '12px' }}>
                       <div style={{ padding: '8px', background: 'var(--surface-low)', borderRadius: '8px' }}><n.icon size={20} /></div>
                       <div>
                          <p style={{ fontSize: '0.9rem', fontWeight: 700 }}>{n.label}</p>
                          <p style={{ fontSize: '0.7rem', color: 'var(--on-surface-variant)' }}>{n.sub}</p>
                       </div>
                    </div>
                    <div style={{ transform: 'scale(0.8)', padding: '4px 12px', background: n.status === 'Active' || n.status === 'Enabled' ? 'rgba(0,229,255,0.1)' : 'rgba(255,255,255,0.05)', borderRadius: '100px', fontSize: '0.8rem', color: n.status === 'Active' || n.status === 'Enabled' ? 'var(--secondary)' : 'var(--on-surface-variant)' }}>{n.status}</div>
                 </div>
               ))}
            </div>

            <div className="glass-card" style={{ background: 'var(--surface-high)' }}>
               <h5 style={{ fontSize: '0.9rem', marginBottom: '12px' }}>Notification Quiet Hours</h5>
               <p style={{ fontSize: '0.8rem', color: 'var(--on-surface-variant)', marginBottom: '16px' }}>Mute all non-critical alerts during local rest periods.</p>
               <div style={{ display: 'flex', gap: '12px' }}>
                  <button style={{ all: 'unset', padding: '6px 12px', background: 'var(--primary-container)', color: '#000', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 700 }}>22:00 - 06:00 (IST)</button>
                  <button style={{ all: 'unset', padding: '6px 12px', background: 'var(--surface-lowest)', border: '1px solid var(--glass-border)', borderRadius: '4px', fontSize: '0.8rem' }}>Modify Schedule</button>
               </div>
            </div>
          </div>
        )
      case 'network':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Access Control & Geo-Fencing</h4>
            <div className="glass-card" style={{ background: 'rgba(0,229,255,0.02)' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <MapPin size={24} color="var(--primary-container)" />
                    <h5 style={{ fontWeight: 700 }}>Allowed Regions</h5>
                  </div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--on-surface-variant)' }}>3 Regions Active</span>
               </div>
               <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {['India (APAC-1)', 'United States (US-EAST-1)', 'Singapore (SE-ASIA)'].map((reg, i) => (
                    <div key={i} style={{ padding: '6px 12px', background: 'var(--surface-high)', borderRadius: '6px', fontSize: '0.8rem', border: '1px solid var(--glass-border)' }}>{reg}</div>
                  ))}
                  <button style={{ padding: '6px 12px', borderRadius: '6px', border: '1px dashed var(--primary-container)', background: 'transparent', color: 'var(--primary-container)', fontSize: '0.8rem', cursor: 'pointer' }}>+ Add Region</button>
               </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
               <div className="glass-card">
                  <h5 style={{ fontSize: '0.9rem', marginBottom: '12px' }}>Static IP Required</h5>
                  <p style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)', lineHeight: 1.4, marginBottom: '12px' }}>Allow login only from pre-approved corporate IPs.</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700 }}>OFF</span>
                    <button style={{ all: 'unset', color: 'var(--primary-container)', fontSize: '0.8rem' }}>Toggle</button>
                  </div>
               </div>
               <div className="glass-card">
                  <h5 style={{ fontSize: '0.9rem', marginBottom: '12px' }}>VPN Enforcement</h5>
                  <p style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)', lineHeight: 1.4, marginBottom: '12px' }}>Force global ZTNA tunneling for all administrative tasks.</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--secondary)' }}>ENFORCED</span>
                    <button style={{ all: 'unset', color: 'var(--primary-container)', fontSize: '0.8rem' }}>Manage</button>
                  </div>
               </div>
            </div>
          </div>
        )
      case 'api':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Developer Portal & API Integrity</h4>
            <div className="glass-card">
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <h5 style={{ fontSize: '1rem', fontWeight: 700 }}>Active Personal Tokens</h5>
                  <button style={{ all: 'unset', background: 'var(--primary-container)', color: '#000', padding: '6px 12px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}>+ Create Token</button>
               </div>
               <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', background: 'var(--glass-border)', borderRadius: '8px', overflow: 'hidden' }}>
                  {[
                    { name: 'CLI-SENTINEL-KEY', scope: 'Read/Write', last: '2h ago' },
                    { name: 'VSCODE-PLUGIN-ACCESS', scope: 'Read Only', last: '3d ago' },
                  ].map((key, i) => (
                    <div key={i} style={{ padding: '12px 16px', background: 'var(--surface-low)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                       <div>
                          <p style={{ fontSize: '0.85rem', fontWeight: 700 }}>{key.name}</p>
                          <p style={{ fontSize: '0.7rem', color: 'var(--on-surface-variant)' }}>Scope: {key.scope}</p>
                       </div>
                       <div style={{ textAlign: 'right' }}>
                          <p style={{ fontSize: '0.7rem', color: 'var(--on-surface-variant)' }}>Used: {key.last}</p>
                          <button style={{ all: 'unset', color: '#ff1744', fontSize: '0.7rem', fontWeight: 700, cursor: 'pointer' }}>Revoke</button>
                       </div>
                    </div>
                  ))}
               </div>
            </div>

            <div className="glass-card" style={{ background: 'rgba(0,229,255,0.05)' }}>
               <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '16px' }}>
                  <Cpu size={24} color="var(--primary-container)" />
                  <h5 style={{ fontSize: '1rem', fontWeight: 700 }}>Application Integrations</h5>
               </div>
               <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                  {['Jira Cloud', 'GitHub Enterprise', 'Okta Identity'].map((app, i) => (
                    <div key={i} style={{ padding: '12px', background: 'var(--surface-high)', borderRadius: '8px', textAlign: 'center', fontSize: '0.8rem' }}>{app}</div>
                  ))}
               </div>
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '24px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {sections.map((section) => (
          <div 
            key={section.id} 
            onClick={() => setActiveSection(section.id)}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '16px', 
              padding: '16px', 
              background: activeSection === section.id ? 'var(--surface-high)' : 'var(--surface-low)', 
              borderRadius: '12px', 
              cursor: 'pointer',
              border: activeSection === section.id ? '1px solid var(--primary-container)' : '1px solid var(--glass-border)',
              transition: 'var(--transition-fast)'
            }}
          >
            <div style={{ 
              padding: '8px', 
              background: 'var(--surface-lowest)', 
              borderRadius: '8px', 
              color: activeSection === section.id ? 'var(--primary-container)' : 'var(--on-surface-variant)' 
            }}>
              <section.icon size={20} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: activeSection === section.id ? '#fff' : 'var(--on-surface-variant)' }}>{section.label}</h4>
              <p style={{ fontSize: '0.7rem', color: 'var(--on-surface-variant)' }}>{section.sub}</p>
            </div>
          </div>
        ))}
        
        <div style={{ marginTop: 'auto', paddingTop: '24px' }}>
          <button 
            onClick={onLogout}
            style={{ 
              all: 'unset', 
              width: '100%',
              display: 'flex', 
              alignItems: 'center', 
              gap: '12px', 
              padding: '16px', 
              color: '#ff1744', 
              fontWeight: 800, 
              fontSize: '0.9rem', 
              cursor: 'pointer', 
              background: 'rgba(255,23,68,0.08)', 
              borderRadius: '12px', 
              textAlign: 'center', 
              justifyItems: 'center',
              boxSizing: 'border-box',
              border: '1px solid rgba(255,23,68,0.2)'
            }}
          >
            <LogOut size={18} /> 
            <span style={{ flex: 1 }}>Sign Out of Sentinel</span>
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeSection}
            initial={{ opacity: 0, x: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="glass-card"
            style={{ 
                minHeight: '600px', 
                background: 'rgba(255,255,255,0.01)', 
                border: '1px solid var(--glass-border)',
                display: 'flex',
                flexDirection: 'column'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ background: 'var(--primary-container)', padding: '10px', borderRadius: '12px' }}>
                  {(() => {
                    const Icon = sections.find(s => s.id === activeSection).icon
                    return <Icon size={24} color="#000" />
                  })()}
                </div>
                <div>
                   <h3 className="display-font" style={{ fontSize: '1.25rem' }}>
                    {sections.find(s => s.id === activeSection).label}
                  </h3>
                  <p style={{ fontSize: '0.8rem', color: 'var(--on-surface-variant)' }}>Customize your {activeSection} environment behavior.</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <span className="status-indicator status-safe"></span>
                <span style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)', fontWeight: 700 }}>VERIFIED SESSION</span>
              </div>
            </div>

            <div style={{ flex: 1 }}>
               {renderSectionContent()}
            </div>

            <div style={{ marginTop: 'auto', borderTop: '1px solid var(--glass-border)', paddingTop: '24px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
               <button className="sidebar-link" style={{ background: 'var(--surface-high)', padding: '10px 24px' }}>Reset Defaults</button>
               <button className="sidebar-link" style={{ background: 'var(--primary-container)', color: '#000', padding: '10px 24px', fontWeight: 700 }}>Save Changes</button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

export default Settings
