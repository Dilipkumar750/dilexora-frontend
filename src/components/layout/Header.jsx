import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  Bell,
  Building2,
  ChevronDown,
  Menu,
  Moon,
  RefreshCw,
  Search,
  Settings,
  Sun,
  User,
} from 'lucide-react'
import { getRouteMeta } from '../../config/navigation'
import { useApp } from '../../context/AppContext'
import { cn, getInitials } from '../../utils/cn'

export default function Header() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const {
    companies,
    activeCompany,
    setActiveCompany,
    darkMode,
    toggleDarkMode,
    setMobileMenuOpen,
    setSearchOpen,
    notifications,
    markAllNotificationsRead,
    isRefreshing,
    triggerRefresh,
  } = useApp()

  const meta = getRouteMeta(pathname)
  const [clock, setClock] = useState(new Date())
  const [notifOpen, setNotifOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const notifRef = useRef(null)
  const profileRef = useRef(null)

  useEffect(() => {
    const t = setInterval(() => setClock(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    const handleClick = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false)
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <header className="sticky top-0 z-20 h-16 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800 px-4 lg:px-6 flex items-center justify-between gap-4">
      {/* Left: Mobile toggle + Breadcrumb + Title */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="lg:hidden p-2 -ml-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="min-w-0">
          <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 truncate">
            {meta.breadcrumbs.map((crumb, idx) => (
              <span key={`${crumb}-${idx}`} className="flex items-center gap-1.5">
                {idx > 0 && <span aria-hidden="true">/</span>}
                <span className={cn(idx === meta.breadcrumbs.length - 1 && 'text-slate-700 dark:text-slate-200 font-medium')}>
                  {crumb}
                </span>
              </span>
            ))}
          </div>
          <div className="text-sm font-semibold text-slate-900 dark:text-white truncate">
            {meta.title}
          </div>
        </div>
      </div>

      {/* Right: Utilities + Clock + Profile */}
      <div className="flex items-center gap-2 shrink-0">
        <div className="hidden xl:flex flex-col items-end mr-2 text-right">
          <span className="text-[11px] font-mono font-medium text-slate-700 dark:text-slate-200 tabular-nums">
            {clock.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </span>
          <span className="text-[10px] text-slate-400 tabular-nums">
            {clock.toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' })}
          </span>
        </div>

        <button
          onClick={() => setSearchOpen(true)}
          className="hidden md:flex items-center gap-2 h-9 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-600 transition-colors"
        >
          <Search className="w-3.5 h-3.5" />
          <span className="whitespace-nowrap">Global search...</span>
        </button>

        <button
          onClick={triggerRefresh}
          className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors"
          title="Refresh data"
          aria-label="Refresh data"
        >
          <RefreshCw className={cn('w-4 h-4', isRefreshing && 'animate-spin')} />
        </button>

        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors"
          title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-label="Toggle theme"
        >
          {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotifOpen((o) => !o)}
            className="relative p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-orange-600" />
            )}
          </button>
          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl overflow-hidden z-40">
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800">
                <span className="text-xs font-semibold text-slate-900 dark:text-white">
                  Notifications ({unreadCount} unread)
                </span>
                <button
                  onClick={markAllNotificationsRead}
                  className="text-[11px] font-medium text-orange-600 dark:text-orange-400 hover:underline"
                >
                  Mark all read
                </button>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-72 overflow-y-auto">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className={cn(
                      'px-4 py-3 text-xs',
                      !n.read && 'bg-orange-50/40 dark:bg-orange-500/5',
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-800 dark:text-slate-100">{n.title}</span>
                      <span className="text-[10px] text-slate-400 whitespace-nowrap">{n.time}</span>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">{n.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="relative pl-2 border-l border-slate-200 dark:border-slate-800" ref={profileRef}>
          <button
            onClick={() => setProfileOpen((o) => !o)}
            className="flex items-center gap-2.5 py-1 px-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <div className="w-8 h-8 rounded-lg bg-slate-900 dark:bg-orange-500 text-white text-xs font-semibold flex items-center justify-center shrink-0">
              {getInitials('Dilip Kumar')}
            </div>
            <div className="hidden md:block text-left leading-tight">
              <div className="text-xs font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                Dilip Kumar
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 whitespace-nowrap">
                Company Owner
              </div>
            </div>
            <ChevronDown className="hidden md:block w-3.5 h-3.5 text-slate-400" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl overflow-hidden z-40">
              <div className="p-3 border-b border-slate-200 dark:border-slate-800">
                <div className="text-[11px] font-medium text-slate-400 mb-1.5">Active Company</div>
                <div className="space-y-1">
                  {companies.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => {
                        setActiveCompany(c.id)
                        setProfileOpen(false)
                      }}
                      className={cn(
                        'w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-xs text-left transition-colors',
                        c.id === activeCompany.id
                          ? 'bg-orange-50 dark:bg-orange-500/15 text-orange-700 dark:text-orange-400 font-semibold'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800',
                      )}
                    >
                      <Building2 className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="p-1.5">
                <button
                  onClick={() => {
                    navigate('/hrms/self-service')
                    setProfileOpen(false)
                  }}
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-md text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <User className="w-3.5 h-3.5" />
                  My Profile & Self Service
                </button>
                <button
                  onClick={() => {
                    navigate('/admin/settings')
                    setProfileOpen(false)
                  }}
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-md text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <Settings className="w-3.5 h-3.5" />
                  Administration Settings
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
