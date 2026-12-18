import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Info, Search, X } from 'lucide-react'
import Sidebar from './Sidebar'
import Header from './Header'
import { useApp } from '../../context/AppContext'
import { getAllRoutes } from '../../config/navigation'
import { cn, formatCurrency } from '../../utils/cn'

function GlobalSearchModal() {
  const { searchOpen, setSearchOpen, leads, employees, invoices } = useApp()
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const allRoutes = useMemo(() => getAllRoutes(), [])

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((prev) => !prev)
      }
      if (e.key === 'Escape') setSearchOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setSearchOpen])

  if (!searchOpen) return null

  const q = query.trim().toLowerCase()
  const matchedRoutes = allRoutes
    .filter((r) => !q || r.label.toLowerCase().includes(q) || r.section.toLowerCase().includes(q))
    .slice(0, 6)
  const matchedLeads = q
    ? leads.filter(
        (l) =>
          l.name.toLowerCase().includes(q) ||
          l.companyName.toLowerCase().includes(q) ||
          l.mobile.includes(q),
      ).slice(0, 4)
    : []
  const matchedEmployees = q
    ? employees.filter(
        (e) =>
          e.name.toLowerCase().includes(q) ||
          e.department.toLowerCase().includes(q),
      ).slice(0, 4)
    : []
  const matchedInvoices = q
    ? invoices.filter(
        (i) => i.id.toLowerCase().includes(q) || i.customer.toLowerCase().includes(q),
      ).slice(0, 3)
    : []

  const jump = (path) => {
    navigate(path)
    setSearchOpen(false)
    setQuery('')
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-slate-950/50 backdrop-blur-[1px]">
      <div className="w-full max-w-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl overflow-hidden">
        <div className="flex items-center gap-2.5 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to pages, leads, employees, invoices..."
            className="flex-1 bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
          />
          <button
            onClick={() => setSearchOpen(false)}
            className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="max-h-96 overflow-y-auto p-2 space-y-3 custom-scrollbar">
          <div>
            <div className="px-2.5 py-1 text-[11px] font-semibold text-slate-400">Navigation</div>
            {matchedRoutes.map((r) => (
              <button
                key={r.path}
                onClick={() => jump(r.path)}
                className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span>
                  <span className="text-slate-400">{r.section} / </span>
                  <span className="font-medium">{r.label}</span>
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
              </button>
            ))}
          </div>
          {matchedLeads.length > 0 && (
            <div>
              <div className="px-2.5 py-1 text-[11px] font-semibold text-slate-400">Leads</div>
              {matchedLeads.map((l) => (
                <button
                  key={l.id}
                  onClick={() => jump('/crm/leads/all')}
                  className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <span>
                    <span className="font-medium">{l.name}</span>
                    <span className="text-slate-400"> · {l.companyName}</span>
                  </span>
                  <span className="font-mono text-slate-500 tabular-nums">{formatCurrency(l.dealValue)}</span>
                </button>
              ))}
            </div>
          )}
          {matchedEmployees.length > 0 && (
            <div>
              <div className="px-2.5 py-1 text-[11px] font-semibold text-slate-400">Employees</div>
              {matchedEmployees.map((e) => (
                <button
                  key={e.id}
                  onClick={() => jump('/hrms/employees/all')}
                  className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <span className="font-medium">{e.name}</span>
                  <span className="text-slate-400">{e.designation}</span>
                </button>
              ))}
            </div>
          )}
          {matchedInvoices.length > 0 && (
            <div>
              <div className="px-2.5 py-1 text-[11px] font-semibold text-slate-400">Invoices</div>
              {matchedInvoices.map((inv) => (
                <button
                  key={inv.id}
                  onClick={() => jump('/finance/invoices')}
                  className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <span>
                    <span className="font-mono font-medium">{inv.id}</span>
                    <span className="text-slate-400"> · {inv.customer}</span>
                  </span>
                  <span className="font-mono text-slate-500 tabular-nums">{formatCurrency(inv.amount)}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function AppShell({ children }) {
  const { sidebarCollapsed, toasts } = useApp()

  return (
    <div className="min-h-screen bg-[#F4F6F9] dark:bg-[#0B1120] text-slate-900 dark:text-slate-100">
      <Sidebar />
      <div
        className={cn(
          'flex flex-col min-h-screen transition-all duration-200',
          sidebarCollapsed ? 'lg:pl-[68px]' : 'lg:pl-[260px]',
        )}
      >
        <Header />
        <main className="flex-1 p-4 lg:p-6 max-w-[1600px] w-full mx-auto">{children}</main>
      </div>

      <GlobalSearchModal />

      {/* Toast stack */}
      <div className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2 pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="pointer-events-auto flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-medium shadow-lg"
          >
            {t.type === 'info' ? (
              <Info className="w-4 h-4 text-sky-400 dark:text-sky-600 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-emerald-600 shrink-0" />
            )}
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
