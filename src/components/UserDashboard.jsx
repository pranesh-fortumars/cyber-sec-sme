import React from 'react'
import { ShieldAlert, ShieldCheck, Mail, MonitorSmartphone, Smartphone, CheckCircle, Activity, AlertTriangle, Cpu, Globe, Lock, Shield } from 'lucide-react'
import { motion } from 'framer-motion'
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts'

const UserDashboard = () => {
  const securityScore = 92
  const scanData = [
    { time: 'Mon', risk: 10 },
    { time: 'Tue', risk: 8 },
    { time: 'Wed', risk: 25 },
    { time: 'Thu', risk: 15 },
    { time: 'Fri', risk: 5 },
    { time: 'Sat', risk: 12 },
    { time: 'Sun', risk: 8 },
  ]

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 300px', gap: '24px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {/* Welcome & Device Status */}
        <motion.div 
          className="glass-card" 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }}
          style={{ background: 'linear-gradient(135deg, rgba(0,229,255,0.05) 0%, transparent 100%)' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h2 className="display-font" style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Security Overview</h2>
              <p style={{ color: 'var(--on-surface-variant)' }}>Your personal device workspace is protected by Sentinel AI.</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--secondary)' }}>{securityScore}%</div>
              <p style={{ fontSize: '0.8rem', color: 'var(--on-surface-variant)' }}>Device Trust Score</p>
            </div>
          </div>
        </motion.div>

        {/* Protection Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
          {[
            { label: 'Real-time Protection', status: 'Active', icon: ShieldCheck, color: 'var(--secondary)' },
            { label: 'Cloud Sandbox', status: 'Enabled', icon: Cpu, color: 'var(--primary-container)' },
            { label: 'Web Shield', status: 'Active', icon: Globe, color: 'var(--primary-container)' },
          ].map((item, i) => (
            <motion.div key={i} className="glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} style={{ textAlign: 'center' }}>
              <item.icon size={32} color={item.color} style={{ margin: '0 auto 12px' }} />
              <h4 style={{ fontSize: '0.9rem', marginBottom: '4px' }}>{item.label}</h4>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: item.color }}>{item.status}</span>
            </motion.div>
          ))}
        </div>

        {/* Device Risk Timeline */}
        <motion.div className="glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <h3 className="display-font" style={{ fontSize: '1.2rem', marginBottom: '20px' }}>Personal Threat Activity</h3>
          <div style={{ width: '100%', height: '200px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={scanData}>
                <defs>
                  <linearGradient id="userRisk" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary-container)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--primary-container)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" hide />
                <Tooltip contentStyle={{ background: 'var(--surface-high)', border: 'none', borderRadius: '8px' }} />
                <Area type="monotone" dataKey="risk" stroke="var(--primary-container)" strokeWidth={3} fill="url(#userRisk)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Active Session Control */}
        <motion.div className="glass-card neo-glow" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
             <Lock size={24} color="var(--primary-container)" />
             <h3 className="display-font" style={{ fontSize: '1.2rem' }}>Identity Management</h3>
           </div>
           <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px' }}>
                 <div>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: 700 }}>2FA Method: Auth App</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)' }}>Last verified: 30m ago</p>
                 </div>
                 <button style={{ all: 'unset', background: 'var(--surface-high)', padding: '6px 12px', borderRadius: '6px', fontSize: '0.75rem', cursor: 'pointer' }}>Manage</button>
              </div>
           </div>
        </motion.div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {/* Quick Report */}
        <div className="glass-card" style={{ background: 'rgba(0,229,255,0.05)' }}>
          <h4 className="display-font" style={{ fontSize: '1rem', marginBottom: '16px' }}>Report Suspicious Activity</h4>
          <p style={{ fontSize: '0.8rem', color: 'var(--on-surface-variant)', lineHeight: 1.5, marginBottom: '20px' }}>
            Seen a suspicious email? Click below to report it to the SOC team for immediate analysis.
          </p>
          <button style={{ width: '100%', padding: '12px', background: 'var(--primary-container)', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '0.9rem', fontWeight: 700, cursor: 'pointer' }}>Report Phishing</button>
        </div>

        {/* My Devices */}
        <div className="glass-card">
          <h4 className="display-font" style={{ fontSize: '1rem', marginBottom: '16px' }}>My Protected Devices</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[
              { name: 'iPhone 15 Pro', status: 'Protected', icon: Smartphone },
              { name: 'MacBook Pro M3', status: 'Protected', icon: MonitorSmartphone },
              { name: 'Office-PC-01', status: 'Action Needed', icon: MonitorSmartphone, alert: true },
            ].map((dev, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <dev.icon size={16} color={dev.alert ? '#ff1744' : 'var(--on-surface-variant)'} />
                  <span>{dev.name}</span>
                </div>
                <span className={`status-indicator ${dev.alert ? 'status-alert' : 'status-safe'}`}></span>
              </div>
            ))}
          </div>
        </div>

        {/* Security Tips */}
        <div className="glass-card neo-glow">
           <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
             <Activity size={20} color="var(--primary-container)" />
             <h4 className="display-font" style={{ fontSize: '1rem' }}>AI Security Tip</h4>
           </div>
           <p style={{ fontSize: '0.8rem', color: 'var(--on-surface-variant)', lineHeight: 1.5 }}>
             "Your **Office-PC-01** has a pending OS update. Apply it now to patch a critical zero-day vulnerability detected in the fleet."
           </p>
        </div>
      </div>
    </div>
  )
}

export default UserDashboard
