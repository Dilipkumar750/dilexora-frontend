import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import {
  INITIAL_ACTIVITIES,
  INITIAL_ATTENDANCE,
  INITIAL_BRANCHES,
  INITIAL_CALLS,
  INITIAL_CANDIDATES,
  INITIAL_COMPANIES,
  INITIAL_CST_ALLOCATIONS,
  INITIAL_DAY_CLOSINGS,
  INITIAL_EMPLOYEES,
  INITIAL_EXPENSES,
  INITIAL_GOALS,
  INITIAL_INVOICES,
  INITIAL_JOBS,
  INITIAL_LEADS,
  INITIAL_LEAVES,
  INITIAL_MASTERS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PRICE_REQUESTS,
  INITIAL_PRODUCTION_APPROVALS,
  INITIAL_PROJECTS,
  INITIAL_QUOTATIONS,
  INITIAL_TASKS,
  INITIAL_USERS,
  INITIAL_VENDORS,
  createInitialPermissions,
} from '../data/mockData'

const STORAGE_KEY = 'dilexora_enterprise_state_v1'

const defaultState = {
  companies: INITIAL_COMPANIES,
  activeCompanyId: INITIAL_COMPANIES[0].id,
  branches: INITIAL_BRANCHES,
  users: INITIAL_USERS,
  masters: INITIAL_MASTERS,
  leads: INITIAL_LEADS,
  tasks: INITIAL_TASKS,
  calls: INITIAL_CALLS,
  quotations: INITIAL_QUOTATIONS,
  dayClosings: INITIAL_DAY_CLOSINGS,
  priceRequests: INITIAL_PRICE_REQUESTS,
  cstAllocations: INITIAL_CST_ALLOCATIONS,
  productionApprovals: INITIAL_PRODUCTION_APPROVALS,
  employees: INITIAL_EMPLOYEES,
  attendance: INITIAL_ATTENDANCE,
  leaves: INITIAL_LEAVES,
  jobs: INITIAL_JOBS,
  candidates: INITIAL_CANDIDATES,
  goals: INITIAL_GOALS,
  projects: INITIAL_PROJECTS,
  invoices: INITIAL_INVOICES,
  expenses: INITIAL_EXPENSES,
  vendors: INITIAL_VENDORS,
  activities: INITIAL_ACTIVITIES,
  notifications: INITIAL_NOTIFICATIONS,
  permissions: createInitialPermissions(),
  auditLogs: [
    { id: 'AUD-1', time: new Date().toLocaleString('en-IN'), user: 'Dilip Kumar', module: 'System', action: 'Initialized Dilexora workspace session' },
  ],
  aiHistory: [
    {
      id: 'AI-1',
      mode: 'CRM Assistant',
      prompt: 'Summarize Q4 conversion momentum',
      response: 'Conversion velocity is strongest in Referral and Website Form channels. Prioritizing Negotiation-stage accounts yields the fastest near-term collections.',
      timestamp: 'Today, 09:30 AM',
    },
  ],
  darkMode: false,
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultState
    const parsed = JSON.parse(raw)
    return { ...defaultState, ...parsed }
  } catch {
    return defaultState
  }
}

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [state, setState] = useState(loadState)
  const [toasts, setToasts] = useState([])
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [isRefreshing, setIsRefreshing] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Ignore storage quota issues cleanly
    }
  }, [state])

  useEffect(() => {
    const root = document.documentElement
    if (state.darkMode) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [state.darkMode])

  const notify = useCallback((message, type = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    setToasts((prev) => [...prev.slice(-3), { id, message, type }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3200)
  }, [])

  const logAction = useCallback((module, action, actor = 'Dilip Kumar') => {
    const timeLabel = 'Just now'
    setState((prev) => ({
      ...prev,
      activities: [
        { id: `ACT-${Date.now()}`, time: timeLabel, actor, action, module },
        ...prev.activities.slice(0, 24),
      ],
      auditLogs: [
        { id: `AUD-${Date.now()}`, time: new Date().toLocaleString('en-IN'), user: actor, module, action },
        ...prev.auditLogs.slice(0, 49),
      ],
    }))
  }, [])

  const toggleDarkMode = useCallback(() => {
    setState((prev) => ({ ...prev, darkMode: !prev.darkMode }))
  }, [])

  const setActiveCompany = useCallback((companyId) => {
    setState((prev) => ({ ...prev, activeCompanyId: companyId }))
    notify('Switched active company workspace')
  }, [notify])

  const triggerRefresh = useCallback(() => {
    setIsRefreshing(true)
    setTimeout(() => {
      setIsRefreshing(false)
      notify('Dashboard metrics refreshed')
    }, 450)
  }, [notify])

  // Lead CRUD
  const addLead = useCallback((lead) => {
    const id = `LD-${Math.floor(1060 + Math.random() * 8900)}`
    const newLead = {
      ...lead,
      id,
      companyId: state.activeCompanyId,
      createdDate: lead.createdDate || new Date().toISOString().split('T')[0],
      dealValue: Number(lead.dealValue || 0),
      collectedAmount: Number(lead.collectedAmount || 0),
      products: lead.products || [],
    }
    setState((prev) => ({ ...prev, leads: [newLead, ...prev.leads] }))
    logAction('CRM', `created lead ${newLead.name} (${newLead.companyName || id})`)
    notify(`Lead ${newLead.name} added successfully`)
    return newLead
  }, [state.activeCompanyId, logAction, notify])

  const updateLead = useCallback((id, patch) => {
    setState((prev) => ({
      ...prev,
      leads: prev.leads.map((l) => (l.id === id ? { ...l, ...patch } : l)),
    }))
    logAction('CRM', `updated lead ${id}`)
    notify(`Lead ${id} updated`)
  }, [logAction, notify])

  const deleteLead = useCallback((id) => {
    setState((prev) => ({ ...prev, leads: prev.leads.filter((l) => l.id !== id) }))
    logAction('CRM', `deleted lead ${id}`)
    notify(`Lead ${id} removed`, 'info')
  }, [logAction, notify])

  const mergeLeads = useCallback((primaryId, secondaryId) => {
    setState((prev) => {
      const primary = prev.leads.find((l) => l.id === primaryId)
      const secondary = prev.leads.find((l) => l.id === secondaryId)
      if (!primary || !secondary) return prev
      const merged = {
        ...primary,
        dealValue: Math.max(Number(primary.dealValue || 0), Number(secondary.dealValue || 0)),
        collectedAmount: Number(primary.collectedAmount || 0) + Number(secondary.collectedAmount || 0),
        notes: `${primary.notes || ''}\nMerged from ${secondary.id}: ${secondary.notes || ''}`.trim(),
        products: [...(primary.products || []), ...(secondary.products || [])],
      }
      return {
        ...prev,
        leads: prev.leads.map((l) => (l.id === primaryId ? merged : l)).filter((l) => l.id !== secondaryId),
      }
    })
    logAction('CRM', `merged duplicate ${secondaryId} into ${primaryId}`)
    notify(`Merged ${secondaryId} into ${primaryId}`)
  }, [logAction, notify])

  // Generic collection helpers
  const addItem = useCallback((key, item, label = 'Record') => {
    setState((prev) => ({ ...prev, [key]: [item, ...(prev[key] || [])] }))
    logAction(key.toUpperCase(), `created ${label} ${item.id || item.name || ''}`)
    notify(`${label} created successfully`)
  }, [logAction, notify])

  const updateItem = useCallback((key, id, patch, label = 'Record') => {
    setState((prev) => ({
      ...prev,
      [key]: (prev[key] || []).map((row) => (row.id === id ? { ...row, ...patch } : row)),
    }))
    logAction(key.toUpperCase(), `updated ${label} ${id}`)
    notify(`${label} updated`)
  }, [logAction, notify])

  const deleteItem = useCallback((key, id, label = 'Record') => {
    setState((prev) => ({
      ...prev,
      [key]: (prev[key] || []).filter((row) => row.id !== id),
    }))
    logAction(key.toUpperCase(), `deleted ${label} ${id}`)
    notify(`${label} deleted`, 'info')
  }, [logAction, notify])

  const addMasterItem = useCallback((masterKey, item) => {
    setState((prev) => ({
      ...prev,
      masters: {
        ...prev.masters,
        [masterKey]: [item, ...(prev.masters[masterKey] || [])],
      },
    }))
    logAction('Masters', `added ${item.name} to ${masterKey}`)
    notify(`${item.name} added`)
  }, [logAction, notify])

  const deleteMasterItem = useCallback((masterKey, id) => {
    setState((prev) => ({
      ...prev,
      masters: {
        ...prev.masters,
        [masterKey]: (prev.masters[masterKey] || []).filter((i) => i.id !== id),
      },
    }))
    logAction('Masters', `removed record ${id} from ${masterKey}`)
    notify('Master entry removed', 'info')
  }, [logAction, notify])

  const togglePermission = useCallback((role, module, action) => {
    setState((prev) => ({
      ...prev,
      permissions: {
        ...prev.permissions,
        [role]: {
          ...prev.permissions[role],
          [module]: {
            ...prev.permissions[role][module],
            [action]: !prev.permissions[role][module][action],
          },
        },
      },
    }))
  }, [])

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }))
  }, [])

  const addAiEntry = useCallback((entry) => {
    setState((prev) => ({
      ...prev,
      aiHistory: [entry, ...prev.aiHistory],
    }))
  }, [])

  const updateCompany = useCallback((id, patch) => {
    setState((prev) => ({
      ...prev,
      companies: prev.companies.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    }))
    notify('Company profile updated')
  }, [notify])

  const activeCompany = state.companies.find((c) => c.id === state.activeCompanyId) || state.companies[0]

  return (
    <AppContext.Provider
      value={{
        ...state,
        activeCompany,
        toasts,
        sidebarCollapsed,
        setSidebarCollapsed,
        mobileMenuOpen,
        setMobileMenuOpen,
        searchOpen,
        setSearchOpen,
        isRefreshing,
        triggerRefresh,
        toggleDarkMode,
        setActiveCompany,
        notify,
        addLead,
        updateLead,
        deleteLead,
        mergeLeads,
        addItem,
        updateItem,
        deleteItem,
        addMasterItem,
        deleteMasterItem,
        togglePermission,
        markAllNotificationsRead,
        addAiEntry,
        updateCompany,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
