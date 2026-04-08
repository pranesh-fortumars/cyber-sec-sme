import React, { useState } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import AntiPhishing from './components/AntiPhishing'
import NetworkSecurity from './components/NetworkSecurity'
import EndpointSecurity from './components/EndpointSecurity'
import EDRXDR from './components/EDRXDR'
import AIIntelligence from './components/AIIntelligence'
import ZeroTrust from './components/ZeroTrust'
import Compliance from './components/Compliance'
import Settings from './components/Settings'
import AIAssistant from './components/AIAssistant'
import UserDashboard from './components/UserDashboard'
import Login from './components/Login'
import { motion, AnimatePresence } from 'framer-motion'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userRole, setUserRole] = useState('admin') // 'admin' or 'user'

  const renderContent = () => {
    // Shared tabs or role-specific content
    if (activeTab === 'dashboard') {
      return userRole === 'admin' ? <Dashboard /> : <UserDashboard />
    }
    
    switch (activeTab) {
      case 'anti-phishing': return <AntiPhishing />
      case 'network': return <NetworkSecurity />
      case 'endpoint': return <EndpointSecurity />
      case 'edr-xdr': return <EDRXDR />
      case 'ai-intel': return <AIIntelligence />
      case 'zero-trust': return <ZeroTrust />
      case 'compliance': return <Compliance />
      case 'settings': return <Settings onLogout={() => setIsLoggedIn(false)} />
      default: return userRole === 'admin' ? <Dashboard /> : <UserDashboard />
    }
  }

  const handleLogin = (role) => {
    setUserRole(role)
    setIsLoggedIn(true)
  }

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />
  }

  return (
    <div className="app-container" style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--background)' }}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} userRole={userRole} />
      
      <main style={{ flex: 1, padding: '24px', overflowY: 'auto', position: 'relative' }}>
        <Header activeTab={activeTab} userRole={userRole} />
        
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            style={{ marginTop: '24px' }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>

        <AIAssistant />
      </main>
    </div>
  )
}

export default App
