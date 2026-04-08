import React, { useState, useRef, useEffect } from 'react'
import { Bot, X, Send, Command, Sparkles, AlertCircle, ShieldCheck } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([
    { id: 1, type: 'bot', text: 'Hello! I am your AI Security Assistant. How can I help you protect your organization today?' }
  ])
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSend = () => {
    if (!input.trim()) return
    
    const userMsg = { id: Date.now(), type: 'user', text: input }
    setMessages(prev => [...prev, userMsg])
    setInput('')

    // Simulation of AI Response
    setTimeout(() => {
      let botResponse = "I'm analyzing that for you..."
      
      if (input.toLowerCase().includes('phish')) {
        botResponse = "I've detected a high volume of phishing attempts targeting your CEO. I've automatically updated the link-rewriting rules for the next 24 hours. Would you like to enable safe browsing warnings for all users?"
      } else if (input.toLowerCase().includes('patch')) {
        botResponse = "We have 2 critical OS vulnerabilities on your Edge Firewall. The patches are available; should I schedule the automated patch during the next maintenance window (2AM local time)?"
      } else {
        botResponse = "Based on current network telemetry, everything seems stable. I am monitoring for lateral movement patterns across your VLAN-2."
      }

      setMessages(prev => [...prev, { id: Date.now() + 1, type: 'bot', text: botResponse }])
    }, 1500)
  }

  return (
    <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 1000 }}>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="glass-card neo-glow"
            style={{ width: '380px', height: '520px', marginBottom: '16px', display: 'flex', flexDirection: 'column', padding: 0 }}
          >
            {/* Header */}
            <div style={{ padding: '20px', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.02)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ background: 'var(--primary-container)', padding: '6px', borderRadius: '8px' }}>
                  <Bot size={20} color="var(--on-primary-container)" />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Sentinel AI Assist</h4>
                  <span style={{ fontSize: '0.7rem', color: 'var(--secondary)' }}>Active Security Monitor</span>
                </div>
              </div>
              <X size={20} style={{ cursor: 'pointer', color: 'var(--on-surface-variant)' }} onClick={() => setIsOpen(false)} />
            </div>

            {/* Messages */}
            <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {messages.map(msg => (
                <div key={msg.id} style={{ alignSelf: msg.type === 'bot' ? 'flex-start' : 'flex-end', maxWidth: '85%' }}>
                  <div style={{ 
                    padding: '12px 16px', 
                    borderRadius: msg.type === 'bot' ? '16px 16px 16px 0px' : '16px 16px 0px 16px',
                    background: msg.type === 'bot' ? 'var(--surface-high)' : 'var(--primary-container)',
                    color: msg.type === 'bot' ? '#fff' : 'var(--on-primary-container)',
                    fontSize: '0.9rem',
                    fontWeight: 500,
                    lineHeight: 1.5,
                    boxShadow: msg.type === 'bot' ? 'none' : '0 4px 12px rgba(0,229,255,0.2)'
                  }}>
                    {msg.text}
                  </div>
                  {msg.type === 'bot' && (
                    <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                      <Sparkles size={12} color="var(--primary-container)" />
                      <span style={{ fontSize: '0.65rem', color: 'var(--on-surface-variant)', fontWeight: 600, textTransform: 'uppercase' }}>AI Recommendation</span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Input */}
            <div style={{ padding: '20px', borderTop: '1px solid var(--glass-border)' }}>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
                <button style={{ all: 'unset', fontSize: '0.7rem', background: 'var(--surface-high)', padding: '4px 10px', borderRadius: '4px', cursor: 'pointer', border: '1px solid var(--glass-border)' }}>Patch Stats</button>
                <button style={{ all: 'unset', fontSize: '0.7rem', background: 'var(--surface-high)', padding: '4px 10px', borderRadius: '4px', cursor: 'pointer', border: '1px solid var(--glass-border)' }}>Active Threats</button>
                <button style={{ all: 'unset', fontSize: '0.7rem', background: 'var(--surface-high)', padding: '4px 10px', borderRadius: '4px', cursor: 'pointer', border: '1px solid var(--glass-border)' }}>Compliance Report</button>
              </div>
              <div style={{ display: 'flex', gap: '8px', background: 'var(--surface-lowest)', padding: '4px', borderRadius: '10px', border: '1px solid var(--glass-border)' }}>
                <input 
                  type="text" 
                  placeholder="Ask about your security..." 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  style={{ all: 'unset', flex: 1, padding: '10px 12px', fontSize: '0.9rem', color: '#fff' }}
                />
                <button 
                  onClick={handleSend}
                  style={{ all: 'unset', background: 'var(--primary-container)', color: 'var(--on-primary-container)', width: '38px', height: '38px', borderRadius: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer' }}>
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        style={{ 
          all: 'unset', 
          width: '64px', height: '64px', 
          borderRadius: '50%', 
          background: 'var(--primary-container)', 
          color: 'var(--on-primary-container)',
          display: 'flex', justifyContent: 'center', alignItems: 'center',
          boxShadow: '0 8px 32px rgba(0, 229, 255, 0.4)',
          cursor: 'pointer'
        }}
      >
        <Bot size={28} />
      </motion.button>
    </div>
  )
}

export default AIAssistant
