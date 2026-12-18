import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BadgeIndianRupee,
  BarChart2,
  CheckCircle2,
  Clock,
  Edit3,
  Eye,
  FileText,
  Filter,
  Package,
  PhoneCall,
  Plus,
  RefreshCw,
  RotateCcw,
  ShoppingBag,
  Trash2,
  TrendingUp,
  UserCheck,
  Users,
  Wallet,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useApp } from '../../context/AppContext'
import { LEAD_SOURCES, LEAD_STAGES } from '../../data/mockData'
import {
  cn,
  formatCompactCurrency,
  formatCurrency,
  formatDate,
  isDateInPeriod,
} from '../../utils/cn'
import {
  Button,
  Card,
  ConfirmDialog,
  DataTable,
  Modal,
  Select,
  StatusText,
} from '../../components/ui/Primitives'
import { LeadDetailDrawer, LeadModal } from '../../components/crm/LeadModal'

const PERIOD_OPTIONS = [
  'All Time',
  'Today',
  'Yesterday',
  'This Week',
  'This Month',
  'Last Month',
  'This Quarter',
  'This Year',
  'Custom Date Range',
]

const CHART_COLORS = ['#EA580C', '#2563EB', '#059669', '#D97706', '#7C3AED', '#0891B2', '#DC2626']

export default function CrmDashboard() {
  const navigate = useNavigate()
  const {
    leads,
    branches,
    users,
    tasks,
    calls,
    quotations,
    invoices,
    activities,
    priceRequests,
    dayClosings,
    deleteLead,
    updateItem,
    isRefreshing,
    triggerRefresh,
  } = useApp()

  const [draftFilters, setDraftFilters] = useState({
    period: 'All Time',
    branch: 'All Branches',
    user: 'All Users',
    stage: 'All Stages',
    source: 'All Sources',
    startDate: '',
    endDate: '',
  })
  const [appliedFilters, setAppliedFilters] = useState(draftFilters)
  const [leadModalOpen, setLeadModalOpen] = useState(false)
  const [editingLead, setEditingLead] = useState(null)
  const [viewingLead, setViewingLead] = useState(null)
  const [deletingLead, setDeletingLead] = useState(null)
  const [forecastOpen, setForecastOpen] = useState(false)

  const handleApply = () => setAppliedFilters(draftFilters)
  const handleReset = () => {
    const clean = {
      period: 'All Time',
      branch: 'All Branches',
      user: 'All Users',
      stage: 'All Stages',
      source: 'All Sources',
      startDate: '',
      endDate: '',
    }
    setDraftFilters(clean)
    setAppliedFilters(clean)
  }

  const filteredLeads = useMemo(() => {
    return leads.filter((l) => {
      if (
        !isDateInPeriod(
          l.createdDate,
          appliedFilters.period,
          appliedFilters.startDate,
          appliedFilters.endDate,
        )
      ) {
        return false
      }
      if (appliedFilters.branch !== 'All Branches' && l.branch !== appliedFilters.branch) {
        return false
      }
      if (appliedFilters.user !== 'All Users' && l.assignedTo !== appliedFilters.user) {
        return false
      }
      if (appliedFilters.stage !== 'All Stages' && l.stage !== appliedFilters.stage) {
        return false
      }
      if (appliedFilters.source !== 'All Sources' && l.source !== appliedFilters.source) {
        return false
      }
      return true
    })
  }, [leads, appliedFilters])

  const metrics = useMemo(() => {
    const overallLeads = filteredLeads.length
    const leadProducts = filteredLeads.reduce((sum, l) => sum + (l.products?.length || 0), 0)
    const convertedLeads = filteredLeads.filter((l) => l.stage === 'Converted')
    const convertedCustomers = convertedLeads.length
    const convertedProducts = convertedLeads.reduce(
      (sum, l) =>
        sum +
        (l.products?.filter((p) => p.status === 'Converted').length || l.products?.length || 0),
      0,
    )
    const totalDealValue = filteredLeads.reduce((sum, l) => sum + Number(l.dealValue || 0), 0)
    const convertedDealValue = convertedLeads.reduce((sum, l) => sum + Number(l.dealValue || 0), 0)
    const collectionAmount = filteredLeads.reduce((sum, l) => sum + Number(l.collectedAmount || 0), 0)
    const conversionPct = overallLeads > 0 ? (convertedCustomers / overallLeads) * 100 : 0
    const activeDeals = filteredLeads.filter(
      (l) => !['Converted', 'Lost'].includes(l.stage),
    ).length
    const pendingCollection = Math.max(0, convertedDealValue - collectionAmount)
    const todayStr = new Date().toISOString().split('T')[0]
    const pendingFollowUps = tasks.filter((t) => t.status !== 'Completed').length
    const todayCalls = calls.filter((c) => c.date === todayStr).length
    const pendingQuotes = quotations.filter((q) => q.status === 'Pending' || q.status === 'Sent').length
    const totalQuotesVal = quotations.reduce((s, q) => s + Number(q.total || 0), 0)
    const overduePayments = invoices
      .filter((i) => i.status === 'Overdue')
      .reduce((s, i) => s + (i.amount - i.paid), 0)
    const outstandingTotal = invoices.reduce((s, i) => s + Math.max(0, i.amount - i.paid), 0)

    return {
      overallLeads,
      leadProducts,
      convertedCustomers,
      convertedProducts,
      totalDealValue,
      convertedDealValue,
      collectionAmount,
      conversionPct,
      activeDeals,
      pendingCollection,
      pendingFollowUps,
      todayCalls,
      pendingQuotes,
      totalQuotesVal,
      overduePayments,
      outstandingTotal,
    }
  }, [filteredLeads, tasks, calls, quotations, invoices])

  // Dynamic Chart Series
  const monthlySeries = useMemo(() => {
    const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    const baseCounts = [18, 22, 26, 24, 31, Math.max(filteredLeads.length, 16)]
    return months.map((m, idx) => {
      const total = idx === 5 ? filteredLeads.length : Math.round(baseCounts[idx] * (filteredLeads.length / Math.max(leads.length, 1) || 0.3))
      const converted = idx === 5 ? metrics.convertedCustomers : Math.max(1, Math.round(total * 0.36))
      const revenue = idx === 5 ? Math.round(metrics.collectionAmount / 1000) : Math.round((converted * 340))
      return { month: m, leads: total, converted, revenueK: revenue }
    })
  }, [filteredLeads.length, leads.length, metrics.convertedCustomers, metrics.collectionAmount])

  const sourceDistribution = useMemo(() => {
    const counts = {}
    filteredLeads.forEach((l) => {
      counts[l.source] = (counts[l.source] || 0) + 1
    })
    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
  }, [filteredLeads])

  const branchPerformance = useMemo(() => {
    const map = {}
    branches.forEach((b) => {
      map[b.name] = { branch: b.name.replace(' HQ', '').replace(' Hub', ''), dealValueL: 0, collectedL: 0, leads: 0 }
    })
    filteredLeads.forEach((l) => {
      if (!map[l.branch]) {
        map[l.branch] = { branch: l.branch, dealValueL: 0, collectedL: 0, leads: 0 }
      }
      map[l.branch].leads += 1
      map[l.branch].dealValueL += Number(l.dealValue || 0) / 100000
      map[l.branch].collectedL += Number(l.collectedAmount || 0) / 100000
    })
    return Object.values(map)
      .filter((r) => r.leads > 0)
      .map((r) => ({
        ...r,
        dealValueL: Number(r.dealValueL.toFixed(2)),
        collectedL: Number(r.collectedL.toFixed(2)),
      }))
  }, [filteredLeads, branches])

  const userPerformance = useMemo(() => {
    const map = {}
    filteredLeads.forEach((l) => {
      const firstName = l.assignedTo.split(' ')[0]
      if (!map[firstName]) map[firstName] = { user: firstName, valueL: 0, converted: 0, deals: 0 }
      map[firstName].deals += 1
      map[firstName].valueL += Number(l.dealValue || 0) / 100000
      if (l.stage === 'Converted') map[firstName].converted += 1
    })
    return Object.values(map)
      .map((u) => ({ ...u, valueL: Number(u.valueL.toFixed(2)) }))
      .sort((a, b) => b.valueL - a.valueL)
  }, [filteredLeads])

  const productConversion = useMemo(() => {
    const map = {}
    filteredLeads.forEach((l) => {
      ;(l.products || []).forEach((p) => {
        const key = p.name.replace('Dilexora ', '')
        if (!map[key]) map[key] = { product: key, total: 0, converted: 0 }
        map[key].total += p.qty || 1
        if (l.stage === 'Converted' || p.status === 'Converted') {
          map[key].converted += p.qty || 1
        }
      })
    })
    return Object.values(map).slice(0, 6)
  }, [filteredLeads])

  const funnelStages = useMemo(() => {
    return LEAD_STAGES.filter((s) => s !== 'Lost').map((stage) => ({
      stage,
      count: filteredLeads.filter((l) => l.stage === stage).length,
      value: filteredLeads
        .filter((l) => l.stage === stage)
        .reduce((sum, l) => sum + Number(l.dealValue || 0), 0),
    }))
  }, [filteredLeads])

  const pendingApprovals = useMemo(() => {
    const items = []
    priceRequests
      .filter((p) => p.status === 'Pending')
      .forEach((p) =>
        items.push({
          id: p.id,
          key: 'priceRequests',
          type: 'Price Request',
          title: `${p.customer} · ${p.discountPct}% off`,
          detail: p.product,
          status: p.status,
        }),
      )
    dayClosings
      .filter((d) => d.status === 'Pending')
      .forEach((d) =>
        items.push({
          id: d.id,
          key: 'dayClosings',
          type: 'Day Closing',
          title: `${d.employee} · ${formatDate(d.date)}`,
          detail: `${d.callsCompleted} calls · ${d.newLeads} new leads`,
          status: d.status,
        }),
      )
    return items
  }, [priceRequests, dayClosings])

  const activeFilterCount = [
    appliedFilters.period !== 'All Time',
    appliedFilters.branch !== 'All Branches',
    appliedFilters.user !== 'All Users',
    appliedFilters.stage !== 'All Stages',
    appliedFilters.source !== 'All Sources',
  ].filter(Boolean).length

  const forecastData = useMemo(() => {
    const weights = {
      New: 0.1,
      Contacted: 0.2,
      Qualified: 0.35,
      Interested: 0.45,
      'Proposal Sent': 0.6,
      Negotiation: 0.8,
      Converted: 1,
      Lost: 0,
    }
    const weighted = filteredLeads
      .filter((l) => l.stage !== 'Lost' && l.stage !== 'Converted')
      .reduce((sum, l) => sum + Number(l.dealValue || 0) * (weights[l.stage] || 0.2), 0)
    return {
      weightedPipeline: weighted,
      committedClosed: metrics.convertedDealValue,
      projectedQuarter: metrics.convertedDealValue + weighted,
    }
  }, [filteredLeads, metrics.convertedDealValue])

  const row1Cards = [
    {
      title: 'Overall Leads Count',
      value: metrics.overallLeads,
      sub: `${metrics.activeDeals} active in pipeline`,
      delta: '+14.2%',
      icon: Users,
      tint: 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400',
      ring: 'hover:border-blue-300 dark:hover:border-blue-700',
    },
    {
      title: 'Lead Products',
      value: metrics.leadProducts,
      sub: 'Across all active inquiries',
      delta: '+9.8%',
      icon: Package,
      tint: 'bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400',
      ring: 'hover:border-violet-300 dark:hover:border-violet-700',
    },
    {
      title: 'Converted Customers',
      value: metrics.convertedCustomers,
      sub: 'Closed won accounts',
      delta: '+18.5%',
      icon: UserCheck,
      tint: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
      ring: 'hover:border-emerald-300 dark:hover:border-emerald-700',
    },
    {
      title: 'Converted Products',
      value: metrics.convertedProducts,
      sub: 'Products & services sold',
      delta: '+12.1%',
      icon: ShoppingBag,
      tint: 'bg-orange-50 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400',
      ring: 'hover:border-orange-300 dark:hover:border-orange-700',
    },
  ]

  const row2Cards = [
    {
      title: 'Total Deal Values',
      value: formatCompactCurrency(metrics.totalDealValue),
      sub: formatCurrency(metrics.totalDealValue),
      delta: '+21.4%',
      icon: BadgeIndianRupee,
      tint: 'bg-sky-50 dark:bg-sky-500/10 text-sky-600 dark:text-sky-400',
    },
    {
      title: 'Conversion Percentage',
      value: `${metrics.conversionPct.toFixed(1)}%`,
      sub: `${metrics.convertedCustomers} of ${metrics.overallLeads} leads`,
      delta: '+3.2%',
      icon: TrendingUp,
      tint: 'bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400',
    },
    {
      title: 'Collection Amount',
      value: formatCompactCurrency(metrics.collectionAmount),
      sub: formatCurrency(metrics.collectionAmount),
      delta: '+16.0%',
      icon: Wallet,
      tint: 'bg-teal-50 dark:bg-teal-500/10 text-teal-600 dark:text-teal-400',
    },
    {
      title: 'Active Deals',
      value: metrics.activeDeals,
      sub: `${formatCompactCurrency(forecastData.weightedPipeline)} weighted`,
      delta: 'In flow',
      icon: Activity,
      tint: 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
    },
  ]

  const operationalCards = [
    { title: 'Pending Follow-ups', value: metrics.pendingFollowUps, icon: Clock, color: 'text-amber-600 dark:text-amber-400', path: '/crm/tasks/all' },
    { title: "Today's Calls", value: metrics.todayCalls, icon: PhoneCall, color: 'text-blue-600 dark:text-blue-400', path: '/crm/tasks/calls' },
    { title: 'Pending Quotations', value: metrics.pendingQuotes, icon: FileText, color: 'text-violet-600 dark:text-violet-400', path: '/crm/quotations' },
    { title: 'Overdue Payments', value: formatCompactCurrency(metrics.overduePayments), icon: BadgeIndianRupee, color: 'text-red-600 dark:text-red-400', path: '/finance/invoices' },
  ]

  const leadColumns = [
    {
      id: 'name',
      label: 'Lead Name',
      accessor: 'name',
      render: (row) => (
        <div>
          <button
            onClick={() => setViewingLead(row)}
            className="font-semibold text-slate-900 dark:text-white hover:text-orange-600 dark:hover:text-orange-400 transition-colors text-left"
          >
            {row.name}
          </button>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">
            {row.companyName || row.id} · <StatusText value={row.stage} />
          </div>
        </div>
      ),
    },
    {
      id: 'mobile',
      label: 'Mobile Number',
      accessor: 'mobile',
      render: (row) => <span className="font-mono text-xs tabular-nums">{row.mobile}</span>,
    },
    { id: 'source', label: 'Lead Source', accessor: 'source' },
    {
      id: 'priority',
      label: 'Priority',
      accessor: 'priority',
      render: (row) => <StatusText value={row.priority} />,
    },
    {
      id: 'dealValue',
      label: 'Deal Value',
      accessor: 'dealValue',
      align: 'right',
      render: (row) => (
        <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-white">
          {formatCurrency(row.dealValue)}
        </span>
      ),
    },
    { id: 'assignedTo', label: 'Assigned To', accessor: 'assignedTo' },
    { id: 'branch', label: 'Branch', accessor: 'branch' },
    {
      id: 'createdDate',
      label: 'Date',
      accessor: 'createdDate',
      render: (row) => <span className="tabular-nums text-slate-500 dark:text-slate-400">{formatDate(row.createdDate)}</span>,
    },
    {
      id: 'actions',
      label: 'Actions',
      sortable: false,
      noExport: true,
      align: 'right',
      render: (row) => (
        <div className="inline-flex items-center gap-1">
          <button
            onClick={() => setViewingLead(row)}
            className="p-1.5 rounded-md text-slate-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-500/10"
            title="View Lead"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => {
              setEditingLead(row)
              setLeadModalOpen(true)
            }}
            className="p-1.5 rounded-md text-slate-500 hover:text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-500/10"
            title="Edit Lead"
          >
            <Edit3 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setDeletingLead(row)}
            className="p-1.5 rounded-md text-slate-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10"
            title="Delete Lead"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-5">
      {/* Page Title & Primary Action */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            CRM Dashboard
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Live pipeline overview, branch performance, collections, and recent leads across your organization.
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Button variant="outline" size="sm" onClick={() => setForecastOpen(true)}>
            <BarChart2 className="w-3.5 h-3.5" />
            Forecasting
          </Button>
          <Button variant="outline" size="sm" onClick={triggerRefresh}>
            <RefreshCw className={cn('w-3.5 h-3.5', isRefreshing && 'animate-spin')} />
            Refresh
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => {
              setEditingLead(null)
              setLeadModalOpen(true)
            }}
          >
            <Plus className="w-3.5 h-3.5" />
            Add Lead
          </Button>
        </div>
      </div>

      {/* Horizontal Filter Bar */}
      <Card className="p-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 items-end">
          <Select
            label="Period"
            value={draftFilters.period}
            options={PERIOD_OPTIONS}
            onChange={(e) => setDraftFilters({ ...draftFilters, period: e.target.value })}
          />
          <Select
            label="Branch"
            value={draftFilters.branch}
            options={['All Branches', ...branches.map((b) => b.name)]}
            onChange={(e) => setDraftFilters({ ...draftFilters, branch: e.target.value })}
          />
          <Select
            label="User"
            value={draftFilters.user}
            options={['All Users', ...users.map((u) => u.name)]}
            onChange={(e) => setDraftFilters({ ...draftFilters, user: e.target.value })}
          />
          <Select
            label="Lead Stage"
            value={draftFilters.stage}
            options={['All Stages', ...LEAD_STAGES]}
            onChange={(e) => setDraftFilters({ ...draftFilters, stage: e.target.value })}
          />
          <Select
            label="Lead Source"
            value={draftFilters.source}
            options={['All Sources', ...LEAD_SOURCES]}
            onChange={(e) => setDraftFilters({ ...draftFilters, source: e.target.value })}
          />
          <div className="flex items-center gap-2">
            <Button variant="primary" size="sm" className="flex-1 h-9" onClick={handleApply}>
              <Filter className="w-3.5 h-3.5" />
              Apply
            </Button>
            <Button variant="outline" size="sm" className="h-9" onClick={handleReset} title="Reset filters">
              <RotateCcw className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
        {draftFilters.period === 'Custom Date Range' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 max-w-md">
            <input
              type="date"
              value={draftFilters.startDate}
              onChange={(e) => setDraftFilters({ ...draftFilters, startDate: e.target.value })}
              className="h-9 px-3 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
            />
            <input
              type="date"
              value={draftFilters.endDate}
              onChange={(e) => setDraftFilters({ ...draftFilters, endDate: e.target.value })}
              className="h-9 px-3 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
            />
          </div>
        )}
        {activeFilterCount > 0 && (
          <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2 flex-wrap text-xs text-slate-500 dark:text-slate-400">
            <span className="font-medium text-slate-700 dark:text-slate-200">
              Active filters ({activeFilterCount}):
            </span>
            {[
              appliedFilters.period !== 'All Time' && `Period: ${appliedFilters.period}`,
              appliedFilters.branch !== 'All Branches' && `Branch: ${appliedFilters.branch}`,
              appliedFilters.user !== 'All Users' && `User: ${appliedFilters.user}`,
              appliedFilters.stage !== 'All Stages' && `Stage: ${appliedFilters.stage}`,
              appliedFilters.source !== 'All Sources' && `Source: ${appliedFilters.source}`,
            ]
              .filter(Boolean)
              .map((label, idx) => (
                <span key={label} className="flex items-center gap-2">
                  {idx > 0 && <span aria-hidden="true">·</span>}
                  <span>{label}</span>
                </span>
              ))}
          </div>
        )}
      </Card>

      {/* Row 1 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {row1Cards.map((c) => {
          const Icon = c.icon
          return (
            <Card key={c.title} className={cn('p-4 transition-colors', c.ring)}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{c.title}</p>
                  <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white mt-1.5">
                    {c.value}
                  </div>
                </div>
                <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center shrink-0', c.tint)}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px]">
                <span className="text-slate-500 dark:text-slate-400">{c.sub}</span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-0.5 tabular-nums">
                  <ArrowUpRight className="w-3 h-3" />
                  {c.delta}
                </span>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Row 2 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {row2Cards.map((c) => {
          const Icon = c.icon
          return (
            <Card key={c.title} className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{c.title}</p>
                  <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white mt-1.5">
                    {c.value}
                  </div>
                </div>
                <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center shrink-0', c.tint)}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px]">
                <span className="text-slate-500 dark:text-slate-400 tabular-nums">{c.sub}</span>
                <span className="font-semibold text-slate-600 dark:text-slate-300 tabular-nums">{c.delta}</span>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Operational Strip + Payment Financials */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <Card className="xl:col-span-5 p-4">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
            Operational Alerts
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {operationalCards.map((op) => {
              const Icon = op.icon
              return (
                <button
                  key={op.title}
                  onClick={() => navigate(op.path)}
                  className="text-left p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <Icon className={cn('w-4 h-4', op.color)} />
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                  <div className="text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-white mt-2">
                    {op.value}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {op.title}
                  </div>
                </button>
              )
            })}
          </div>
        </Card>

        <Card className="xl:col-span-7 p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              Payment Financials
            </h2>
            <button
              onClick={() => navigate('/finance/dashboard')}
              className="text-xs font-medium text-orange-600 dark:text-orange-400 hover:underline inline-flex items-center gap-1"
            >
              Open Finance <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-6">
            {[
              { label: 'Total Collection', val: metrics.collectionAmount, tone: 'text-emerald-600 dark:text-emerald-400' },
              { label: 'Pending Collection', val: metrics.pendingCollection, tone: 'text-amber-600 dark:text-amber-400' },
              { label: 'Total Quotations', val: metrics.totalQuotesVal, tone: 'text-blue-600 dark:text-blue-400' },
              { label: 'Converted Deal Value', val: metrics.convertedDealValue, tone: 'text-slate-900 dark:text-white' },
              { label: 'Monthly Revenue', val: Math.round(metrics.convertedDealValue * 0.42), tone: 'text-violet-600 dark:text-violet-400' },
              { label: 'Outstanding Amount', val: metrics.outstandingTotal, tone: 'text-red-600 dark:text-red-400' },
            ].map((item) => (
              <div key={item.label} className="pb-2 border-b border-slate-100 dark:border-slate-800">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">{item.label}</div>
                <div className={cn('text-lg font-bold font-mono tabular-nums mt-0.5', item.tone)}>
                  {formatCompactCurrency(item.val)}
                </div>
                <div className="text-[10px] text-slate-400 font-mono tabular-nums">
                  {formatCurrency(item.val)}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <Card className="xl:col-span-7 p-4">
          <div className="mb-3">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              Monthly Lead Generation & Conversion
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Volume of captured leads compared with closed conversions
            </p>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={monthlySeries}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b820" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="leads" name="Total Leads" fill="#2563EB" radius={[4, 4, 0, 0]} maxBarSize={32} />
                <Line type="monotone" dataKey="converted" name="Converted" stroke="#EA580C" strokeWidth={2.5} dot={{ r: 3 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="xl:col-span-5 p-4">
          <div className="mb-3">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              Lead Source Distribution
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Share of leads by acquisition channel
            </p>
          </div>
          <div className="h-64 w-full flex flex-col sm:flex-row items-center">
            <div className="w-full sm:w-3/5 h-52 sm:h-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sourceDistribution}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={48}
                    outerRadius={76}
                    paddingAngle={2}
                  >
                    {sourceDistribution.map((entry, idx) => (
                      <Cell key={entry.name} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-full sm:w-2/5 space-y-1.5 text-xs pl-2">
              {sourceDistribution.slice(0, 6).map((s, idx) => (
                <div key={s.name} className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 truncate text-slate-600 dark:text-slate-300">
                    <span
                      className="w-2.5 h-2.5 rounded-sm shrink-0"
                      style={{ backgroundColor: CHART_COLORS[idx % CHART_COLORS.length] }}
                    />
                    <span className="truncate">{s.name}</span>
                  </span>
                  <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-white">
                    {s.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="p-4">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Revenue Trend (₹K)</h2>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-3">Collections momentum over last 6 months</p>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlySeries}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b820" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 12 }} />
                <Area type="monotone" dataKey="revenueK" name="Revenue (₹K)" stroke="#059669" fill="#05966920" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-4">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Branch-wise Performance (₹L)</h2>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-3">Deal value vs collected amount</p>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={branchPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b820" />
                <XAxis dataKey="branch" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 12 }} />
                <Bar dataKey="dealValueL" name="Deal Value" fill="#2563EB" radius={[3, 3, 0, 0]} />
                <Bar dataKey="collectedL" name="Collected" fill="#059669" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-4">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">User-wise Sales (₹L)</h2>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-3">Pipeline ownership by executive</p>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={userPerformance} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b820" />
                <XAxis type="number" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis dataKey="user" type="category" width={68} tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 12 }} />
                <Bar dataKey="valueL" name="Value (₹L)" fill="#EA580C" radius={[0, 3, 3, 0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Recent Leads Table */}
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Recent Leads</h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Filtered results reflecting active period, branch, owner, stage, and source selections.
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={() => navigate('/crm/leads/all')}>
            View All Leads
            <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </div>
        <DataTable
          data={filteredLeads}
          columns={leadColumns}
          searchPlaceholder="Search lead, mobile, branch, source..."
          pageSize={8}
          exportName="dilexora-recent-leads"
        />
      </Card>

      {/* Bottom Operational Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Funnel Summary + Product Conversion */}
        <Card className="lg:col-span-5 p-4 space-y-5">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
              Lead Conversion Summary
            </h2>
            <div className="space-y-2.5">
              {funnelStages.map((fs) => {
                const pct = metrics.overallLeads > 0 ? Math.round((fs.count / metrics.overallLeads) * 100) : 0
                return (
                  <div key={fs.stage}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-medium text-slate-700 dark:text-slate-200">{fs.stage}</span>
                      <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                        {fs.count} · {formatCompactCurrency(fs.value)}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className={cn(
                          'h-full rounded-full transition-all',
                          fs.stage === 'Converted' ? 'bg-emerald-500' : 'bg-orange-500',
                        )}
                        style={{ width: `${Math.max(fs.count > 0 ? 6 : 0, pct)}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
            <h3 className="text-xs font-semibold text-slate-900 dark:text-white mb-2">
              Product Conversion
            </h3>
            <div className="h-40">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={productConversion}>
                  <XAxis dataKey="product" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} interval={0} angle={-12} textAnchor="end" height={42} />
                  <YAxis tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 11 }} />
                  <Bar dataKey="total" name="Inquired" fill="#94a3b8" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="converted" name="Converted" fill="#059669" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Card>

        {/* Activities + Follow-ups + Call Updates */}
        <Card className="lg:col-span-4 p-4 space-y-5">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-2.5">
              Recent Activities
            </h2>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {activities.slice(0, 5).map((a) => (
                <div key={a.id} className="py-2 text-xs">
                  <div className="text-slate-800 dark:text-slate-100">
                    <span className="font-semibold">{a.actor}</span> {a.action}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">
                    {a.module} · {a.time}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
              Recent Call Updates
            </h2>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {calls.slice(0, 3).map((c) => (
                <div key={c.id} className="py-2 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-slate-800 dark:text-slate-100">{c.customer}</span>
                    <StatusText value={c.outcome === 'Interested' ? 'Interested' : 'Contacted'} />
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                    {c.notes}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Upcoming Follow-ups + Pending Approvals */}
        <Card className="lg:col-span-3 p-4 space-y-5">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                Upcoming Follow-ups
              </h2>
              <button
                onClick={() => navigate('/crm/tasks/all')}
                className="text-[11px] font-medium text-orange-600 dark:text-orange-400 hover:underline"
              >
                All
              </button>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {tasks
                .filter((t) => t.status !== 'Completed')
                .slice(0, 4)
                .map((t) => (
                  <div key={t.id} className="py-2 text-xs">
                    <div className="font-medium text-slate-800 dark:text-slate-100 leading-snug">
                      {t.title}
                    </div>
                    <div className="flex items-center justify-between mt-0.5 text-[10px] text-slate-400 tabular-nums">
                      <span>{formatDate(t.dueDate)}</span>
                      <StatusText value={t.status} />
                    </div>
                  </div>
                ))}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
              Pending Approvals ({pendingApprovals.length})
            </h2>
            {pendingApprovals.length === 0 ? (
              <div className="text-xs text-slate-500 flex items-center gap-1.5 py-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                All caught up
              </div>
            ) : (
              <div className="space-y-2.5">
                {pendingApprovals.map((ap) => (
                  <div key={ap.id} className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 text-xs">
                    <div className="text-[10px] text-slate-400">{ap.type} · {ap.id}</div>
                    <div className="font-semibold text-slate-800 dark:text-slate-100 mt-0.5">
                      {ap.title}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">{ap.detail}</div>
                    <div className="flex items-center gap-1.5 mt-2">
                      <Button
                        variant="success"
                        size="xs"
                        onClick={() => updateItem(ap.key, ap.id, { status: 'Approved' }, ap.type)}
                      >
                        Approve
                      </Button>
                      <Button
                        variant="outline"
                        size="xs"
                        onClick={() => updateItem(ap.key, ap.id, { status: 'Rejected' }, ap.type)}
                      >
                        Reject
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Forecasting Modal */}
      <Modal
        open={forecastOpen}
        onClose={() => setForecastOpen(false)}
        title="Revenue Forecasting"
        subtitle="Stage-weighted projection calculated directly from your currently filtered pipeline."
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
          <div className="p-3.5 rounded-lg bg-emerald-50 dark:bg-emerald-500/10">
            <div className="text-[11px] text-emerald-700 dark:text-emerald-300">Closed Won</div>
            <div className="text-xl font-bold font-mono tabular-nums text-emerald-800 dark:text-emerald-200 mt-1">
              {formatCompactCurrency(forecastData.committedClosed)}
            </div>
          </div>
          <div className="p-3.5 rounded-lg bg-blue-50 dark:bg-blue-500/10">
            <div className="text-[11px] text-blue-700 dark:text-blue-300">Weighted Open Pipeline</div>
            <div className="text-xl font-bold font-mono tabular-nums text-blue-800 dark:text-blue-200 mt-1">
              {formatCompactCurrency(forecastData.weightedPipeline)}
            </div>
          </div>
          <div className="p-3.5 rounded-lg bg-orange-50 dark:bg-orange-500/10">
            <div className="text-[11px] text-orange-700 dark:text-orange-300">Projected Total</div>
            <div className="text-xl font-bold font-mono tabular-nums text-orange-800 dark:text-orange-200 mt-1">
              {formatCompactCurrency(forecastData.projectedQuarter)}
            </div>
          </div>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Weights applied: New 10%, Contacted 20%, Qualified 35%, Interested 45%, Proposal Sent 60%, Negotiation 80%.
        </p>
      </Modal>

      <LeadModal
        open={leadModalOpen}
        onClose={() => {
          setLeadModalOpen(false)
          setEditingLead(null)
        }}
        lead={editingLead}
      />

      <LeadDetailDrawer
        lead={viewingLead}
        onClose={() => setViewingLead(null)}
        onEdit={(l) => {
          setViewingLead(null)
          setEditingLead(l)
          setLeadModalOpen(true)
        }}
      />

      <ConfirmDialog
        open={!!deletingLead}
        onClose={() => setDeletingLead(null)}
        onConfirm={() => deletingLead && deleteLead(deletingLead.id)}
        title="Delete Lead"
        message={`Are you sure you want to remove ${deletingLead?.name} (${deletingLead?.id}) from the CRM pipeline?`}
      />
    </div>
  )
}
