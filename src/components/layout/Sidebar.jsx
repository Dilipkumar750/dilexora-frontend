import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, ChevronRight, PanelLeftClose, PanelLeftOpen, X } from 'lucide-react'
import { NAVIGATION_SECTIONS } from '../../config/navigation'
import { useApp } from '../../context/AppContext'
import { cn } from '../../utils/cn'
import logo from '../../assets/Logo.png'

function findActiveParent(pathname) {
  for (const section of NAVIGATION_SECTIONS) {
    for (const item of section.items) {
      if (item.children?.some((child) => pathname === child.path || pathname.startsWith(child.path))) {
        return item.id
      }
    }
  }
  return null
}

export default function Sidebar() {
  const { pathname } = useLocation()
  const { sidebarCollapsed, setSidebarCollapsed, mobileMenuOpen, setMobileMenuOpen } = useApp()
  const [expanded, setExpanded] = useState(() => {
    const initial = {}
    const activeParent = findActiveParent(pathname)
    if (activeParent) initial[activeParent] = true
    return initial
  })

  useEffect(() => {
    const activeParent = findActiveParent(pathname)
    if (activeParent) {
      setExpanded((prev) => ({ ...prev, [activeParent]: true }))
    }
  }, [pathname])

  const toggleGroup = (id) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const sidebarContent = (isMobile = false) => {
    const collapsed = !isMobile && sidebarCollapsed
    return (
      <div className="flex flex-col h-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 select-none">
        {/* Brand row */}
        <div className={cn('h-16 flex items-center justify-between border-b border-slate-200 dark:border-slate-800 shrink-0', collapsed ? 'px-2 justify-center' : 'px-4')}>
          {!collapsed ? (
            <NavLink to="/crm/dashboard" className="flex items-center gap-2 min-w-0">
              <div className="bg-white rounded-md px-1.5 py-0.5 border border-slate-100 dark:border-slate-700 shrink-0">
                <img src={logo} alt="Dilexora" className="h-7 w-auto object-contain" />
              </div>
            </NavLink>
          ) : (
            <NavLink
              to="/crm/dashboard"
              className="w-9 h-9 rounded-lg bg-orange-600 text-white font-bold text-sm flex items-center justify-center shrink-0"
              title="Dilexora"
            >
              DX
            </NavLink>
          )}
          {isMobile ? (
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Close sidebar"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            !collapsed && (
              <button
                onClick={() => setSidebarCollapsed(true)}
                className="p-1.5 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                title="Collapse sidebar"
                aria-label="Collapse sidebar"
              >
                <PanelLeftClose className="w-4 h-4" />
              </button>
            )
          )}
        </div>

        {collapsed && !isMobile && (
          <div className="flex justify-center py-2 border-b border-slate-100 dark:border-slate-800">
            <button
              onClick={() => setSidebarCollapsed(false)}
              className="p-1.5 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              title="Expand sidebar"
              aria-label="Expand sidebar"
            >
              <PanelLeftOpen className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Nav Scroll Area */}
        <nav className="flex-1 overflow-y-auto custom-scrollbar py-3 px-2.5 space-y-5">
          {NAVIGATION_SECTIONS.map((section) => (
            <div key={section.id}>
              {!collapsed && (
                <div className="px-2.5 mb-1.5 text-[11px] font-semibold text-slate-400 dark:text-slate-500 tracking-wide">
                  {section.label}
                </div>
              )}
              <div className="space-y-0.5">
                {section.items.map((item) => {
                  const Icon = item.icon
                  const hasChildren = Array.isArray(item.children) && item.children.length > 0
                  const isGroupOpen = !!expanded[item.id]
                  const childActive = hasChildren && item.children.some((c) => pathname === c.path)

                  if (hasChildren) {
                    return (
                      <div key={item.id}>
                        <button
                          onClick={() => {
                            if (collapsed) {
                              setSidebarCollapsed(false)
                              setExpanded((prev) => ({ ...prev, [item.id]: true }))
                            } else {
                              toggleGroup(item.id)
                            }
                          }}
                          title={collapsed ? item.label : undefined}
                          className={cn(
                            'w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium transition-colors',
                            childActive
                              ? 'text-orange-700 dark:text-orange-400 bg-orange-50/70 dark:bg-orange-500/10'
                              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white',
                            collapsed && 'justify-center px-2',
                          )}
                        >
                          <Icon className="w-4 h-4 shrink-0" />
                          {!collapsed && (
                            <>
                              <span className="truncate flex-1 text-left">{item.label}</span>
                              {isGroupOpen ? (
                                <ChevronDown className="w-3.5 h-3.5 shrink-0 opacity-60" />
                              ) : (
                                <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
                              )}
                            </>
                          )}
                        </button>
                        {!collapsed && isGroupOpen && (
                          <div className="mt-0.5 ml-4 pl-3 border-l border-slate-200 dark:border-slate-800 space-y-0.5">
                            {item.children.map((child) => (
                              <NavLink
                                key={child.path}
                                to={child.path}
                                onClick={() => isMobile && setMobileMenuOpen(false)}
                                className={({ isActive }) =>
                                  cn(
                                    'block px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors truncate',
                                    isActive
                                      ? 'text-orange-700 dark:text-orange-400 bg-orange-50 dark:bg-orange-500/15'
                                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50',
                                  )
                                }
                              >
                                {child.label}
                              </NavLink>
                            ))}
                          </div>
                        )}
                      </div>
                    )
                  }

                  return (
                    <NavLink
                      key={item.id}
                      to={item.path}
                      title={collapsed ? item.label : undefined}
                      onClick={() => isMobile && setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium transition-colors',
                          isActive
                            ? 'bg-orange-600 text-white dark:bg-orange-500'
                            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white',
                          collapsed && 'justify-center px-2',
                        )
                      }
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      {!collapsed && <span className="truncate">{item.label}</span>}
                    </NavLink>
                  )
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom Workspace Info */}
        {!collapsed && (
          <div className="p-3 border-t border-slate-200 dark:border-slate-800 shrink-0 text-[11px] text-slate-500 dark:text-slate-400">
            <div className="font-semibold text-slate-700 dark:text-slate-200 truncate">Dilexora Enterprise</div>
            <div className="truncate">Multi-Company Suite</div>
          </div>
        )}
      </div>
    )
  }

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          'hidden lg:block fixed inset-y-0 left-0 z-30 transition-all duration-200',
          sidebarCollapsed ? 'w-[68px]' : 'w-[260px]',
        )}
      >
        {sidebarContent(false)}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-[1px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-[272px] max-w-[85vw] h-full z-10 shadow-2xl">
            {sidebarContent(true)}
          </aside>
        </div>
      )}
    </>
  )
}
