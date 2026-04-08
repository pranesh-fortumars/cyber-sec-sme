import React, { useState } from 'react'
import { 
  ShieldCheck, 
  ShieldAlert, 
  Monitor, 
  Globe, 
  Mail, 
  FileWarning, 
  Activity, 
  MapPin, 
  ArrowUpRight, 
  History,
  Shield as ShieldIcon,
  Zap 
} from 'lucide-react'
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar, 
  LineChart, 
  Line 
} from 'recharts'
import { motion, AnimatePresence } from 'framer-motion'
import useSecurityStore from '../store/useSecurityStore'
import { toast } from 'react-toastify'

const Dashboard = () => {
  const { systemStatus, triggerIncident, resolveIncidents, activeThreats } = useSecurityStore()
  
  const [threatEvents] = useState([
    { id: 1, type: 'Malware', origin: 'Chennai, IN', target: 'Endpoint 4', severity: 'Critical', time: 'Just now' },
    { id: 2, type: 'Phishing', origin: 'Unknown (VPN)', target: 'Prane (User)', severity: 'High', time: '2m ago' },
    { id: 3, type: 'Port Scan', origin: 'San Jose, US', target: 'Edge Firewall', severity: 'Medium', time: '5m ago' },
    { id: 4, type: 'DDoS', origin: 'Botnet (Global)', target: 'API Gateway', severity: 'High', time: '12m ago' },
  ])

  const stats = [
    { label: 'Active Threats', value: activeThreats, color: systemStatus !== 'nominal' ? '#ff1744' : 'var(--error)', icon: ShieldAlert, trend: '+3 since morning', alert: systemStatus !== 'nominal' },
    { label: 'Isolated Endpoints', value: '4', color: 'var(--primary-container)', icon: Monitor, trend: 'Stable' },
    { label: 'Network Health', value: systemStatus === 'nominal' ? '98%' : '64%', color: systemStatus === 'nominal' ? 'var(--secondary)' : '#ffa000', icon: Globe, trend: '-2% (DDoS)', alert: systemStatus !== 'nominal' },
    { label: 'SaaS Accesses', value: '1,240', color: 'var(--on-surface)', icon: Activity, trend: '+420 (Normal)' },
  ]

  const lineData = [
    { name: '00:00', threats: 10, blocks: 45 },
    { name: '04:00', threats: 25, blocks: 110 },
    { name: '08:00', threats: 45, blocks: 180 },
    { name: '12:00', threats: 15, blocks: 90 },
    { name: '16:00', threats: 35, blocks: 140 },
    { name: '20:00', threats: 50, blocks: 210 },
    { name: '23:59', threats: 22, blocks: 95 },
  ]

  const pieData = [
    { name: 'Phishing', value: 400, color: '#00e5ff' },
    { name: 'Malware', value: 300, color: '#ffb4ab' },
    { name: 'Ransomware', value: 100, color: '#ff1744' },
    { name: 'DDoS', value: 200, color: '#ffb300' },
  ]

  const handleSimulate = () => {
    triggerIncident('critical')
    toast.error('CRITICAL INCIDENT DETECTED: Multi-vector DDoS on Edge Firewall', {
      position: "top-center",
      autoClose: 10000,
      theme: "dark"
    })
  }

  const statusColor = systemStatus === 'critical' ? '#ff1744' : systemStatus === 'warning' ? '#ffa000' : 'var(--secondary)'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <AnimatePresence>
        {systemStatus !== 'nominal' && (
          <motion.div 
            initial={{ height: 0, opacity: 0, y: -20 }}
            animate={{ height: 'auto', opacity: 1, y: 0 }}
            exit={{ height: 0, opacity: 0, y: -20 }}
            style={{ 
              background: '#ff1744', 
              color: '#fff', 
              padding: '16px 24px', 
              borderRadius: '12px', 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              boxShadow: '0 0 40px rgba(255, 23, 68, 0.5)',
              zIndex: 10,
              border: '2px solid rgba(255,255,255,0.2)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div className="pulse" style={{ background: '#fff', borderRadius: '50%', padding: '8px' }}>
                <ShieldAlert size={24} color="#ff1744" />
              </div>
              <div>
                <span style={{ fontWeight: 900, fontSize: '1.2rem', letterSpacing: '1px' }}>EMERGENCY ALERT: SYSTEM COMPROMISED</span>
                <p style={{ fontSize: '0.85rem', opacity: 0.9 }}>Multiple breaches detected in the APAC region.</p>
              </div>
            </div>
            <button 
              onClick={resolveIncidents} 
              style={{ 
                background: '#fff', 
                color: '#ff1744', 
                border: 'none', 
                padding: '10px 24px', 
                borderRadius: '8px', 
                fontWeight: 900, 
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                transition: '0.2s'
              }}
              onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            >
              RESOLVE & RECOVER
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
         <div>
           <h2 className="display-font" style={{ fontSize: '1.75rem', fontWeight: 800 }}>Security Command Center</h2>
           <p style={{ color: 'var(--on-surface-variant)', fontSize: '0.9rem' }}>Global threat telemetry is being processed by AI Sentinels.</p>
         </div>
         <button 
           className="neo-glow" 
           onClick={handleSimulate} 
           style={{ 
             background: 'rgba(255, 23, 68, 0.1)', 
             border: '1px solid #ff1744', 
             color: '#ff1744', 
             padding: '12px 24px', 
             borderRadius: '12px', 
             fontWeight: 800, 
             cursor: 'pointer',
             display: 'flex',
             alignItems: 'center',
             gap: '10px'
           }}
         >
           <Zap size={18} /> Simulate Breach
         </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
        {stats.map((stat, i) => {
          const Icon = stat.icon
          return (
            <motion.div 
              key={i} 
              className={`glass-card ${stat.alert ? 'alert-pulse' : 'neo-glow'}`} 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                border: stat.alert ? '1px solid #ff1744' : '1px solid var(--glass-border)'
              }}
            >
              <div>
                <p style={{ color: 'var(--on-surface-variant)', fontSize: '0.85rem', marginBottom: '4px' }}>{stat.label}</p>
                <h3 className="display-font" style={{ fontSize: '1.75rem', fontWeight: 700, color: '#fff' }}>{stat.value}</h3>
                <p style={{ fontSize: '0.75rem', color: stat.color, marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <ArrowUpRight size={12} /> {stat.trend}
                </p>
              </div>
              <Icon size={32} color={stat.color} />
            </motion.div>
          )
        })}

        <motion.div 
          className="glass-card" 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          style={{ gridColumn: 'span 3', minHeight: '400px' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h3 className="display-font" style={{ fontSize: '1.25rem', color: '#fff' }}>Threat History & Blocking Efficiency</h3>
            <div style={{ display: 'flex', gap: '12px' }}>
              <span className={`status-indicator ${systemStatus === 'nominal' ? 'status-safe' : 'status-alert'}`}></span> 
              <span style={{ fontSize: '0.8rem', color: 'var(--on-surface-variant)' }}>
                {systemStatus === 'nominal' ? 'Real-time Monitoring Active' : 'SYSTEM UNDER ATTACK'}
              </span>
            </div>
          </div>
          <div style={{ width: '100%', height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={lineData}>
                <defs>
                  <linearGradient id="colorThreats" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={statusColor} stopOpacity={0.3}/>
                    <stop offset="95%" stopColor={statusColor} stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorBlocks" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--secondary)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--secondary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" stroke="var(--on-surface-variant)" fontSize={12} />
                <YAxis stroke="var(--on-surface-variant)" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--surface-high)', 
                    border: '1px solid var(--glass-border)',
                    borderRadius: '12px',
                    color: '#fff' 
                  }} 
                />
                <Area type="monotone" dataKey="threats" stroke={statusColor} fillOpacity={1} fill="url(#colorThreats)" strokeWidth={2} />
                <Area type="monotone" dataKey="blocks" stroke="var(--secondary)" fillOpacity={1} fill="url(#colorBlocks)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div 
          className="glass-card" 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          style={{ gridColumn: 'span 1' }}
        >
          <h3 className="display-font" style={{ fontSize: '1.1rem', color: '#fff', marginBottom: '16px' }}>Threat Distribution</h3>
          <div style={{ width: '100%', height: '200px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '16px' }}>
            {pieData.map((p, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '2px', backgroundColor: p.color }}></span>
                  <span style={{ color: 'var(--on-surface-variant)' }}>{p.name}</span>
                </div>
                <span style={{ fontWeight: 600 }}>{((p.value / 1000) * 100).toFixed(0)}%</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          className="glass-card" 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          style={{ gridColumn: 'span 2' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 className="display-font" style={{ fontSize: '1.1rem', color: '#fff' }}>Live Attack Feed</h3>
            <button style={{ all: 'unset', color: 'var(--primary-container)', fontSize: '0.8rem', cursor: 'pointer', fontWeight: 500 }}>View All Logs</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {threatEvents.map((ev, i) => (
              <div key={ev.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <div style={{ padding: '8px', borderRadius: '8px', background: ev.severity === 'Critical' ? 'rgba(255,23,68,0.1)' : 'rgba(0,229,255,0.05)' }}>
                    <FileWarning size={18} color={ev.severity === 'Critical' ? '#ff1744' : 'var(--primary-container)'} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: 600 }}>{ev.type} Attack Detected</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)' }}>Target: {ev.target} | Origin: {ev.origin}</p>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ 
                    fontSize: '0.7rem', 
                    padding: '2px 8px', 
                    borderRadius: '100px', 
                    background: ev.severity === 'Critical' ? '#ff1744' : (ev.severity === 'High' ? '#ffb300' : 'var(--primary-container)'),
                    color: '#fff',
                    fontWeight: 600,
                    textTransform: 'uppercase'
                  }}>{ev.severity}</span>
                  <p style={{ fontSize: '0.7rem', color: 'var(--on-surface-variant)', marginTop: '4px' }}>{ev.time}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          className="glass-card" 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          style={{ gridColumn: 'span 2' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 className="display-font" style={{ fontSize: '1.1rem', color: '#fff' }}>Compliance & Posture</h3>
            <span style={{ fontSize: '0.9rem', fontWeight: 700, color: systemStatus === 'nominal' ? 'var(--secondary)' : '#ffb300' }}>
              {systemStatus === 'nominal' ? 'GOOD' : 'WARNING'}
            </span>
          </div>
          <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
            <div style={{ position: 'relative', width: '120px', height: '120px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <svg style={{ transform: 'rotate(-90deg)', width: '120px', height: '120px' }}>
                <circle cx="60" cy="60" r="50" fill="transparent" stroke="var(--surface-high)" strokeWidth="10" />
                <circle 
                  cx="60" cy="60" r="50" fill="transparent" stroke={statusColor} strokeWidth="10" 
                  strokeDasharray="314" strokeDashoffset={systemStatus === 'nominal' ? 47 : 120}
                  strokeLinecap="round"
                  style={{ transition: '1s' }}
                />
              </svg>
              <div style={{ position: 'absolute', textAlign: 'center' }}>
                <span className="display-font" style={{ fontSize: '1.5rem', fontWeight: 700 }}>{systemStatus === 'nominal' ? '85%' : '62%'}</span>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: '0.85rem', color: 'var(--on-surface-variant)', marginBottom: '12px' }}>
                {systemStatus === 'nominal' 
                  ? 'Your system is currently meeting ISO 27001 and SOC 2 standards. 2 minor vulnerabilities in Edge Firewall require patching.'
                  : 'CRITICAL WARNING: System compliance has dropped below 70% due to active multi-vector threats.'
                }
              </p>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button className="sidebar-link" style={{ fontSize: '0.8rem', background: 'var(--surface-high)', padding: '6px 12px' }}>Download Report</button>
                <button className="sidebar-link" style={{ fontSize: '0.8rem', background: 'rgba(50,229,108,0.1)', color: 'var(--secondary)', padding: '6px 12px' }}>Analyze Gap</button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Dashboard
