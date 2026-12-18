import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(value, currency = 'INR') {
  const num = Number(value || 0)
  return new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(num)
}

export function formatCompactCurrency(value, currency = 'INR') {
  const num = Number(value || 0)
  if (currency === 'INR') {
    if (num >= 10000000) return `₹${(num / 10000000).toFixed(2)}Cr`
    if (num >= 100000) return `₹${(num / 100000).toFixed(2)}L`
    if (num >= 1000) return `₹${(num / 1000).toFixed(1)}K`
    return `₹${num}`
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(num)
}

export function formatNumber(value) {
  return new Intl.NumberFormat('en-IN').format(Number(value || 0))
}

export function formatDate(dateStr) {
  if (!dateStr) return '—'
  const date = new Date(dateStr)
  if (Number.isNaN(date.getTime())) return dateStr
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export function getInitials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('')
}

export function exportToCsv(filename, rows, columns) {
  if (!rows || rows.length === 0) return
  const headers = columns.map((c) => `"${c.label.replace(/"/g, '""')}"`).join(',')
  const body = rows
    .map((row) =>
      columns
        .map((c) => {
          const raw = typeof c.accessor === 'function' ? c.accessor(row) : row[c.accessor]
          const str = raw == null ? '' : String(raw)
          return `"${str.replace(/"/g, '""')}"`
        })
        .join(','),
    )
    .join('\n')
  const blob = new Blob([`${headers}\n${body}`], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${filename}.csv`
  link.click()
  URL.revokeObjectURL(url)
}

export function isDateInPeriod(dateStr, period, customStart, customEnd) {
  if (!period || period === 'This Year') {
    const d = new Date(dateStr)
    const now = new Date()
    if (period === 'This Year') return d.getFullYear() === now.getFullYear()
    return true
  }
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return false
  const now = new Date()
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const endOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999)

  if (period === 'All Time') return true

  if (period === 'Today') {
    return d >= startOfToday && d <= endOfToday
  }
  if (period === 'Yesterday') {
    const yStart = new Date(startOfToday)
    yStart.setDate(yStart.getDate() - 1)
    const yEnd = new Date(endOfToday)
    yEnd.setDate(yEnd.getDate() - 1)
    return d >= yStart && d <= yEnd
  }
  if (period === 'This Week') {
    const wStart = new Date(startOfToday)
    const day = wStart.getDay()
    const diff = wStart.getDate() - day + (day === 0 ? -6 : 1)
    wStart.setDate(diff)
    return d >= wStart && d <= endOfToday
  }
  if (period === 'This Month') {
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
  }
  if (period === 'Last Month') {
    const prevMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1)
    return d.getMonth() === prevMonth.getMonth() && d.getFullYear() === prevMonth.getFullYear()
  }
  if (period === 'This Quarter') {
    const q = Math.floor(now.getMonth() / 3)
    const dq = Math.floor(d.getMonth() / 3)
    return d.getFullYear() === now.getFullYear() && q === dq
  }
  if (period === 'Custom Date Range') {
    const s = customStart ? new Date(customStart) : null
    const e = customEnd ? new Date(`${customEnd}T23:59:59`) : null
    if (s && d < s) return false
    if (e && d > e) return false
    return true
  }
  return true
}
