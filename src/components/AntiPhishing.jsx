import React, { useState } from 'react'
import { 
  ShieldCheck, 
  ShieldAlert, 
  Mail, 
  Search, 
  ExternalLink, 
  FileSearch, 
  History, 
  Trash2, 
  ShieldQuestion, 
  Activity, 
  Bot, 
  Fingerprint, 
  CheckCircle2, 
  ChevronRight, 
  Zap, 
  Cpu 
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const AntiPhishing = () => {
  const [activeAnalysis, setActiveAnalysis] = useState('email-grid')
  const [emails, setEmails] = useState([
    { id: 1, subject: 'Urgent: Password Reset Required', from: 'security@micros0ft-support.com', type: 'Phishing', score: 95, time: '10:14 AM', status: 'Quarantined' },
    { id: 2, subject: 'Invoice #84920 Pending Payment', from: 'billing@trusted-vendor.net', type: 'Malicious Link', score: 88, time: '09:45 AM', status: 'Blocked' },
    { id: 3, subject: 'Meeting Invite: Q2 Review', from: 'ceo@yourcompany.co', type: 'CEO Fraud', score: 92, time: 'Yesterday', status: 'Quarantined' },
    { id: 4, subject: 'Weekly Newsletter', from: 'news@industry-daily.com', type: 'Safe', score: 5, time: 'Yesterday', status: 'Delivered' },
  ])

  const [scanning, setScanning] = useState(false)
  const [scanResult, setScanResult] = useState(null)

  const handleScan = () => {
    setScanning(true)
    setTimeout(() => {
      setScanning(false)
      setScanResult({ 
        url: 'https://login-paypaI.secure-com.top/verify', 
        result: 'Malicious', 
        reason: 'Domain Spoofing & Domain-DGA Detected',
        score: 98
      })
    }, 2000)
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '24px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {/* URL/Attachment Scan Hub */}
        <motion.div className="glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h3 className="display-font" style={{ fontSize: '1.25rem', marginBottom: '20px' }}>Real-time Analysis Hub</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div style={{ padding: '20px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <ExternalLink size={20} color="var(--primary-container)" />
                <h4 style={{ fontSize: '1rem', fontWeight: 600 }}>URL Reputation Checker</h4>
              </div>
              <div style={{ position: 'relative', display: 'flex', gap: '8px' }}>
                <input 
                  type="text" 
                  placeholder="https://example-phish.com" 
                  style={{ all: 'unset', flex: 1, background: 'var(--surface-high)', padding: '10px 16px', borderRadius: '8px', fontSize: '0.9rem', color: '#fff' }}
                />
                <button 
                  onClick={handleScan}
                  disabled={scanning}
                  style={{ all: 'unset', background: 'var(--primary-container)', color: 'var(--on-primary-container)', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem' }}
                >
                  {scanning ? 'Scanning...' : 'Scan URL'}
                </button>
              </div>
              
              <AnimatePresence>
                {scanResult && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }} 
                    animate={{ opacity: 1, height: 'auto' }} 
                    style={{ marginTop: '16px', padding: '12px', background: 'rgba(244,67,54,0.1)', borderRadius: '8px', border: '1px solid rgba(244,67,54,0.2)' }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ color: '#ff1744', fontWeight: 700, fontSize: '0.8rem' }}>MALICIOUS (Risk Scored: {scanResult.score}/100)</span>
                      <ShieldAlert size={16} color="#ff1744" />
                    </div>
                    <p style={{ fontSize: '0.75rem', marginTop: '4px', color: 'var(--on-surface-variant)' }}>{scanResult.reason}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div style={{ padding: '20px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <FileSearch size={20} color="var(--primary-container)" />
                <h4 style={{ fontSize: '1rem', fontWeight: 600 }}>Malicious Attachment Scan</h4>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ border: '2px dashed var(--glass-border)', padding: '16px', borderRadius: '8px', textAlign: 'center', cursor: 'pointer' }}>
                  <p style={{ fontSize: '0.8rem', color: 'var(--on-surface-variant)' }}>Drag and drop files to scan in sandbox</p>
                  <p style={{ fontSize: '0.7rem', color: 'var(--primary-container)', marginTop: '4px' }}>Supports .pdf, .docx, .zip, .exe</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Email Quarantine/Log Table */}
        <motion.div className="glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 className="display-font" style={{ fontSize: '1.25rem' }}>Email Threat Log</h3>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button style={{ all: 'unset', background: 'var(--surface-high)', padding: '6px 12px', borderRadius: '4px', fontSize: '0.75rem', cursor: 'pointer' }}>All Types</button>
              <button style={{ all: 'unset', background: 'var(--surface-high)', padding: '6px 12px', borderRadius: '4px', fontSize: '0.75rem', cursor: 'pointer' }}>High Risk</button>
            </div>
          </div>

          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ color: 'var(--on-surface-variant)', fontSize: '0.75rem', borderBottom: '1px solid var(--glass-border)' }}>
                <th style={{ padding: '12px 0' }}>SENDER / SUBJECT</th>
                <th>THREAT TYPE</th>
                <th>AI SCORE</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>
            <tbody>
              {emails.map(email => (
                <tr key={email.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)', fontSize: '0.85rem' }}>
                  <td style={{ padding: '16px 0' }}>
                    <div style={{ fontWeight: 600, color: '#fff' }}>{email.subject}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)' }}>{email.from}</div>
                  </td>
                  <td>
                    <span style={{ color: email.type === 'Safe' ? 'var(--secondary)' : '#ffb4ab' }}>{email.type}</span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ width: '40px', height: '4px', background: 'var(--surface-high)', borderRadius: '2px', position: 'relative' }}>
                        <div style={{ width: `${email.score}%`, height: '100%', background: email.score > 80 ? '#ff1744' : 'var(--primary-container)', borderRadius: '2px' }} />
                      </div>
                      <span style={{ fontSize: '0.75rem' }}>{email.score}%</span>
                    </div>
                  </td>
                  <td>
                    <span style={{ 
                      fontSize: '0.7rem', 
                      padding: '2px 8px', 
                      borderRadius: '100px', 
                      background: email.status === 'Quarantined' ? 'rgba(255,179,0,0.1)' : (email.status === 'Blocked' ? 'rgba(244,67,54,0.1)' : 'rgba(76,175,80,0.1)'),
                      color: email.status === 'Quarantined' ? '#ffb300' : (email.status === 'Blocked' ? '#ff1744' : 'var(--secondary)'),
                      fontWeight: 600 
                    }}>{email.status}</span>
                  </td>
                  <td>
                    <ChevronRight size={16} color="var(--on-surface-variant)" style={{ cursor: 'pointer' }} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>

      {/* Side Column - AI Phishing Defense info */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <motion.div className="glass-card neo-glow" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <Bot size={24} color="var(--primary-container)" />
            <h4 className="display-font" style={{ fontSize: '1.1rem', color: '#fff' }}>AI-Powered Defense</h4>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--on-surface-variant)' }}>Content Analysis</span>
                <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>Active</span>
              </div>
              <div style={{ width: '100%', height: '4px', background: 'var(--surface-high)', borderRadius: '2px' }}>
                <div style={{ width: '100%', height: '100%', background: 'var(--secondary)', borderRadius: '2px' }} />
              </div>
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--on-surface-variant)' }}>Behavior Profiling</span>
                <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>92% Precision</span>
              </div>
              <div style={{ width: '100%', height: '4px', background: 'var(--surface-high)', borderRadius: '2px' }}>
                <div style={{ width: '92%', height: '100%', background: 'var(--primary-container)', borderRadius: '2px' }} />
              </div>
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--on-surface-variant)' }}>Domain Spoof Detection</span>
                <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>Global Sync</span>
              </div>
              <div style={{ width: '100%', height: '4px', background: 'var(--surface-high)', borderRadius: '2px' }}>
                <div style={{ width: '100%', height: '100%', background: 'var(--secondary)', borderRadius: '2px' }} />
              </div>
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)', lineHeight: 1.5 }}>
              Our AI analysis engine processes over 1M+ emails daily across our network to identify emerging Phish-as-a-Service (PhaaS) kits.
            </p>
          </div>
        </motion.div>

        <motion.div className="glass-card" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} style={{ background: 'linear-gradient(135deg, rgba(0,229,255,0.05) 0%, rgba(0,0,0,0) 100%)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <Zap size={24} color="#ffb300" />
            <h4 className="display-font" style={{ fontSize: '1.1rem', color: '#fff' }}>2026 Advanced Features</h4>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px', borderRadius: '6px', background: 'rgba(255,255,255,0.02)' }}>
              <Cpu size={16} color="var(--on-surface-variant)" />
              <span style={{ fontSize: '0.8rem' }}>Link Rewriting Active</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px', borderRadius: '6px', background: 'rgba(255,255,255,0.02)' }}>
              <ShieldQuestion size={16} color="var(--on-surface-variant)" />
              <span style={{ fontSize: '0.8rem' }}>QR Phish Detection</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px', borderRadius: '6px', background: 'rgba(255,255,255,0.02)' }}>
              <Fingerprint size={16} color="var(--on-surface-variant)" />
              <span style={{ fontSize: '0.8rem' }}>CEO Intent Analysis</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px', borderRadius: '6px', background: 'rgba(255,255,255,0.02)' }}>
              <CheckCircle2 size={16} color="var(--secondary)" />
              <span style={{ fontSize: '0.8rem' }}>Safe Browser Extension</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default AntiPhishing
