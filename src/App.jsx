import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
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
import SOAR from './components/SOAR'
import DigitalVault from './components/DigitalVault'
import useSecurityStore from './store/useSecurityStore'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

function App() {
  const { activeTab, setActiveTab, isLoggedIn, setLoggedIn, userRole, setUserRole, systemStatus, logout } = useSecurityStore()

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
      case 'playbooks': return <SOAR />
      case 'vault': return <DigitalVault />
      case 'settings': return <Settings onLogout={logout} />
      default: return userRole === 'admin' ? <Dashboard /> : <UserDashboard />
    }
  }

  const handleLogin = (role) => {
    setUserRole(role)
    setLoggedIn(true)
    toast.success(`Secure Session Established as ${role === 'admin' ? 'Administrator' : 'Standard User'}`)
  }

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />
  }

  const statusColor = systemStatus === 'critical' ? '#ff1744' : systemStatus === 'warning' ? '#ffa000' : 'var(--secondary)'

  return (
    <div className="app-container" style={{ 
      display: 'flex', 
      minHeight: '100vh', 
      backgroundColor: 'var(--background)',
      boxShadow: systemStatus !== 'nominal' ? `inset 0 0 100px ${statusColor}22` : 'none',
      transition: '0.5s',
      overflow: 'hidden'
    }}>
      <ToastContainer position="top-right" theme="dark" pauseOnFocusLoss={false} />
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
