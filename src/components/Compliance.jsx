import React from 'react'
import { FileCheck, Activity, ClipboardList, Shield, AlertCircle, CheckCircle, Clock, DownloadCloud, PieChart as PieIcon, ListFilter, Search, History, Share2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'

const Compliance = () => {
  const standards = [
    { name: 'ISO 27001', score: 85, status: 'In Progress', color: 'var(--primary-container)' },
    { name: 'SOC 2 Type II', score: 92, status: 'Compliant', color: 'var(--secondary)' },
    { name: 'GDPR / DPDP', score: 70, status: 'Action Required', color: '#ffb300' },
    { name: 'HIPAA', score: 100, status: 'Compliant', color: 'var(--secondary)' },
    { name: 'PCI-DSS', score: 45, status: 'Critical', color: '#ff1744' },
  ]

  const auditLogs = [
    { id: 1, event: 'Policy Update: Data Retention', module: 'GDPR', date: 'Oct 24, 2026', actor: 'SysAdmin' },
    { id: 2, event: 'Annual Access Review', module: 'SOC 2', date: 'Oct 22, 2026', actor: 'Compliance Officer' },
    { id: 3, event: 'Internal Vulnerability Scan', module: 'ISO 27001', date: 'Oct 20, 2026', actor: 'Automated Agent' },
  ]

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '24px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {/* Compliance Posture */}
        <motion.div className="glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
             <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <div style={{ background: 'var(--primary-container)', padding: '10px', borderRadius: '12px' }}>
                   <FileCheck size={28} color="var(--on-primary-container)" />
                </div>
                <div>
                   <h3 className="display-font" style={{ fontSize: '1.25rem' }}>Global Compliance Posture</h3>
                   <p style={{ fontSize: '0.8rem', color: 'var(--on-surface-variant)' }}>Automated monitoring against global regulatory standards.</p>
                </div>
             </div>
             <button style={{ all: 'unset', background: 'var(--primary-container)', color: 'var(--on-primary-container)', padding: '10px 20px', borderRadius: '10px', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <DownloadCloud size={18} /> Generate Auditor Pack
             </button>
           </div>

           <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {standards.map(std => (
                 <div key={std.name}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', alignItems: 'center' }}>
                       <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>{std.name}</h4>
                          <span style={{ fontSize: '0.7rem', color: std.color, fontWeight: 700 }}>{std.status}</span>
                       </div>
                       <span style={{ fontWeight: 800, fontSize: '1rem' }}>{std.score}%</span>
                    </div>
                    <div style={{ height: '8px', background: 'var(--surface-high)', borderRadius: '4px', position: 'relative', overflow: 'hidden' }}>
                       <div style={{ width: `${std.score}%`, height: '100%', background: std.color, borderRadius: '4px' }} />
                    </div>
                 </div>
              ))}
           </div>
        </motion.div>

        {/* Audit Logs */}
        <motion.div className="glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 className="display-font" style={{ fontSize: '1.2rem' }}>Continuous Compliance Audit</h3>
              <div style={{ display: 'flex', gap: '10px' }}>
                 <div style={{ padding: '6px 12px', background: 'var(--surface-high)', borderRadius: '6px', fontSize: '0.75rem', color: 'var(--on-surface-variant)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Search size={14} /> Filter Logs
                 </div>
              </div>
           </div>

           <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {auditLogs.map(log => (
                 <div key={log.id} style={{ display: 'grid', gridTemplateColumns: '1fr 120px 140px 100px', padding: '16px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', fontSize: '0.85rem', alignItems: 'center' }}>
                    <span style={{ fontWeight: 600 }}>{log.event}</span>
                    <span style={{ color: 'var(--primary-container)', fontWeight: 600 }}>{log.module}</span>
                    <span style={{ color: 'var(--on-surface-variant)' }}>{log.date}</span>
                    <span style={{ color: 'var(--on-surface-variant)', textAlign: 'right' }}>{log.actor}</span>
                 </div>
              ))}
           </div>
        </motion.div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {/* Compliance Gauge */}
        <motion.div className="glass-card neo-glow" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
           <h4 className="display-font" style={{ fontSize: '1rem', marginBottom: '20px' }}>Overall Security Posture</h4>
           <div style={{ width: '100%', height: '180px', display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
              <svg width="150" height="150" viewBox="0 0 100 100">
                 <circle cx="50" cy="50" r="45" fill="none" stroke="var(--surface-high)" strokeWidth="8" />
                 <circle cx="50" cy="50" r="45" fill="none" stroke="var(--secondary)" strokeWidth="8" strokeDasharray="212" strokeDashoffset="56" strokeLinecap="round" />
              </svg>
              <div style={{ position: 'absolute', textAlign: 'center' }}>
                 <span className="display-font" style={{ fontSize: '1.75rem', fontWeight: 800 }}>82%</span>
              </div>
           </div>
           <p style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)', textAlign: 'center', marginTop: '16px' }}>
             Meeting 142/180 control requirements.
           </p>
        </motion.div>

        {/* Risk Register Preview */}
        <motion.div className="glass-card" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
           <h4 className="display-font" style={{ fontSize: '1rem', marginBottom: '16px' }}>Active Risk Register</h4>
           <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { label: 'Unpatched OS (Log4j)', risk: 'Critical', color: '#ff1744' },
                { label: 'Legacy VPN User', risk: 'High', color: '#ff1744' },
                { label: 'Cloud S3 Misconfig', risk: 'Medium', color: '#ffb300' },
              ].map((risk, i) => (
                 <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', background: 'rgba(255,255,255,0.02)', borderRadius: '6px' }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>{risk.label}</span>
                    <span style={{ fontSize: '0.7rem', fontWeight: 700, color: risk.color }}>{risk.risk}</span>
                 </div>
              ))}
           </div>
           <button style={{ width: '100%', padding: '10px', marginTop: '16px', background: 'var(--surface-high)', border: 'none', borderRadius: '6px', color: '#fff', fontSize: '0.8rem', fontWeight: 600 }}>Triage Risks</button>
        </motion.div>

        <motion.div className="glass-card" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} style={{ background: 'linear-gradient(135deg, rgba(76,175,80,0.1) 0%, transparent 100%)' }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <History size={20} color="var(--secondary)" />
              <h4 className="display-font" style={{ fontSize: '1rem' }}>Next Statutory Audit</h4>
           </div>
           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                 <p style={{ fontSize: '0.7rem', color: 'var(--on-surface-variant)' }}>Expected Window</p>
                 <p style={{ fontSize: '0.9rem', fontWeight: 700 }}>Jan 2026 (Q1)</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                 <p style={{ fontSize: '0.7rem', color: 'var(--on-surface-variant)' }}>Days Left</p>
                 <p style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--secondary)' }}>82 Days</p>
              </div>
           </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Compliance
