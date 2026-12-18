import {
  LayoutDashboard,
  Database,
  Users,
  CheckSquare,
  FileText,
  Clock,
  BarChart3,
  Tag,
  GitBranch,
  ClipboardCheck,
  ShieldCheck,
  Factory,
  Settings,
  UserPlus,
  CalendarDays,
  Wallet,
  Briefcase,
  Target,
  UserCircle,
  FolderKanban,
  Receipt,
  Sparkles,
  Building2,
  KeyRound,
  CreditCard,
  Plug,
  Bell,
  History,
  Kanban,
} from 'lucide-react'

export const NAVIGATION_SECTIONS = [
  {
    id: 'crm',
    label: 'CRM',
    items: [
      { id: 'crm-dashboard', label: 'Dashboard', path: '/crm/dashboard', icon: LayoutDashboard },
      {
        id: 'crm-masters',
        label: 'Masters',
        icon: Database,
        children: [
          { label: 'Lead Sources', path: '/crm/masters/sources' },
          { label: 'Lead Status', path: '/crm/masters/status' },
          { label: 'Lead Categories', path: '/crm/masters/categories' },
          { label: 'Products', path: '/crm/masters/products' },
          { label: 'Services', path: '/crm/masters/services' },
          { label: 'Branches', path: '/crm/masters/branches' },
          { label: 'Customer Categories', path: '/crm/masters/customer-categories' },
        ],
      },
      {
        id: 'crm-leads',
        label: 'Leads',
        icon: Users,
        children: [
          { label: 'All Leads', path: '/crm/leads/all' },
          { label: 'Lead Products', path: '/crm/leads/products' },
          { label: 'Duplicate Leads', path: '/crm/leads/duplicates' },
          { label: 'Sales Pipeline', path: '/crm/leads/pipeline' },
          { label: 'Add Lead', path: '/crm/leads/add' },
        ],
      },
      {
        id: 'crm-tasks',
        label: 'Tasks',
        icon: CheckSquare,
        children: [
          { label: 'Reminders & Tasks', path: '/crm/tasks/all' },
          { label: 'Call Updates', path: '/crm/tasks/calls' },
          { label: 'Follow-up Calendar', path: '/crm/tasks/calendar' },
          { label: 'My Tasks', path: '/crm/tasks/mine' },
        ],
      },
      { id: 'crm-quotations', label: 'Quotations', path: '/crm/quotations', icon: FileText },
      { id: 'crm-day-closing', label: 'Day Closing', path: '/crm/day-closing', icon: Clock },
      { id: 'crm-reports', label: 'Reports', path: '/crm/reports', icon: BarChart3 },
      { id: 'crm-price-requests', label: 'Price Requests', path: '/crm/price-requests', icon: Tag },
      { id: 'crm-cst-allocation', label: 'CST Allocation', path: '/crm/cst-allocation', icon: GitBranch },
      { id: 'crm-cst-day-closing', label: 'CST Day Closing', path: '/crm/cst-day-closing', icon: ClipboardCheck },
      { id: 'crm-ovp', label: 'OVP Module', path: '/crm/ovp', icon: ShieldCheck },
      { id: 'crm-production', label: 'Production Approvals', path: '/crm/production-approvals', icon: Factory },
      { id: 'crm-settings', label: 'CRM Settings', path: '/crm/settings', icon: Settings },
    ],
  },
  {
    id: 'hrms',
    label: 'HRMS',
    items: [
      { id: 'hr-dashboard', label: 'HR Dashboard', path: '/hrms/dashboard', icon: LayoutDashboard },
      {
        id: 'hr-employees',
        label: 'Employee Management',
        icon: Users,
        children: [
          { label: 'All Employees', path: '/hrms/employees/all' },
          { label: 'Add Employee', path: '/hrms/employees/add' },
          { label: 'Employee Directory', path: '/hrms/employees/directory' },
          { label: 'Employee Documents', path: '/hrms/employees/documents' },
          { label: 'Employee ID Cards', path: '/hrms/employees/id-cards' },
        ],
      },
      {
        id: 'hr-masters',
        label: 'Masters',
        icon: Database,
        children: [
          { label: 'Departments', path: '/hrms/masters/departments' },
          { label: 'Designations', path: '/hrms/masters/designations' },
          { label: 'Branches', path: '/hrms/masters/branches' },
          { label: 'Employment Types', path: '/hrms/masters/employment-types' },
        ],
      },
      {
        id: 'hr-attendance',
        label: 'Attendance',
        icon: Clock,
        children: [
          { label: 'Daily Attendance', path: '/hrms/attendance/daily' },
          { label: 'Monthly Attendance', path: '/hrms/attendance/monthly' },
          { label: 'Check In / Check Out', path: '/hrms/attendance/punch' },
          { label: 'Attendance Corrections', path: '/hrms/attendance/corrections' },
          { label: 'Overtime Management', path: '/hrms/attendance/overtime' },
        ],
      },
      {
        id: 'hr-leave',
        label: 'Leave Management',
        icon: CalendarDays,
        children: [
          { label: 'Apply Leave', path: '/hrms/leave/apply' },
          { label: 'Leave Requests', path: '/hrms/leave/requests' },
          { label: 'Leave Approvals', path: '/hrms/leave/approvals' },
          { label: 'Leave Types', path: '/hrms/leave/types' },
          { label: 'Leave Balances', path: '/hrms/leave/balances' },
          { label: 'Leave Calendar', path: '/hrms/leave/calendar' },
        ],
      },
      {
        id: 'hr-payroll',
        label: 'Payroll',
        icon: Wallet,
        children: [
          { label: 'Salary Structure', path: '/hrms/payroll/structure' },
          { label: 'Payroll Processing', path: '/hrms/payroll/processing' },
          { label: 'Payslips', path: '/hrms/payroll/payslips' },
          { label: 'Salary History', path: '/hrms/payroll/history' },
          { label: 'Payroll Reports', path: '/hrms/payroll/reports' },
        ],
      },
      {
        id: 'hr-recruitment',
        label: 'Recruitment',
        icon: UserPlus,
        children: [
          { label: 'Job Openings', path: '/hrms/recruitment/jobs' },
          { label: 'Candidates', path: '/hrms/recruitment/candidates' },
          { label: 'Interviews', path: '/hrms/recruitment/interviews' },
          { label: 'Hiring Pipeline', path: '/hrms/recruitment/pipeline' },
        ],
      },
      {
        id: 'hr-performance',
        label: 'Performance Management',
        icon: Target,
        children: [
          { label: 'Employee Goals', path: '/hrms/performance/goals' },
          { label: 'Performance Reviews', path: '/hrms/performance/reviews' },
          { label: 'KPI Management', path: '/hrms/performance/kpis' },
        ],
      },
      { id: 'hr-ess', label: 'Employee Self Service', path: '/hrms/self-service', icon: UserCircle },
      { id: 'hr-reports', label: 'HR Reports', path: '/hrms/reports', icon: BarChart3 },
      { id: 'hr-settings', label: 'HR Settings', path: '/hrms/settings', icon: Settings },
    ],
  },
  {
    id: 'projects',
    label: 'Project Management',
    items: [
      { id: 'proj-dashboard', label: 'Project Dashboard', path: '/projects/dashboard', icon: LayoutDashboard },
      { id: 'proj-all', label: 'All Projects', path: '/projects/all', icon: FolderKanban },
      { id: 'proj-create', label: 'Create Project', path: '/projects/create', icon: Briefcase },
      { id: 'proj-categories', label: 'Project Categories', path: '/projects/categories', icon: Database },
      { id: 'proj-tasks', label: 'Tasks', path: '/projects/tasks', icon: Kanban },
      { id: 'proj-my-tasks', label: 'My Tasks', path: '/projects/my-tasks', icon: CheckSquare },
      { id: 'proj-workload', label: 'Team Workload', path: '/projects/workload', icon: Users },
      { id: 'proj-time', label: 'Time Tracking', path: '/projects/time-tracking', icon: Clock },
      { id: 'proj-reports', label: 'Project Reports', path: '/projects/reports', icon: BarChart3 },
    ],
  },
  {
    id: 'finance',
    label: 'Finance',
    items: [
      { id: 'fin-dashboard', label: 'Finance Dashboard', path: '/finance/dashboard', icon: LayoutDashboard },
      { id: 'fin-invoices', label: 'Invoices', path: '/finance/invoices', icon: Receipt },
      { id: 'fin-payments', label: 'Payments', path: '/finance/payments', icon: CreditCard },
      { id: 'fin-expenses', label: 'Expenses', path: '/finance/expenses', icon: Wallet },
      { id: 'fin-income', label: 'Income', path: '/finance/income', icon: BarChart3 },
      { id: 'fin-vendors', label: 'Vendors', path: '/finance/vendors', icon: Building2 },
      { id: 'fin-purchases', label: 'Purchase Management', path: '/finance/purchases', icon: FileText },
      { id: 'fin-reports', label: 'Financial Reports', path: '/finance/reports', icon: BarChart3 },
    ],
  },
  {
    id: 'ai',
    label: 'AI Assistant',
    items: [
      { id: 'ai-dashboard', label: 'AI Dashboard', path: '/ai/dashboard', icon: Sparkles },
      { id: 'ai-crm', label: 'CRM Assistant', path: '/ai/crm', icon: Users },
      { id: 'ai-hr', label: 'HR Assistant', path: '/ai/hr', icon: UserCircle },
      { id: 'ai-analytics', label: 'Business Analytics', path: '/ai/analytics', icon: BarChart3 },
      { id: 'ai-docs', label: 'Document Assistant', path: '/ai/documents', icon: FileText },
      { id: 'ai-history', label: 'AI Chat History', path: '/ai/history', icon: History },
    ],
  },
  {
    id: 'admin',
    label: 'Administration',
    items: [
      { id: 'adm-company', label: 'Company Profile', path: '/admin/company', icon: Building2 },
      { id: 'adm-branches', label: 'Branch Management', path: '/admin/branches', icon: GitBranch },
      { id: 'adm-users', label: 'User Management', path: '/admin/users', icon: Users },
      { id: 'adm-roles', label: 'Roles & Permissions', path: '/admin/roles', icon: KeyRound },
      { id: 'adm-sub', label: 'Subscription Management', path: '/admin/subscription', icon: CreditCard },
      { id: 'adm-integrations', label: 'Integrations', path: '/admin/integrations', icon: Plug },
      { id: 'adm-notifications', label: 'Notifications', path: '/admin/notifications', icon: Bell },
      { id: 'adm-audit', label: 'Audit Logs', path: '/admin/audit-logs', icon: History },
      { id: 'adm-settings', label: 'General Settings', path: '/admin/settings', icon: Settings },
    ],
  },
]

export function getAllRoutes() {
  const routes = []
  NAVIGATION_SECTIONS.forEach((section) => {
    section.items.forEach((item) => {
      if (item.path) {
        routes.push({ section: section.label, parent: null, label: item.label, path: item.path })
      }
      if (item.children) {
        item.children.forEach((child) => {
          routes.push({
            section: section.label,
            parent: item.label,
            label: child.label,
            path: child.path,
          })
        })
      }
    })
  })
  return routes
}

export function getRouteMeta(pathname) {
  const routes = getAllRoutes()
  const exact = routes.find((r) => r.path === pathname)
  if (exact) {
    return {
      title: exact.label,
      breadcrumbs: [exact.section, exact.parent, exact.label].filter(Boolean),
    }
  }
  const match = routes.find((r) => pathname.startsWith(r.path))
  if (match) {
    return {
      title: match.label,
      breadcrumbs: [match.section, match.parent, match.label].filter(Boolean),
    }
  }
  return {
    title: 'CRM Dashboard',
    breadcrumbs: ['CRM', 'Dashboard'],
  }
}
