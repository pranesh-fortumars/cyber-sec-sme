import React, { useState } from 'react'
import { Monitor, Smartphone, Tablet, Laptop, ShieldCheck, ShieldAlert, FileText, Settings, Database, Activity, Terminal, DownloadCloud, AlertOctagon, MoreVertical, Search, CheckCircle, Code } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Label } from 'recharts'

const EndpointSecurity = () => {
  const [devices, setDevices] = useState([
    { id: 1, name: 'Workstation-01', os: 'Windows 11', type: 'Desktop', status: 'Protected', health: 98, lastPatch: '2h ago' },
    { id: 2, name: 'MacBook-Pro-CEO', os: 'macOS Sonoma', type: 'Laptop', status: 'Isolated', health: 45, lastPatch: '5m ago' },
    { id: 3, name: 'iPad-Marketing', os: 'iOS 17', type: 'Tablet', status: 'Protected', health: 100, lastPatch: 'Yesterday' },
    { id: 4, name: 'Android-Dev-09', os: 'Android 14', type: 'Smartphone', status: 'Warning', health: 72, lastPatch: '3d ago' },
  ])

  const [shellActive, setShellActive] = useState(false)
  const [shellOutput, setShellOutput] = useState([
    'Initializing Secure Forensic Shell...',
    'Connecting to [MacBook-Pro-CEO]...',
    'Success. Fetching active process tree...',
  ])

  const osDistribution = [
    { name: 'Windows', count: 45 },
    { name: 'macOS', count: 30 },
    { name: 'Linux', count: 15 },
    { name: 'Mobile', count: 10 },
  ]

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 380px', gap: '24px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {/* Device List Header */}
        <motion.div className="glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 className="display-font" style={{ fontSize: '1.25rem' }}>Managed Endpoints</h3>
            <div style={{ display: 'flex', gap: '8px' }}>
              <div 
                className="glass-card" 
                style={{ padding: '8px 12px', display: 'flex', alignItems: 'center', gap: '8px', borderRadius: '8px', fontSize: '0.8rem', color: 'var(--on-surface-variant)' }}
              >
                <Search size={14} />
                <input type="text" placeholder="Filter devices..." style={{ all: 'unset', color: '#fff', width: '120px' }} />
              </div>
              <button style={{ all: 'unset', background: 'var(--primary-container)', color: 'var(--on-primary-container)', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 700 }}>Deploy Agent</button>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {devices.map(dev => (
              <div key={dev.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px' }}>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <div style={{ padding: '10px', borderRadius: '10px', background: 'var(--surface-high)', color: 'var(--primary-container)' }}>
                    {dev.type === 'Desktop' ? <Monitor size={20} /> : (dev.type === 'Laptop' ? <Laptop size={20} /> : (dev.type === 'Tablet' ? <Tablet size={20} /> : <Smartphone size={20} />))}
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: 700 }}>{dev.name}</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)' }}>{dev.os} | Last Patch: {dev.lastPatch}</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ width: '80px', height: '4px', background: 'var(--surface-high)', borderRadius: '2px', position: 'relative', overflow: 'hidden' }}>
                      <div style={{ width: `${dev.health}%`, height: '100%', background: dev.health > 90 ? 'var(--secondary)' : (dev.health > 70 ? '#ffb300' : '#ff1744'), borderRadius: '2px' }} />
                    </div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--on-surface-variant)' }}>Agent Health {dev.health}%</span>
                  </div>
                  <span style={{ 
                    fontSize: '0.7rem', 
                    padding: '2px 10px', 
                    borderRadius: '100px', 
                    background: dev.status === 'Protected' ? 'rgba(76,175,80,0.1)' : (dev.status === 'Warning' ? 'rgba(255,179,0,0.1)' : 'rgba(255,23,68,0.1)'),
                    color: dev.status === 'Protected' ? 'var(--secondary)' : (dev.status === 'Warning' ? '#ffb300' : '#ff1744'),
                    fontWeight: 700,
                    textTransform: 'uppercase'
                  }}>{dev.status}</span>
                  <MoreVertical size={18} color="var(--on-surface-variant)" style={{ cursor: 'pointer' }} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Remote Forensic Shell (Advanced) */}
        <motion.div className="glass-card neo-glow" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Terminal size={24} color="var(--primary-container)" />
              <h3 className="display-font" style={{ fontSize: '1.25rem' }}>Remote Forensic Terminal</h3>
            </div>
            <button 
              onClick={() => setShellActive(!shellActive)}
              style={{ all: 'unset', background: shellActive ? '#ff1744' : 'var(--surface-high)', color: '#fff', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600 }}
            >
              {shellActive ? 'Disconnect Shell' : 'Initialize Remote Shell'}
            </button>
          </div>
          
          <div style={{ height: '240px', background: '#000', borderRadius: '12px', padding: '20px', position: 'relative', overflow: 'hidden', border: '1px solid var(--glass-border)' }}>
            <AnimatePresence>
              {shellActive ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ height: '100%', fontFamily: 'monospace', fontSize: '0.85rem', color: '#00ff00', lineHeight: 1.6, overflowY: 'auto' }}>
                   {shellOutput.map((line, i) => (
                     <div key={i} style={{ display: 'flex', gap: '8px' }}>
                       <span style={{ opacity: 0.5 }}>{'>'}</span>
                       <span>{line}</span>
                     </div>
                   ))}
                   <div style={{ display: 'flex', gap: '8px' }}>
                      <span style={{ opacity: 0.5 }}>{'>'}</span>
                      <span className="pulse" style={{ width: '8px', height: '16px', background: '#00ff00', display: 'inline-block' }}></span>
                   </div>
                </motion.div>
              ) : (
                <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--on-surface-variant)', fontSize: '0.9rem', textAlign: 'center' }}>
                   Secure terminal session inactive. <br/> Select a device and initialize for live investigation.
                </div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* EDR Alerts */}
        <motion.div className="glass-card neo-glow-error" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
            <AlertOctagon size={24} color="#ff1744" />
            <h3 className="display-font" style={{ fontSize: '1.25rem' }}>EDR Behavioral Alerts</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ padding: '16px', background: 'rgba(255,23,68,0.05)', borderRadius: '12px', borderLeft: '4px solid #ff1744' }}>
              <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#ff1744' }}>Suspicious PowerShell Execution</h4>
              <p style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)', marginTop: '4px' }}>
                Process `powershell.exe` spawned with encoded command on **MacBook-Pro-CEO**. Threat hunting recommended.
              </p>
              <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
                <button style={{ all: 'unset', background: '#ff1744', color: '#fff', padding: '6px 12px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer' }}>Isolate Host</button>
                <button style={{ all: 'unset', background: 'var(--surface-high)', color: '#fff', padding: '6px 12px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer' }}>Examine Process</button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Side Column - OS Distribution & Auto-Patch */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <motion.div className="glass-card" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          <h4 className="display-font" style={{ fontSize: '1.1rem', marginBottom: '16px' }}>Vulnerability Scan Results</h4>
          <div style={{ width: '100%', height: '200px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={osDistribution} layout="vertical">
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" stroke="var(--on-surface-variant)" fontSize={11} width={60} />
                <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ background: 'var(--surface-high)', border: 'none' }} />
                <Bar dataKey="count" fill="var(--primary-container)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px' }}>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--on-surface-variant)' }}>Critical Patches</span>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#ff1744' }}>14</span>
             </div>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--on-surface-variant)' }}>Protected</span>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--secondary)' }}>85%</span>
             </div>
          </div>
        </motion.div>

        <motion.div className="glass-card neo-glow" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <DownloadCloud size={24} color="var(--primary-container)" />
            <h4 className="display-font" style={{ fontSize: '1rem' }}>AI Auto-Patch Management</h4>
          </div>
          <p style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)', lineHeight: 1.5, marginBottom: '16px' }}>
            Scheduled updates active. AI-driven prioritization for critical vulnerabilities.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '8px', fontSize: '0.8rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span>Session</span>
                <span style={{ color: 'var(--primary-container)', fontWeight: 600 }}>02:00 AM</span>
              </div>
              <div style={{ width: '100%', height: '2px', background: 'var(--surface-high)', borderRadius: '1px' }}>
                <div style={{ width: '40%', height: '100%', background: 'var(--primary-container)' }} />
              </div>
            </div>
          </div>
        </motion.div>
        
        <motion.div className="glass-card" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <ShieldCheck size={20} color="var(--on-surface-variant)" />
            <h4 className="display-font" style={{ fontSize: '1rem' }}>Device Control</h4>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem' }}>
                <span>USB Blocking</span>
                <span style={{ color: 'var(--secondary)' }}>Active</span>
             </div>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem' }}>
                <span>Admin Rights</span>
                <span style={{ color: '#ffb300' }}>Limited</span>
             </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default EndpointSecurity
