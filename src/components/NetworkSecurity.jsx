import React, { useState } from 'react'
import { Globe, Shield, Activity, List, Lock, AlertTriangle, CheckCircle, Wifi, Database, Layers, ArrowRight, Zap } from 'lucide-react'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'

const NetworkSecurity = () => {
  const [activeZone, setActiveZone] = useState('Corporate')
  
  const trafficData = [
    { time: '00:00', load: 30, blocked: 5 },
    { time: '04:00', load: 45, blocked: 8 },
    { time: '08:00', load: 90, blocked: 25 },
    { time: '12:00', load: 70, blocked: 15 },
    { time: '16:00', load: 85, blocked: 30 },
    { time: '20:00', load: 110, blocked: 45 },
    { time: '23:59', load: 50, blocked: 10 },
  ]

  const alerts = [
    { id: 1, type: 'Port Scan', source: '203.0.113.45', status: 'Blocked', freq: 'High' },
    { id: 2, type: 'SSH Brute Force', source: '198.51.100.22', status: 'Quarantined', freq: 'Medium' },
    { id: 3, type: 'ICMP Flood', source: 'Global Botnet', status: 'Mitigated', freq: 'Severe' },
  ]

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 340px', gap: '24px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {/* Traffic Matrix */}
        <motion.div className="glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h3 className="display-font" style={{ fontSize: '1.25rem' }}>Next-Gen Firewall throughput</h3>
            <div style={{ display: 'flex', gap: '8px' }}>
              <span className="status-indicator status-safe"></span>
              <span style={{ fontSize: '0.8rem', color: 'var(--on-surface-variant)' }}>Packet Inspection Active</span>
            </div>
          </div>
          <div style={{ width: '100%', height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trafficData}>
                <defs>
                  <linearGradient id="colorLoad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00e5ff" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00e5ff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="var(--on-surface-variant)" fontSize={11} />
                <Tooltip contentStyle={{ background: 'var(--surface-high)', border: 'none', borderRadius: '8px' }} />
                <Area type="monotone" dataKey="load" stroke="#00e5ff" fillOpacity={1} fill="url(#colorLoad)" strokeWidth={3} />
                <Area type="monotone" dataKey="blocked" stroke="#ff1744" fillOpacity={0.1} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Traffic Segmentation Matrix (Advanced) */}
        <motion.div className="glass-card neo-glow" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
           <h3 className="display-font" style={{ fontSize: '1.25rem', marginBottom: '20px' }}>Virtual Micro-Segmentation (VMS)</h3>
           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
             {['Corporate', 'Production', 'Guest'].map((zone) => (
               <div 
                key={zone}
                onMouseEnter={() => setActiveZone(zone)}
                style={{ 
                  padding: '16px', 
                  borderRadius: '12px', 
                  background: activeZone === zone ? 'rgba(0, 229, 255, 0.05)' : 'rgba(255,255,255,0.02)',
                  border: activeZone === zone ? '1px solid var(--primary-container)' : '1px solid var(--glass-border)',
                  cursor: 'pointer',
                  transition: '0.2s'
                }}
               >
                 <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <Layers size={18} color={activeZone === zone ? 'var(--primary-container)' : 'var(--on-surface-variant)'} />
                    <span className="status-indicator status-safe"></span>
                 </div>
                 <h4 style={{ fontSize: '0.9rem', fontWeight: 700 }}>{zone} Zone</h4>
                 <p style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)', marginTop: '4px' }}>84 Entities</p>
               </div>
             ))}
           </div>
           
           <div style={{ marginTop: '20px', padding: '16px', background: 'var(--surface-high)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '20px' }}>
              <div style={{ flex: 1 }}>
                 <p style={{ fontSize: '0.85rem', fontWeight: 600 }}>Policy Rule [ALLOW]: {activeZone} → Database_Farm</p>
                 <p style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)' }}>TLS 1.3 | AES-256-GCM | Port 443</p>
              </div>
              <ArrowRight size={20} color="var(--primary-container)" />
              <div style={{ background: 'rgba(0,0,0,0.2)', padding: '8px 16px', borderRadius: '8px' }}>
                 <Database size={20} color="var(--primary-container)" />
              </div>
           </div>
        </motion.div>

        {/* IDS/IPS Logs */}
        <motion.div className="glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <h3 className="display-font" style={{ fontSize: '1.2rem', marginBottom: '20px' }}>Intrusion Logs (IDS/IPS)</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {alerts.map(alert => (
              <div key={alert.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', borderLeft: `4px solid ${alert.freq === 'Severe' ? '#ff1744' : (alert.freq === 'High' ? '#ffb300' : 'var(--primary-container)')}` }}>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <AlertTriangle size={20} color={alert.freq === 'Severe' ? '#ff1744' : 'var(--on-surface-variant)'} />
                  <div>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: 700 }}>{alert.type} from {alert.source}</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)' }}>Action Taken: Automatic {alert.status}</p>
                  </div>
                </div>
                <button style={{ all: 'unset', background: 'var(--surface-high)', padding: '6px 12px', borderRadius: '6px', fontSize: '0.75rem', cursor: 'pointer' }}>View Details</button>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {/* Geo-Blocking */}
        <div className="glass-card" style={{ background: 'linear-gradient(180deg, rgba(0,229,255,0.05) 0%, transparent 100%)' }}>
          <h4 className="display-font" style={{ fontSize: '1rem', marginBottom: '16px' }}>Network Segmentation</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {['VLAN-1 (Corporate)', 'VLAN-2 (Guest)', 'Cloud Workloads', 'API Gateway'].map((zone, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Wifi size={14} color="var(--primary-container)" />
                  <span>{zone}</span>
                </div>
                <span className="status-indicator status-safe"></span>
              </div>
            ))}
          </div>
          <button style={{ width: '100%', padding: '10px', marginTop: '20px', background: 'var(--surface-high)', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '0.85rem', cursor: 'pointer' }}>Manage Segments</button>
        </div>

        {/* DDoS Mitigation */}
        <div className="glass-card neo-glow-error">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <Activity size={24} color="#ff1744" />
            <h4 className="display-font" style={{ fontSize: '1rem' }}>SaaS API Firewall</h4>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--on-surface-variant)', lineHeight: 1.5, marginBottom: '16px' }}>
            Real-time monitoring of SaaS integrations. Active filtering of anomalous traffic signatures.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', padding: '12px', background: 'rgba(255,23,68,0.1)', borderRadius: '8px' }}>
            <Zap size={16} color="#ff1744" style={{ marginRight: '8px' }} />
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#ff1744' }}>DDoS PROTECTION ACTIVE</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NetworkSecurity
