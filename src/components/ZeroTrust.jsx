import React from 'react'
import { Lock, ShieldCheck, Fingerprint, Smartphone, Key, UserCheck, AlertOctagon, RefreshCw, Zap, Shield, Eye, Settings, Briefcase, Globe } from 'lucide-react'
import { motion } from 'framer-motion'

const ZeroTrust = () => {
  const policies = [
    { id: 1, name: 'Managed Device Required', scope: 'Global', status: 'Enforced', color: 'var(--secondary)' },
    { id: 2, name: 'MFA for Privileged Access', scope: 'Critical Assets', status: 'Enforced', color: 'var(--secondary)' },
    { id: 3, name: 'Geo-Fencing Policy (IN)', scope: 'Finance', status: 'Warning', color: '#ffb300' },
    { id: 4, name: 'Device Compliance Check', scope: 'HR / Sales', status: 'Testing', color: 'var(--primary-container)' },
  ]

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '24px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {/* Adaptive Authentication Dashboard */}
        <motion.div className="glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
               <div style={{ background: 'var(--primary-container)', padding: '10px', borderRadius: '12px' }}>
                  <Lock size={28} color="var(--on-primary-container)" />
               </div>
               <div>
                  <h3 className="display-font" style={{ fontSize: '1.25rem' }}>Zero-Trust Access Control</h3>
                  <p style={{ fontSize: '0.8rem', color: 'var(--on-surface-variant)' }}>Never Trust, Always Verify. Adaptive auth session control.</p>
               </div>
            </div>
            <button className="sidebar-link" style={{ fontSize: '0.8rem', background: 'var(--surface-high)', padding: '8px 16px' }}>Configure Identity Provider</button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
             {[
               { icon: Fingerprint, label: 'MFA Adoption', value: '94%', sub: '+2% this month' },
               { icon: Smartphone, label: 'Trusted Devices', value: '1,042', sub: '98% Compliance' },
               { icon: Globe, label: 'Session Risks', value: '02', sub: 'Critical (High)' },
             ].map((stat, i) => (
                <div key={i} className="glass-card" style={{ padding: '20px', textAlign: 'center', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.01)' }}>
                   <stat.icon size={24} color="var(--primary-container)" style={{ margin: '0 auto 12px' }} />
                   <p style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)', marginBottom: '8px' }}>{stat.label}</p>
                   <h4 className="display-font" style={{ fontSize: '1.5rem', fontWeight: 700 }}>{stat.value}</h4>
                   <p style={{ fontSize: '0.65rem', color: stat.label === 'Session Risks' ? '#ff1744' : 'var(--secondary)', marginTop: '4px' }}>{stat.sub}</p>
                </div>
             ))}
          </div>
        </motion.div>

        {/* Conditional Access Rules */}
        <motion.div className="glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
           <h3 className="display-font" style={{ fontSize: '1.2rem', marginBottom: '20px' }}>Conditional Access Policies</h3>
           <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {policies.map(policy => (
                 <div key={policy.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px' }}>
                    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                       <Shield size={20} color={policy.color} />
                       <div>
                          <h4 style={{ fontSize: '0.9rem', fontWeight: 700 }}>{policy.name}</h4>
                          <p style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)' }}>Scope: {policy.scope}</p>
                       </div>
                    </div>
                    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                       <span style={{ fontSize: '0.75rem', fontWeight: 700, color: policy.color }}>{policy.status}</span>
                       <button style={{ all: 'unset', background: 'var(--surface-high)', padding: '6px 12px', borderRadius: '6px', fontSize: '0.75rem', cursor: 'pointer' }}>Edit</button>
                    </div>
                 </div>
              ))}
           </div>
           <button style={{ width: '100%', padding: '14px', marginTop: '20px', border: '1px dashed var(--glass-border)', background: 'transparent', borderRadius: '10px', color: 'var(--on-surface-variant)', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer' }}>+ Add New Rule</button>
        </motion.div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {/* Device Trust Score */}
        <motion.div className="glass-card neo-glow" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
           <h4 className="display-font" style={{ fontSize: '1rem', marginBottom: '16px' }}>Device Trust Verification</h4>
           <p style={{ fontSize: '0.8rem', color: 'var(--on-surface-variant)', marginBottom: '16px', lineHeight: 1.5 }}>
             Current session risk scoring is based on device security posture, IP reputation, and user behavioral biometric analysis.
           </p>
           <div style={{ padding: '20px', background: 'var(--surface-lowest)', borderRadius: '12px', textAlign: 'center', border: '1px solid var(--glass-border)' }}>
              <ShieldCheck size={48} color="var(--secondary)" style={{ margin: '0 auto 12px' }} />
              <h4 style={{ fontSize: '1.25rem', fontWeight: 800 }}>98/100</h4>
              <p style={{ fontSize: '0.7rem', color: 'var(--secondary)', fontWeight: 700, textTransform: 'uppercase' }}>High Trust Session</p>
           </div>
        </motion.div>

        {/* Identity Providers */}
        <motion.div className="glass-card" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
           <h4 className="display-font" style={{ fontSize: '1rem', marginBottom: '16px' }}>Connected Identity Providers</h4>
           <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { name: 'Entra ID (Azure)', status: 'Connected' },
                { name: 'Okta / Workforce', status: 'Connected' },
                { name: 'Google Workspace', status: 'Pending' },
              ].map((idp, i) => (
                 <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{idp.name}</span>
                    <span style={{ fontSize: '0.7rem', color: idp.status === 'Connected' ? 'var(--secondary)' : '#ffb300' }}>{idp.status}</span>
                 </div>
              ))}
           </div>
        </motion.div>

        <motion.div className="glass-card" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} style={{ background: 'rgba(0,229,255,0.05)' }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <Eye size={20} color="var(--primary-container)" />
              <h4 className="display-font" style={{ fontSize: '1rem' }}>Active Session View</h4>
           </div>
           <p style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)', lineHeight: 1.4 }}>
             Monitoring 1,240 active web sessions across 14 SaaS platforms. AI identifying possible session hijacking attempts.
           </p>
           <button style={{ width: '100%', marginTop: '16px', background: 'var(--surface-high)', padding: '8px', border: 'none', borderRadius: '6px', color: '#fff', fontSize: '0.75rem', fontWeight: 600 }}>Revoke All Tokens</button>
        </motion.div>
      </div>
    </div>
  )
}

export default ZeroTrust
