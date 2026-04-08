import React from 'react'
import { BrainCircuit, Activity, UserCheck, AlertCircle, History, Zap, ShieldAlert, Cpu, Fingerprint, Bot, MapPin, Clock, ArrowUpRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts'

const AIIntelligence = () => {
  const behaviorData = [
    { subject: 'Login Time', A: 120, fullMark: 150 },
    { subject: 'Data Flow', A: 98, fullMark: 150 },
    { subject: 'App Usage', A: 86, fullMark: 150 },
    { subject: 'Geo-Loc', A: 99, fullMark: 150 },
    { subject: 'SaaS Integration', A: 85, fullMark: 150 },
    { subject: 'Device Health', A: 65, fullMark: 150 },
  ]

  const anomalies = [
    { id: 1, user: 'John Doe (Dev)', alert: 'Impossible Travel Detected', details: 'Login from Chennai (10:00 AM) and London (10:15 AM)', risk: 'Severe' },
    { id: 2, user: 'Sarah Smith (HR)', alert: 'Anomalous Data Exfiltration', details: 'Uploaded 45GB to Personal Dropbox during midnight.', risk: 'High' },
    { id: 3, user: 'Unknown Admin', alert: 'Out-of-Hours API Access', details: 'Privileged access from static IP not in whitelist.', risk: 'Medium' },
  ]

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '24px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {/* UEBA Radar Chart */}
        <motion.div className="glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
             <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <div style={{ background: 'var(--primary-container)', padding: '10px', borderRadius: '12px' }}>
                   <BrainCircuit size={28} color="var(--on-primary-container)" />
                </div>
                <div>
                   <h3 className="display-font" style={{ fontSize: '1.25rem' }}>UEBA Behavior Profiling</h3>
                   <p style={{ fontSize: '0.8rem', color: 'var(--on-surface-variant)' }}>User & Entity Behavior Analytics engine (BETA 3.0)</p>
                </div>
             </div>
             <div style={{ textAlign: 'right' }}>
                <span className="display-font" style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary-container)' }}>89.4</span>
                <p style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)' }}>Global Trust Score</p>
             </div>
          </div>

          <div style={{ width: '100%', height: '400px', display: 'flex', justifyContent: 'center' }}>
             <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={behaviorData}>
                   <PolarGrid stroke="var(--glass-border)" />
                   <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--on-surface-variant)', fontSize: 12 }} />
                   <PolarRadiusAxis hide />
                   <Radar name="User Profiles" dataKey="A" stroke="var(--primary-container)" fill="var(--primary-container)" fillOpacity={0.4} />
                   <Tooltip contentStyle={{ background: 'var(--surface-high)', border: 'none' }} />
                </RadarChart>
             </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Anomaly Timeline */}
        <motion.div className="glass-card neo-glow-error" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
           <h3 className="display-font" style={{ fontSize: '1.2rem', marginBottom: '20px' }}>AI-Detected Anomalies</h3>
           <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {anomalies.map(ano => (
                 <div key={ano.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: 'rgba(255,23,68,0.05)', borderRadius: '12px', border: '1px solid rgba(255,23,68,0.1)' }}>
                    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                       <AlertCircle size={24} color="#ff1744" />
                       <div>
                          <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#ff1744' }}>{ano.alert}</h4>
                          <p style={{ fontSize: '0.8rem', fontWeight: 600, color: '#fff' }}>{ano.user}</p>
                          <p style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)', marginTop: '4px' }}>{ano.details}</p>
                       </div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                       <button style={{ all: 'unset', background: '#ff1744', color: '#fff', padding: '6px 12px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}>Challenge Session</button>
                    </div>
                 </div>
              ))}
           </div>
        </motion.div>
      </div>

      {/* Side Column - AI Intel Scoring & UEBA info */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <motion.div className="glass-card" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
           <h4 className="display-font" style={{ fontSize: '1rem', marginBottom: '16px' }}>AI Risk Decomposition</h4>
           <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { label: 'Login Behavior', score: 85, color: 'var(--secondary)' },
                { label: 'File Access Patterns', score: 42, color: '#ff1744' },
                { label: 'Privileged Querying', score: 78, color: '#ffb300' },
                { label: 'Impossible Travel', score: 92, color: 'var(--secondary)' },
              ].map((r, i) => (
                 <div key={i}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '6px' }}>
                       <span>{r.label}</span>
                       <span style={{ fontWeight: 700, color: r.color }}>{r.score}/100</span>
                    </div>
                    <div style={{ height: '3px', background: 'var(--surface-high)', borderRadius: '1.5px' }}>
                       <div style={{ width: `${r.score}%`, height: '100%', background: r.color, borderRadius: '1.5px' }} />
                    </div>
                 </div>
              ))}
           </div>
        </motion.div>

        <motion.div className="glass-card neo-glow" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <Bot size={24} color="var(--primary-container)" />
              <h4 className="display-font" style={{ fontSize: '1rem' }}>AI Sentinel Report</h4>
           </div>
           <p style={{ fontSize: '0.8rem', color: 'var(--on-surface-variant)', lineHeight: 1.5, marginBottom: '20px' }}>
             "The UEBA engine detected **Sarah Smith** attempting to exfiltrate data after-hours. I've already locked her session and triggered a mandatory MFA challenge."
           </p>
           <div style={{ display: 'flex', gap: '12px', padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', alignItems: 'center' }}>
              <MapPin size={16} color="var(--on-surface-variant)" />
              <span style={{ fontSize: '0.75rem' }}>Active monitoring (Global Cluster)</span>
           </div>
        </motion.div>

        <motion.div className="glass-card" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
           <h4 className="display-font" style={{ fontSize: '1rem', marginBottom: '12px' }}>Real-time Risk Engine</h4>
           <div style={{ padding: '20px', border: '1px solid var(--glass-border)', borderRadius: '12px', textAlign: 'center' }}>
              <span className="display-font" style={{ fontSize: '2.5rem', fontWeight: 800, color: '#fff' }}>LOW</span>
              <p style={{ fontSize: '0.8rem', color: 'var(--secondary)', fontWeight: 700 }}>Network Entropy Stable</p>
           </div>
           <p style={{ fontSize: '0.7rem', color: 'var(--on-surface-variant)', marginTop: '12px', textAlign: 'center' }}>Last risk recalculation: {new Date().toLocaleTimeString()}</p>
        </motion.div>
      </div>
    </div>
  )
}

export default AIIntelligence
