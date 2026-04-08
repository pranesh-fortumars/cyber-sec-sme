import React from 'react'
import { 
  ShieldAlert, 
  ShieldCheck, 
  Settings, 
  LayoutDashboard, 
  Mail, 
  Globe, 
  MonitorSmartphone, 
  Zap, 
  BrainCircuit, 
  Lock, 
  FileCheck 
} from 'lucide-react'

const Sidebar = ({ activeTab, setActiveTab, userRole }) => {
  const adminLinks = [
    { id: 'dashboard', label: 'SOC Dashboard', icon: LayoutDashboard },
    { id: 'anti-phishing', label: 'Anti-Phishing', icon: Mail },
    { id: 'network', label: 'Network Security', icon: Globe },
    { id: 'endpoint', label: 'Endpoint Security', icon: MonitorSmartphone },
    { divider: true },
    { id: 'edr-xdr', label: 'EDR / XDR', icon: Zap },
    { id: 'ai-intel', label: 'AI Intel Engine', icon: BrainCircuit },
    { id: 'zero-trust', label: 'Zero Trust Access', icon: Lock },
    { id: 'compliance', label: 'Compliance & Audit', icon: FileCheck },
    { divider: true },
    { id: 'settings', label: 'Account Settings', icon: Settings },
  ]

  const userLinks = [
    { id: 'dashboard', label: 'My Protection', icon: LayoutDashboard },
    { id: 'anti-phishing', label: 'Phishing Defense', icon: Mail },
    { id: 'endpoint', label: 'My Devices', icon: MonitorSmartphone },
    { id: 'settings', label: 'Profile Settings', icon: Settings },
  ]

  const links = userRole === 'admin' ? adminLinks : userLinks

  return (
    <aside style={{ width: '280px', height: '100vh', backgroundColor: 'var(--surface-low)', padding: '24px', borderRight: '1px solid var(--glass-border)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px', padding: '0 8px' }}>
        <ShieldAlert size={32} color="var(--primary-container)" />
        <h2 className="display-font" style={{ fontSize: '1.25rem', fontWeight: 700, background: 'linear-gradient(to right, #fff, #00e5ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          CYBER-SEC-MAIN
        </h2>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {links.map((link, i) => {
          if (link.divider) return <div key={i} style={{ height: '1px', background: 'var(--glass-border)', margin: '16px 0' }} />
          
          const Icon = link.icon
          const isActive = activeTab === link.id

          return (
            <button 
              key={link.id}
              className={`sidebar-link ${isActive ? 'active' : ''}`}
              onClick={() => setActiveTab(link.id)}
              style={{
                all: 'unset',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                padding: '12px 16px',
                borderRadius: '8px',
                gap: '12px',
                color: isActive ? 'var(--primary-container)' : 'var(--on-surface-variant)',
                fontWeight: 500,
                background: isActive ? 'var(--surface-high)' : 'transparent',
                transition: 'var(--transition-fast)'
              }}
            >
              <Icon size={20} />
              <span style={{ fontSize: '0.9rem' }}>{link.label}</span>
            </button>
          )
        })}
      </nav>

      <div className="glass-card" style={{ marginTop: 'auto', padding: '16px', fontSize: '0.8rem', opacity: 0.8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <span className="status-indicator status-safe"></span>
          <span>System Fully Protected</span>
        </div>
        <p style={{ color: 'var(--on-surface-variant)' }}>Agent v2.4.0 (Stable)</p>
      </div>
    </aside>
  )
}

export default Sidebar
