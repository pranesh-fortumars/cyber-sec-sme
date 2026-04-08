import React from 'react'
import { motion } from 'framer-motion'
import { Lock, Key, CreditCard, ShieldCheck, User, Eye, EyeOff, Search, MoreVertical, ShieldAlert } from 'lucide-react'

const DigitalVault = () => {
  const items = [
    { id: 1, type: 'Password', name: 'Identity Provider (Okta)', user: 'john.doe@corp.com', date: 'Active' },
    { id: 2, type: 'License', name: 'Corp Laptop M3 (Encrypted)', user: 'Serial: XJ-0922', date: 'Verified' },
    { id: 3, type: 'Secure Note', name: 'Emergency Recovery Key', user: 'Encrypted at rest', date: 'Restricted' },
  ]

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 350px', gap: '24px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div className="glass-card neo-glow">
           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <Lock size={24} color="var(--primary-container)" />
                <h3 className="display-font" style={{ fontSize: '1.25rem' }}>Encrypted Identity Vault</h3>
              </div>
              <div style={{ position: 'relative' }}>
                <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }} />
                <input 
                  type="text" 
                  placeholder="Search assets..." 
                  style={{ all: 'unset', background: 'var(--surface-high)', padding: '8px 12px 8px 36px', borderRadius: '8px', fontSize: '0.85rem', width: '200px' }}
                />
              </div>
           </div>

           <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', background: 'var(--glass-border)', borderRadius: '12px', overflow: 'hidden' }}>
             {items.map((item) => (
               <div key={item.id} style={{ display: 'grid', gridTemplateColumns: '48px 1fr 1fr 120px 48px', alignItems: 'center', padding: '16px', background: 'var(--surface-low)', transition: '0.2s' }}>
                  <div style={{ background: 'rgba(255,255,255,0.03)', padding: '8px', borderRadius: '8px', width: 'fit-content' }}>
                    {item.type === 'Password' ? <Key size={18} /> : <CreditCard size={18} />}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{item.name}</div>
                  <div style={{ color: 'var(--on-surface-variant)', fontSize: '0.85rem' }}>{item.user}</div>
                  <div style={{ color: 'var(--secondary)', fontSize: '0.75rem', fontWeight: 600 }}>{item.date}</div>
                  <button style={{ all: 'unset', cursor: 'pointer', opacity: 0.6 }}><MoreVertical size={18} /></button>
               </div>
             ))}
           </div>
        </div>

        <div className="glass-card">
           <h3 className="display-font" style={{ fontSize: '1.2rem', marginBottom: '20px' }}>Digital Footprint Scanner</h3>
           <div style={{ padding: '24px', background: 'rgba(0,229,255,0.03)', borderRadius: '16px', border: '1px dashed var(--primary-container)' }}>
              <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                 <div style={{ position: 'relative' }}>
                   <div style={{ width: '80px', height: '80px', borderRadius: '50%', border: '4px solid var(--primary-container)', display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center' }}>
                      <span style={{ fontSize: '1.2rem', fontWeight: 800 }}>98</span>
                   </div>
                 </div>
                 <div>
                    <h4 style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '4px' }}>Privacy Health Score</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--on-surface-variant)' }}>Excellent. Your identity is not detected in any active leaks.</p>
                 </div>
              </div>
           </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
         <div className="glass-card" style={{ background: 'var(--surface-high)' }}>
            <h4 className="display-font" style={{ fontSize: '1rem', marginBottom: '16px' }}>Vault Security</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.85rem' }}>Hardware Security Key</span>
                  <span style={{ color: 'var(--secondary)', fontSize: '0.75rem' }}>Enabled</span>
               </div>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.85rem' }}>End-to-End Encryption</span>
                  <span style={{ color: 'var(--secondary)', fontSize: '0.75rem' }}>Active</span>
               </div>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.85rem' }}>Auto-Lock Timer</span>
                  <span style={{ color: 'var(--on-surface-variant)', fontSize: '0.75rem' }}>5 min</span>
               </div>
            </div>
            <button style={{ width: '100%', marginTop: '24px', padding: '12px', background: 'var(--primary-container)', borderRadius: '8px', color: '#000', fontWeight: 700, border: 'none', cursor: 'pointer' }}>
               Force Vault Lock
            </button>
         </div>

         <div className="glass-card" style={{ background: 'rgba(255,160,0,0.05)', border: '1px solid rgba(255,160,0,0.2)' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '12px' }}>
               <ShieldAlert size={20} color="#ffa000" />
               <h4 style={{ fontSize: '0.95rem', color: '#ffa000' }}>Credential Leak Warning</h4>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--on-surface-variant)', lineHeight: 1.5 }}>
               Your personal email was found in a 3rd-party compromise of **"Adobe (2023)"**. Update your master password immediately.
            </p>
         </div>
      </div>
    </div>
  )
}

export default DigitalVault
