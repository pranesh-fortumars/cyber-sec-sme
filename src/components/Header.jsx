import React from 'react'
import { Bell, Search, UserCircle, LogOut } from 'lucide-react'
import useSecurityStore from '../store/useSecurityStore'

const Header = ({ activeTab, userRole }) => {
  const { logout } = useSecurityStore()

  return (
    <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
      <div>
        <h1 className="display-font" style={{ fontSize: '1.75rem', fontWeight: 600, color: '#fff', textTransform: 'capitalize' }}>
          {activeTab.replace('-', ' ')}
        </h1>
        <p style={{ color: 'var(--on-surface-variant)', fontSize: '0.9rem' }}>
          {userRole === 'admin' ? 'Real-time security analytics and management system.' : 'Your personal security monitoring hub.'}
        </p>
      </div>

      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <div 
          className="glass-card" 
          style={{ 
            padding: '8px 16px', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '12px', 
            borderRadius: '100px',
            fontSize: '0.9rem',
            color: 'var(--on-surface-variant)'
          }}
        >
          <Search size={16} />
          <input 
            type="text" 
            placeholder="Search threats, logs, endpoints..." 
            style={{ all: 'unset', color: '#fff', width: '200px' }}
          />
        </div>

        <button 
          className="glass-card" 
          style={{ padding: '10px', borderRadius: '50%', color: 'var(--on-surface-variant)', cursor: 'pointer' }}
        >
          <Bell size={20} />
        </button>

        <div 
          className="glass-card" 
          style={{ padding: '6px 16px', borderRadius: '100px', color: '#fff', display: 'flex', alignItems: 'center', gap: '10px' }}
        >
          <UserCircle size={20} color={userRole === 'admin' ? 'var(--primary-container)' : 'var(--secondary)'} />
          <span style={{ fontWeight: 500, fontSize: '0.9rem' }}>{userRole === 'admin' ? 'Security Admin' : 'Standard User'}</span>
        </div>

        <button 
          onClick={logout}
          className="glass-card" 
          style={{ padding: '10px', borderRadius: '50%', color: '#ff1744', cursor: 'pointer', border: '1px solid rgba(255,23,68,0.2)' }}
          title="Logout"
        >
          <LogOut size={20} />
        </button>
      </div>
    </header>
  )
}

export default Header
