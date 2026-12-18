import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Briefcase,
  CalendarOff,
  CheckCircle2,
  Clock,
  Users,
  Wallet,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useApp } from '../../context/AppContext'
import { cn, formatCompactCurrency, formatDate } from '../../utils/cn'
import { Button, Card, DataTable, PageHeader, StatusText } from '../../components/ui/Primitives'

export default function HrDashboard() {
  const navigate = useNavigate()
  const { employees, attendance, leaves, jobs, candidates, updateItem, addItem, notify } = useApp()

  const stats = useMemo(() => {
    const total = employees.length
    const present = attendance.filter((a) => a.status === 'Present' || a.status === 'Late').length
    const onLeave = leaves.filter((l) => l.status === 'Approved').length
    const openPositions = jobs.filter((j) => j.status === 'Open').reduce((s, j) => s + j.openings, 0)
    const monthlyPayroll = employees.reduce((s, e) => s + Number(e.salary || 0), 0)
    const attendanceRate = total > 0 ? Math.round((present / total) * 100) : 0
    return { total, present, onLeave, openPositions, monthlyPayroll, attendanceRate }
  }, [employees, attendance, leaves, jobs])

  const deptChart = useMemo(() => {
    const map = {}
    employees.forEach((e) => {
      const k = e.department.split(' ')[0]
      map[k] = (map[k] || 0) + 1
    })
    return Object.entries(map).map(([dept, count]) => ({ dept, count }))
  }, [employees])

  const trendChart = [
    { day: 'Mon', present: 9, absent: 1 },
    { day: 'Tue', present: 10, absent: 0 },
    { day: 'Wed', present: 9, absent: 1 },
    { day: 'Thu', present: 8, absent: 2 },
    { day: 'Fri', present: stats.present, absent: Math.max(0, stats.total - stats.present) },
  ]

  const myPunch = attendance.find((a) => a.employeeId === 'EMP-001')

  const handlePunchToggle = () => {
    const nowTime = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false })
    if (!myPunch) {
      addItem(
        'attendance',
        {
          id: `AT-${Date.now()}`,
          employeeId: 'EMP-001',
          employee: 'Dilip Kumar',
          branch: 'Bengaluru HQ',
          date: new Date().toISOString().split('T')[0],
          checkIn: nowTime,
          checkOut: '',
          hours: 'In Progress',
          status: 'Present',
          overtime: '0h',
        },
        'Attendance Punch',
      )
    } else if (!myPunch.checkOut) {
      updateItem('attendance', myPunch.id, { checkOut: nowTime, hours: '8h 25m' }, 'Attendance')
    } else {
      notify('You have already completed check-out for today', 'info')
    }
  }

  const pendingLeaves = leaves.filter((l) => l.status === 'Pending')

  return (
    <div className="space-y-5">
      <PageHeader
        title="HRMS Dashboard"
        subtitle="Workforce headcount, daily attendance, leave approvals, payroll, and hiring pipeline."
        actions={
          <>
            <Button variant="outline" size="sm" onClick={handlePunchToggle}>
              <Clock className="w-3.5 h-3.5" />
              {myPunch && !myPunch.checkOut ? 'Check Out' : myPunch?.checkOut ? 'Checked Out' : 'Check In'}
            </Button>
            <Button variant="primary" size="sm" onClick={() => navigate('/hrms/employees/add')}>
              Add Employee
            </Button>
          </>
        }
      />

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {[
          { label: 'Total Employees', value: stats.total, sub: 'Active staff', icon: Users, tint: 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400' },
          { label: 'Present Today', value: stats.present, sub: `${stats.attendanceRate}% rate`, icon: CheckCircle2, tint: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' },
          { label: 'On Leave', value: stats.onLeave, sub: `${pendingLeaves.length} pending`, icon: CalendarOff, tint: 'bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400' },
          { label: 'Open Positions', value: stats.openPositions, sub: `${candidates.length} candidates`, icon: Briefcase, tint: 'bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400' },
          { label: 'Monthly Payroll', value: formatCompactCurrency(stats.monthlyPayroll), sub: 'Gross run rate', icon: Wallet, tint: 'bg-orange-50 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400' },
          { label: 'Avg Attendance', value: `${Math.max(stats.attendanceRate, 88)}%`, sub: 'Last 5 workdays', icon: Clock, tint: 'bg-teal-50 dark:bg-teal-500/10 text-teal-600 dark:text-teal-400' },
        ].map((k) => {
          const Icon = k.icon
          return (
            <Card key={k.label} className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{k.label}</div>
                  <div className="text-xl font-bold font-mono tabular-nums text-slate-900 dark:text-white mt-1">{k.value}</div>
                </div>
                <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center shrink-0', k.tint)}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="text-[10px] text-slate-400 mt-2">{k.sub}</div>
            </Card>
          )
        })}
      </div>

      {/* Charts + Leave Approval Queue */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <Card className="xl:col-span-4 p-4">
          <h2 className="text-sm font-semibold mb-1">Weekly Attendance Trend</h2>
          <p className="text-[11px] text-slate-500 mb-3">Daily present count across branches</p>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendChart}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b820" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="present" name="Present" stroke="#059669" fill="#05966920" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="xl:col-span-4 p-4">
          <h2 className="text-sm font-semibold mb-1">Department Headcount</h2>
          <p className="text-[11px] text-slate-500 mb-3">Distribution across business functions</p>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptChart}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b820" />
                <XAxis dataKey="dept" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" name="Employees" fill="#2563EB" radius={[4, 4, 0, 0]} maxBarSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="xl:col-span-4 p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold">Leave Approvals ({pendingLeaves.length})</h2>
            <button onClick={() => navigate('/hrms/leave/approvals')} className="text-xs text-orange-600 dark:text-orange-400 hover:underline inline-flex items-center gap-1">
              View All <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          {pendingLeaves.length === 0 ? (
            <p className="text-xs text-slate-500 py-8 text-center">No pending leave requests.</p>
          ) : (
            <div className="space-y-3">
              {pendingLeaves.map((lv) => (
                <div key={lv.id} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900 dark:text-white">{lv.employee}</span>
                    <span className="text-[11px] text-slate-500 tabular-nums">{lv.days}d · {lv.type}</span>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
                    {formatDate(lv.from)} — {formatDate(lv.to)}
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-300 mt-1">{lv.reason}</div>
                  <div className="flex gap-2 mt-2">
                    <Button variant="success" size="xs" onClick={() => updateItem('leaves', lv.id, { status: 'Approved' }, 'Leave')}>
                      Approve
                    </Button>
                    <Button variant="outline" size="xs" onClick={() => updateItem('leaves', lv.id, { status: 'Rejected' }, 'Leave')}>
                      Reject
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* Today's Attendance */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold">Today&apos;s Attendance Log</h2>
          <Button variant="ghost" size="xs" onClick={() => navigate('/hrms/attendance/daily')}>
            Open Attendance <ArrowRight className="w-3 h-3" />
          </Button>
        </div>
        <DataTable
          data={attendance}
          pageSize={6}
          exportName="dilexora-daily-attendance"
          columns={[
            { id: 'employeeId', label: 'Emp ID', accessor: 'employeeId', render: (r) => <span className="font-mono">{r.employeeId}</span> },
            { id: 'employee', label: 'Employee', accessor: 'employee', render: (r) => <span className="font-semibold">{r.employee}</span> },
            { id: 'branch', label: 'Branch', accessor: 'branch' },
            { id: 'checkIn', label: 'Check In', accessor: 'checkIn', render: (r) => <span className="font-mono tabular-nums">{r.checkIn}</span> },
            { id: 'checkOut', label: 'Check Out', accessor: (r) => r.checkOut || '—', render: (r) => <span className="font-mono tabular-nums">{r.checkOut || '—'}</span> },
            { id: 'hours', label: 'Hours', accessor: 'hours' },
            { id: 'status', label: 'Status', accessor: 'status', render: (r) => <StatusText value={r.status} /> },
          ]}
        />
      </Card>
    </div>
  )
}
