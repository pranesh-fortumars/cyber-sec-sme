import React from 'react'
import { Zap, GitBranch, Crosshair, ShieldAlert, Cpu, Terminal, List, Filter, History, Share2, AlertCircle, CheckCircle, ChevronRight, Binary, Fingerprint } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Label, PieChart, Pie, Cell } from 'recharts'

const EDRXDR = () => {
  const huntingData = [
    { name: '00:00', detections: 5, processes: 15 },
    { name: '04:00', detections: 2, processes: 8 },
    { name: '08:00', detections: 12, processes: 45 },
    { name: '12:00', detections: 8, processes: 25 },
    { name: '16:00', detections: 15, processes: 60 },
    { name: '20:00', detections: 22, processes: 80 },
    { name: '23:59', detections: 10, processes: 35 },
  ]

  const mitreMapping = [
    { id: 1, technique: 'Persistence', coverage: '85%', color: 'var(--secondary)' },
    { id: 2, technique: 'Lateral Movement', coverage: '92%', color: 'var(--primary-container)' },
    { id: 3, technique: 'Privilege Escalation', coverage: '70%', color: '#ffb300' },
    { id: 4, technique: 'Exfiltration', coverage: '100%', color: 'var(--secondary)' },
  ]

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '24px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {/* Threat Hunting View */}
        <motion.div className="glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              <div style={{ background: 'var(--primary-container)', padding: '8px', borderRadius: '8px' }}>
                <Crosshair size={24} color="var(--on-primary-container)" />
              </div>
              <div>
                <h3 className="display-font" style={{ fontSize: '1.25rem' }}>Proactive Threat Hunting</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--on-surface-variant)' }}>Analyzing process tree for lateral movement patterns.</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
               <button className="sidebar-link" style={{ fontSize: '0.8rem', background: 'var(--surface-high)', padding: '8px 16px' }}>Run Advanced Query</button>
            </div>
          </div>

          <div style={{ padding: '24px', background: 'var(--surface-lowest)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
             <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
                <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>Telemetry Stream (XDR Unified)</h4>
                <div style={{ display: 'flex', gap: '12px' }}>
                   <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--primary-container)' }}>42,104 Events/sec</span>
                </div>
             </div>
             <div style={{ width: '100%', height: '240px' }}>
                <ResponsiveContainer width="100%" height="100%">
                   <LineChart data={huntingData}>
                      <XAxis dataKey="name" hide />
                      <Tooltip contentStyle={{ background: 'var(--surface-high)', border: 'none' }} />
                      <Line type="monotone" dataKey="detections" stroke="#ff1744" strokeWidth={3} dot={false} />
                      <Line type="monotone" dataKey="processes" stroke="#00e5ff" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                   </LineChart>
                </ResponsiveContainer>
             </div>
          </div>
        </motion.div>

        {/* Attack Chain Visualization Mockup */}
        <motion.div className="glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <h3 className="display-font" style={{ fontSize: '1.2rem', marginBottom: '20px' }}>Unified Attack Chain Analysis</h3>
          <div style={{ background: 'rgba(0,0,0,0.2)', padding: '32px', borderRadius: '16px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '32px', border: '1px solid var(--glass-border)' }}>
             <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '40px', maxWidth: '600px' }}>
                {[
                  { icon: Terminal, label: 'Initial Access', color: 'var(--secondary)' },
                  { icon: Binary, label: 'Execution', color: '#ffb300' },
                  { icon: GitBranch, label: 'Persistence', color: '#ff1744' },
                  { icon: Fingerprint, label: 'Privilege Escalation', color: '#ff1744' },
                  { icon: Share2, label: 'Lateral Movement', color: 'var(--primary-container)' },
                ].map((step, i) => (
                   <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                      <div className="neo-glow" style={{ padding: '16px', background: step.color === '#ff1744' ? 'rgba(255,23,68,0.1)' : 'var(--surface-high)', borderRadius: '16px', border: `2px solid ${step.color}` }}>
                         <step.icon size={28} color={step.color} />
                      </div>
                      <span style={{ fontSize: '0.75rem', fontWeight: 700, textAlign: 'center', color: step.color }}>{step.label}</span>
                   </div>
                ))}
             </div>
          </div>
        </motion.div>
      </div>

      {/* Side Column - MITRE mapping & Persistence detections */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <motion.div className="glass-card" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
            <Zap size={24} color="var(--primary-container)" />
            <h4 className="display-font" style={{ fontSize: '1rem' }}>MITRE ATT&CK Mapping</h4>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
             {mitreMapping.map(m => (
                <div key={m.id}>
                   <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.85rem' }}>
                      <span style={{ fontWeight: 600 }}>{m.technique}</span>
                      <span style={{ color: m.color, fontWeight: 700 }}>{m.coverage} Target Coverage</span>
                   </div>
                   <div style={{ height: '4px', background: 'var(--surface-high)', borderRadius: '2px', position: 'relative' }}>
                      <div style={{ width: m.coverage, height: '100%', background: m.color, borderRadius: '2px' }} />
                   </div>
                </div>
             ))}
          </div>
        </motion.div>

        <motion.div className="glass-card neo-glow-error" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
           <h4 className="display-font" style={{ fontSize: '1rem', marginBottom: '16px' }}>Suspicious Persistence</h4>
           <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ padding: '12px', background: 'rgba(255,23,68,0.05)', borderRadius: '8px', borderLeft: '3px solid #ff1744' }}>
                 <p style={{ fontSize: '0.8rem', fontWeight: 700 }}>Auto-Start Key Modification</p>
                 <p style={{ fontSize: '0.7rem', color: 'var(--on-surface-variant)', marginTop: '4px' }}>Endpoint: Workstation-09</p>
                 <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                    <button style={{ all: 'unset', background: 'rgba(255,23,68,0.2)', color: '#ff1744', padding: '4px 8px', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 700 }}>Triage Incident</button>
                 </div>
              </div>
              <div style={{ padding: '12px', background: 'rgba(255,23,68,0.05)', borderRadius: '8px', borderLeft: '3px solid #ff1744' }}>
                 <p style={{ fontSize: '0.8rem', fontWeight: 700 }}>Scheduled Task Creation (WMI)</p>
                 <p style={{ fontSize: '0.7rem', color: 'var(--on-surface-variant)', marginTop: '4px' }}>Global (Cluster-Wide Activity)</p>
              </div>
           </div>
        </motion.div>

        <motion.div className="glass-card" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
           <h4 className="display-font" style={{ fontSize: '1rem', marginBottom: '12px' }}>AI Remediation Tips</h4>
           <p style={{ fontSize: '0.8rem', color: 'var(--on-surface-variant)', lineHeight: 1.5 }}>
             The AI detected a persistence pattern. I recommend running the **Remote PowerShell Cleanup Script** and flushing all **RDP cache tokens** on the target endpoints.
           </p>
           <button style={{ width: '100%', marginTop: '16px', background: 'var(--primary-container)', color: 'var(--on-primary-container)', padding: '10px', borderRadius: '8px', fontWeight: 700, fontSize: '0.85rem' }}>Run AI Cleanup</button>
        </motion.div>
      </div>
    </div>
  )
}

export default EDRXDR
