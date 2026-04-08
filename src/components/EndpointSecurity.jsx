import React from 'react'
import { ShieldCheck, Lock, Monitor, Cpu, BrainCircuit, FileCheck, Settings as SettingsIcon, AlertCircle, ShieldQuestion, Globe, MapPin, Activity, Fingerprint, Zap, CheckCircle2 } from 'lucide-react'
import { motion } from 'framer-motion'

const EndpointSecurity = () => {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
      <motion.div className="glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ gridColumn: 'span 3' }}>
        <h3 className="display-font" style={{ fontSize: '1.25rem', marginBottom: '20px' }}>EndpointSecurity Module (Phase 1/2)</h3>
        <p style={{ color: 'var(--on-surface-variant)', fontSize: '0.9rem', maxWidth: '800px' }}>
          This core security module is currently active and monitoring your infrastructure. 
          The latest telemetry data indicates no high-risk anomalies in the last 24 hours.
        </p>
      </motion.div>

      <motion.div className="glass-card neo-glow" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <ShieldCheck size={24} color="var(--secondary)" />
          <h4 style={{ fontWeight: 600 }}>Active Protocols</h4>
        </div>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.85rem', color: 'var(--on-surface-variant)' }}>
          <li style={{ display: 'flex', justifyContent: 'space-between' }}><span>Real-time Monitoring</span> <CheckCircle2 size={16} color="var(--secondary)" /></li>
          <li style={{ display: 'flex', justifyContent: 'space-between' }}><span>Signature Heuristics</span> <CheckCircle2 size={16} color="var(--secondary)" /></li>
          <li style={{ display: 'flex', justifyContent: 'space-between' }}><span>Behavioral Analysis</span> <CheckCircle2 size={16} color="var(--secondary)" /></li>
        </ul>
      </motion.div>

      <motion.div className="glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <Activity size={24} color="var(--primary-container)" />
          <h4 style={{ fontWeight: 600 }}>Module Performance</h4>
        </div>
        <div style={{ height: '80px', width: '100%', background: 'linear-gradient(90deg, transparent 0%, rgba(0,229,255,0.05) 50%, transparent 100%)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '2px', background: 'var(--primary-container)', opacity: 0.3 }} />
          <div style={{ display: 'flex', height: '100%', alignItems: 'flex-end', gap: '4px', padding: '0 8px' }}>
             {Array(20).fill(0).map((_, i) => (
                <div key={i} style={{ flex: 1, background: 'var(--primary-container)', opacity: Math.random() * 0.5 + 0.2, height: (Math.random() * 60 + 20) + '%' }} />
             ))}
          </div>
        </div>
      </motion.div>

      <motion.div className="glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <AlertCircle size={24} color="var(--error)" />
          <h4 style={{ fontWeight: 600 }}>Vulnerabilities Found</h4>
        </div>
        <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>02</div>
        <p style={{ fontSize: '0.75rem', color: 'var(--error)', marginTop: '4px' }}>Patch requested for VLAN-2</p>
      </motion.div>
    </div>
  )
}

export default EndpointSecurity
