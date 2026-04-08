import React from 'react'
import { motion } from 'framer-motion'
import { Play, ShieldAlert, Cpu, Zap, Activity, Clock, ChevronRight, CheckCircle, AlertTriangle, Terminal } from 'lucide-react'

const SOAR = () => {
  const playbooks = [
    { id: 1, name: 'Ransomware Isolation', triggers: 'High-Disk Entropy', actions: 3, status: 'Active' },
    { id: 2, name: 'Brute Force Defense', triggers: 'Auth Failures > 10', actions: 2, status: 'Active' },
    { id: 3, name: 'Phishing Remediation', triggers: 'Malicious URL Click', actions: 4, status: 'Draft' },
    { id: 4, name: 'Zero-Day Response', triggers: 'Unknown binary execution', actions: 5, status: 'Active' },
  ]

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 350px', gap: '24px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div className="glass-card neo-glow">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
             <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <Terminal size={24} color="var(--primary-container)" />
                <h3 className="display-font" style={{ fontSize: '1.25rem' }}>Automated Security Playbooks (SOAR)</h3>
             </div>
             <button style={{ all: 'unset', background: 'var(--primary-container)', color: '#000', padding: '10px 20px', borderRadius: '8px', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer' }}>
               + New Playbook
             </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {playbooks.map((pb) => (
              <motion.div 
                key={pb.id}
                whileHover={{ x: 8 }}
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between', 
                  padding: '16px', 
                  background: 'rgba(255,255,255,0.03)', 
                  borderRadius: '12px',
                  border: '1px solid var(--glass-border)'
                }}
              >
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <div style={{ background: pb.status === 'Active' ? 'rgba(0,229,255,0.1)' : 'rgba(255,255,255,0.05)', padding: '10px', borderRadius: '10px' }}>
                    <Play size={20} color={pb.status === 'Active' ? 'var(--primary-container)' : 'var(--on-surface-variant)'} />
                  </div>
                  <div>
                    <h4 style={{ fontWeight: 700, fontSize: '1rem' }}>{pb.name}</h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--on-surface-variant)' }}>Trigger: {pb.triggers}</p>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                   <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>{pb.actions} Managed Actions</div>
                   <span style={{ fontSize: '0.75rem', color: pb.status === 'Active' ? 'var(--secondary)' : 'var(--on-surface-variant)' }}>● {pb.status}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="glass-card">
           <h3 className="display-font" style={{ fontSize: '1.2rem', marginBottom: '20px' }}>Recent Automated Actions</h3>
           <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                { time: '2m ago', action: 'Endpoint 04 Isolated', reason: 'Shadow-IT detected', status: 'Success' },
                { time: '15m ago', action: 'Global IP Block', reason: 'DDoS pattern origin', status: 'Success' },
                { time: '1h ago', action: 'MFA Force', reason: 'High-risk login location', status: 'Success' },
              ].map((log, i) => (
                <div key={i} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', paddingBottom: '16px', borderBottom: '1px solid var(--glass-border)' }}>
                   <div style={{ background: 'var(--surface-high)', padding: '8px', borderRadius: '8px' }}>
                      <Zap size={16} color="var(--primary-container)" />
                   </div>
                   <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{log.action}</span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)' }}>{log.time}</span>
                      </div>
                      <p style={{ fontSize: '0.8rem', color: 'var(--on-surface-variant)', marginTop: '4px' }}>{log.reason}</p>
                   </div>
                   <CheckCircle size={16} color="var(--secondary)" />
                </div>
              ))}
           </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
         <div className="glass-card" style={{ background: 'rgba(255, 23, 68, 0.05)', border: '1px solid rgba(255, 23, 68, 0.2)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
               <ShieldAlert size={20} color="#ff1744" />
               <h4 className="display-font" style={{ fontSize: '1rem', color: '#ff1744' }}>Incident Simulation</h4>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--on-surface-variant)', lineHeight: 1.5, marginBottom: '20px' }}>
               Test your playbooks by triggering a simulated high-severity incident across the network.
            </p>
            <button style={{ width: '100%', padding: '12px', border: '1px solid #ff1744', borderRadius: '8px', background: 'transparent', color: '#ff1744', fontWeight: 700, cursor: 'pointer' }}>
               Trigger Simulation
            </button>
         </div>

         <div className="glass-card">
            <h4 className="display-font" style={{ fontSize: '1rem', marginBottom: '20px' }}>Automation ROI</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
               <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.85rem' }}>
                    <span>Efficiency Gain</span>
                    <span style={{ color: 'var(--secondary)' }}>+84%</span>
                  </div>
                  <div style={{ height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px' }}>
                    <div style={{ width: '84%', height: '100%', background: 'var(--secondary)', borderRadius: '2px' }}></div>
                  </div>
               </div>
               <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.85rem' }}>
                    <span>Mean Time to Respond</span>
                    <span style={{ color: 'var(--primary-container)' }}>-92s</span>
                  </div>
                  <div style={{ height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px' }}>
                    <div style={{ width: '92%', height: '100%', background: 'var(--primary-container)', borderRadius: '2px' }}></div>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  )
}

export default SOAR
