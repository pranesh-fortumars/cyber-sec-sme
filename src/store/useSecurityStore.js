import { create } from 'zustand'

const useSecurityStore = create((set) => ({
  userRole: 'admin',
  isLoggedIn: false,
  activeTab: 'dashboard',
  activeThreats: 12,
  notifications: [],
  systemStatus: 'nominal', // 'nominal', 'warning', 'critical'
  
  setUserRole: (role) => set({ userRole: role }),
  setLoggedIn: (status) => set({ isLoggedIn: status }),
  setActiveTab: (tab) => set({ activeTab: tab }),
  
  addNotification: (note) => set((state) => ({ 
    notifications: [note, ...state.notifications].slice(0, 5) 
  })),
  
  triggerIncident: (severity) => set({ 
    systemStatus: severity === 'critical' ? 'critical' : 'warning',
    activeThreats: Math.floor(Math.random() * 50) + 10
  }),
  
  resolveIncidents: () => set({ systemStatus: 'nominal', activeThreats: 12 }),

  logout: () => set({ 
    isLoggedIn: false, 
    userRole: 'admin', 
    activeTab: 'dashboard', 
    systemStatus: 'nominal', 
    activeThreats: 12,
    notifications: [] 
  })
}))

export default useSecurityStore
