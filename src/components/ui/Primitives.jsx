import { useMemo, useState } from 'react'
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Search,
  X,
} from 'lucide-react'
import { cn, exportToCsv } from '../../utils/cn'

export function Button({
  variant = 'default',
  size = 'md',
  className,
  children,
  ...props
}) {
  const variants = {
    default:
      'bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white',
    primary:
      'bg-orange-600 text-white hover:bg-orange-700 dark:bg-orange-500 dark:hover:bg-orange-600',
    blue: 'bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600',
    outline:
      'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800',
    ghost:
      'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white',
    danger:
      'bg-red-600 text-white hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600',
    success:
      'bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600',
  }
  const sizes = {
    xs: 'px-2.5 py-1 text-xs rounded-md gap-1',
    sm: 'px-3 py-1.5 text-xs rounded-md gap-1.5',
    md: 'px-4 py-2 text-sm rounded-lg gap-2',
    lg: 'px-5 py-2.5 text-sm rounded-lg gap-2',
  }
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/40 disabled:opacity-50 disabled:pointer-events-none',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

export function Card({ className, children, ...props }) {
  return (
    <div
      className={cn(
        'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-card',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function Input({ label, error, className, ...props }) {
  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
          {label}
        </label>
      )}
      <input
        className={cn(
          'w-full h-9 px-3 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500',
          error && 'border-red-500',
          className,
        )}
        {...props}
      />
      {error && <p className="text-xs text-red-600 dark:text-red-400">{error}</p>}
    </div>
  )
}

export function Select({ label, options = [], className, ...props }) {
  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
          {label}
        </label>
      )}
      <select
        className={cn(
          'w-full h-9 px-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500',
          className,
        )}
        {...props}
      >
        {options.map((opt) => {
          const val = typeof opt === 'object' ? opt.value : opt
          const text = typeof opt === 'object' ? opt.label : opt
          return (
            <option key={val} value={val}>
              {text}
            </option>
          )
        })}
      </select>
    </div>
  )
}

export function Textarea({ label, className, ...props }) {
  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
          {label}
        </label>
      )}
      <textarea
        className={cn(
          'w-full p-3 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500',
          className,
        )}
        {...props}
      />
    </div>
  )
}

export function Modal({ open, onClose, title, subtitle, maxWidth = 'max-w-2xl', children }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-[1px]">
      <div
        className={cn(
          'w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl overflow-hidden flex flex-col max-h-[90vh]',
          maxWidth,
        )}
      >
        <div className="flex items-start justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">{title}</h3>
            {subtitle && (
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Close dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5 overflow-y-auto custom-scrollbar">{children}</div>
      </div>
    </div>
  )
}

export function Drawer({ open, onClose, title, subtitle, children }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/40 backdrop-blur-[1px]">
      <div className="w-full max-w-xl bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 h-full flex flex-col shadow-2xl">
        <div className="flex items-start justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">{title}</h3>
            {subtitle && (
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Close drawer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5 overflow-y-auto custom-scrollbar flex-1">{children}</div>
      </div>
    </div>
  )
}

export function ConfirmDialog({ open, onClose, onConfirm, title, message, confirmLabel = 'Delete' }) {
  return (
    <Modal open={open} onClose={onClose} title={title} maxWidth="max-w-md">
      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{message}</p>
      <div className="mt-5 flex items-center justify-end gap-2">
        <Button variant="outline" size="sm" onClick={onClose}>
          Cancel
        </Button>
        <Button
          variant="danger"
          size="sm"
          onClick={() => {
            onConfirm()
            onClose()
          }}
        >
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  )
}

export function StatusText({ value }) {
  const map = {
    High: 'text-red-600 dark:text-red-400',
    Overdue: 'text-red-600 dark:text-red-400',
    Lost: 'text-red-600 dark:text-red-400',
    Rejected: 'text-red-600 dark:text-red-400',
    Closed: 'text-slate-500 dark:text-slate-400',
    'At Risk': 'text-amber-600 dark:text-amber-400',
    Medium: 'text-amber-600 dark:text-amber-400',
    Pending: 'text-amber-600 dark:text-amber-400',
    Partial: 'text-amber-600 dark:text-amber-400',
    Late: 'text-amber-600 dark:text-amber-400',
    'On Leave': 'text-amber-600 dark:text-amber-400',
    Negotiation: 'text-blue-600 dark:text-blue-400',
    'Proposal Sent': 'text-indigo-600 dark:text-indigo-400',
    Qualified: 'text-sky-600 dark:text-sky-400',
    Interested: 'text-teal-600 dark:text-teal-400',
    Contacted: 'text-slate-600 dark:text-slate-300',
    Sent: 'text-blue-600 dark:text-blue-400',
    'In Progress': 'text-blue-600 dark:text-blue-400',
    Review: 'text-indigo-600 dark:text-indigo-400',
    New: 'text-slate-700 dark:text-slate-300',
    Low: 'text-slate-500 dark:text-slate-400',
    Converted: 'text-emerald-600 dark:text-emerald-400',
    Approved: 'text-emerald-600 dark:text-emerald-400',
    Paid: 'text-emerald-600 dark:text-emerald-400',
    Present: 'text-emerald-600 dark:text-emerald-400',
    Active: 'text-emerald-600 dark:text-emerald-400',
    Completed: 'text-emerald-600 dark:text-emerald-400',
    'On Track': 'text-emerald-600 dark:text-emerald-400',
    Open: 'text-blue-600 dark:text-blue-400',
  }
  return (
    <span className={cn('text-xs font-semibold whitespace-nowrap', map[value] || 'text-slate-600 dark:text-slate-300')}>
      {value}
    </span>
  )
}

export function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">{title}</h1>
        {subtitle && (
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>
        )}
      </div>
      {actions && <div className="flex items-center gap-2 flex-wrap">{actions}</div>}
    </div>
  )
}

export function EmptyState({ title, description, action }) {
  return (
    <div className="py-12 px-4 text-center">
      <h4 className="text-sm font-semibold text-slate-900 dark:text-white">{title}</h4>
      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
        {description}
      </p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

export function DataTable({
  data = [],
  columns = [],
  searchPlaceholder = 'Search records...',
  pageSize = 8,
  exportName,
  toolbarRight,
  emptyTitle = 'No matching records',
  emptyDescription = 'Try adjusting your search or filter criteria.',
}) {
  const [query, setQuery] = useState('')
  const [sortKey, setSortKey] = useState(null)
  const [sortDir, setSortDir] = useState('asc')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    let rows = data
    if (q) {
      rows = rows.filter((row) =>
        columns.some((col) => {
          const val = typeof col.accessor === 'function' ? col.accessor(row) : row[col.accessor]
          return val != null && String(val).toLowerCase().includes(q)
        }),
      )
    }
    if (sortKey) {
      const col = columns.find((c) => c.id === sortKey)
      if (col) {
        rows = [...rows].sort((a, b) => {
          const av = typeof col.accessor === 'function' ? col.accessor(a) : a[col.accessor]
          const bv = typeof col.accessor === 'function' ? col.accessor(b) : b[col.accessor]
          if (typeof av === 'number' && typeof bv === 'number') {
            return sortDir === 'asc' ? av - bv : bv - av
          }
          return sortDir === 'asc'
            ? String(av ?? '').localeCompare(String(bv ?? ''))
            : String(bv ?? '').localeCompare(String(av ?? ''))
        })
      }
    }
    return rows
  }, [data, columns, query, sortKey, sortDir])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const paginated = filtered.slice((safePage - 1) * pageSize, safePage * pageSize)

  const handleSort = (colId) => {
    if (sortKey === colId) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(colId)
      setSortDir('asc')
    }
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3.5">
        <div className="relative w-full sm:max-w-xs">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setPage(1)
            }}
            placeholder={searchPlaceholder}
            className="w-full h-9 pl-8 pr-3 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500/30"
          />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {toolbarRight}
          {exportName && (
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                exportToCsv(
                  exportName,
                  filtered,
                  columns.filter((c) => !c.noExport && c.accessor),
                )
              }
            >
              <Download className="w-3.5 h-3.5" />
              Export
            </Button>
          )}
        </div>
      </div>

      <div className="overflow-x-auto border-y border-slate-200 dark:border-slate-800">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
              {columns.map((col) => (
                <th
                  key={col.id}
                  className={cn(
                    'py-2.5 px-3 text-[11px] font-semibold text-slate-500 dark:text-slate-400 whitespace-nowrap',
                    col.align === 'right' && 'text-right',
                  )}
                >
                  {col.sortable !== false && col.accessor ? (
                    <button
                      onClick={() => handleSort(col.id)}
                      className={cn(
                        'inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-white transition-colors',
                        col.align === 'right' && 'flex-row-reverse',
                      )}
                    >
                      <span>{col.label}</span>
                      {sortKey === col.id ? (
                        sortDir === 'asc' ? (
                          <ArrowUp className="w-3 h-3" />
                        ) : (
                          <ArrowDown className="w-3 h-3" />
                        )
                      ) : (
                        <ArrowUpDown className="w-3 h-3 opacity-40" />
                      )}
                    </button>
                  ) : (
                    col.label
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={columns.length}>
                  <EmptyState title={emptyTitle} description={emptyDescription} />
                </td>
              </tr>
            ) : (
              paginated.map((row, idx) => (
                <tr
                  key={row.id || idx}
                  className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                >
                  {columns.map((col) => (
                    <td
                      key={col.id}
                      className={cn(
                        'py-2.5 px-3 text-xs text-slate-700 dark:text-slate-200 whitespace-nowrap',
                        col.align === 'right' && 'text-right tabular-nums',
                      )}
                    >
                      {col.render ? col.render(row) : row[col.accessor]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between pt-3 text-xs text-slate-500 dark:text-slate-400">
        <span className="tabular-nums">
          Showing {filtered.length === 0 ? 0 : (safePage - 1) * pageSize + 1}–
          {Math.min(safePage * pageSize, filtered.length)} of {filtered.length}
        </span>
        <div className="flex items-center gap-1">
          <button
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="p-1.5 rounded-md border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40"
            aria-label="Previous page"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <span className="px-2 tabular-nums font-medium text-slate-700 dark:text-slate-200">
            {safePage} / {totalPages}
          </span>
          <button
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="p-1.5 rounded-md border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40"
            aria-label="Next page"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
