import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { INITIAL_ROLES, PERMISSION_ACTIONS, PERMISSION_MODULES } from '../../data/mockData'
import {
  Button,
  Card,
  DataTable,
  Input,
  PageHeader,
  Select,
  StatusText,
} from '../../components/ui/Primitives'

export default function AdminPage({ section = 'company' }) {
  const {
    activeCompany,
    updateCompany,
    branches,
    users,
    permissions,
    togglePermission,
    auditLogs,
    notifications,
    markAllNotificationsRead,
    notify,
  } = useApp()

  const [selectedRole, setSelectedRole] = useState(INITIAL_ROLES[0])
  const [companyForm, setCompanyForm] = useState({
    name: activeCompany?.name || '',
    industry: activeCompany?.industry || '',
    city: activeCompany?.city || '',
    currency: activeCompany?.currency || 'INR',
  })

  if (section === 'roles') {
    const roleMatrix = permissions[selectedRole] || {}
    return (
      <div className="space-y-5">
        <PageHeader
          title="Roles & Permissions"
          subtitle="Configure granular View, Create, Edit, Delete, Approve, and Export access per module."
          actions={
            <div className="w-52">
              <Select value={selectedRole} options={INITIAL_ROLES} onChange={(e) => setSelectedRole(e.target.value)} />
            </div>
          }
        />
        <Card className="p-4 overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                <th className="py-2.5 px-3 font-semibold">Module</th>
                {PERMISSION_ACTIONS.map((a) => (
                  <th key={a} className="py-2.5 px-3 text-center font-semibold">{a}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {PERMISSION_MODULES.map((mod) => (
                <tr key={mod} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <td className="py-2.5 px-3 font-semibold text-slate-900 dark:text-white">{mod}</td>
                  {PERMISSION_ACTIONS.map((action) => (
                    <td key={action} className="py-2.5 px-3 text-center">
                      <input
                        type="checkbox"
                        checked={!!roleMatrix[mod]?.[action]}
                        onChange={() => togglePermission(selectedRole, mod, action)}
                        className="w-4 h-4 rounded accent-orange-600 cursor-pointer"
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    )
  }

  if (section === 'users') {
    return (
      <div className="space-y-5">
        <PageHeader title="User Management" subtitle="Manage authenticated workspace accounts, roles, and branch assignments." />
        <Card className="p-4">
          <DataTable
            data={users}
            exportName="dilexora-users"
            columns={[
              { id: 'name', label: 'User', accessor: 'name', render: (r) => <div><div className="font-semibold">{r.name}</div><div className="text-[11px] text-slate-500">{r.email}</div></div> },
              { id: 'role', label: 'Role', accessor: 'role' },
              { id: 'designation', label: 'Designation', accessor: 'designation' },
              { id: 'branch', label: 'Branch', accessor: 'branch' },
              { id: 'status', label: 'Status', accessor: 'status', render: (r) => <StatusText value={r.status} /> },
            ]}
          />
        </Card>
      </div>
    )
  }

  if (section === 'branches') {
    return (
      <div className="space-y-5">
        <PageHeader title="Branch Management" subtitle="Multi-branch operational entities with isolated reporting scopes." />
        <Card className="p-4">
          <DataTable
            data={branches}
            exportName="dilexora-branches"
            columns={[
              { id: 'code', label: 'Code', accessor: 'code', render: (r) => <span className="font-mono">{r.code}</span> },
              { id: 'name', label: 'Branch Name', accessor: 'name', render: (r) => <span className="font-semibold">{r.name}</span> },
              { id: 'city', label: 'City', accessor: 'city' },
              { id: 'state', label: 'State', accessor: 'state' },
              { id: 'manager', label: 'Branch Manager', accessor: 'manager' },
              { id: 'headcount', label: 'Headcount', accessor: 'headcount', align: 'right' },
            ]}
          />
        </Card>
      </div>
    )
  }

  if (section === 'audit-logs') {
    return (
      <div className="space-y-5">
        <PageHeader title="Audit Logs" subtitle="Chronological record of actions executed in this workspace." />
        <Card className="p-4">
          <DataTable
            data={auditLogs}
            exportName="dilexora-audit-logs"
            columns={[
              { id: 'time', label: 'Timestamp', accessor: 'time', render: (r) => <span className="font-mono text-[11px]">{r.time}</span> },
              { id: 'user', label: 'User', accessor: 'user', render: (r) => <span className="font-semibold">{r.user}</span> },
              { id: 'module', label: 'Module', accessor: 'module' },
              { id: 'action', label: 'Action', accessor: 'action' },
            ]}
          />
        </Card>
      </div>
    )
  }

  if (section === 'notifications') {
    return (
      <div className="space-y-5">
        <PageHeader
          title="Notifications Center"
          subtitle="Stay informed on approvals, overdue receivables, and system alerts."
          actions={<Button variant="outline" size="sm" onClick={markAllNotificationsRead}>Mark All Read</Button>}
        />
        <Card className="divide-y divide-slate-100 dark:divide-slate-800">
          {notifications.map((n) => (
            <div key={n.id} className="p-4 flex items-start justify-between gap-4 text-xs">
              <div>
                <div className="font-semibold text-slate-900 dark:text-white">{n.title}</div>
                <p className="text-slate-500 mt-0.5">{n.detail}</p>
              </div>
              <span className="text-slate-400 whitespace-nowrap">{n.time}</span>
            </div>
          ))}
        </Card>
      </div>
    )
  }

  if (section === 'subscription') {
    return (
      <div className="space-y-5">
        <PageHeader title="Subscription Management" subtitle="Active enterprise plan, seat utilization, and billing overview." />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-5"><div className="text-xs text-slate-500">Current Plan</div><div className="text-2xl font-bold mt-1">{activeCompany?.plan}</div><div className="text-xs text-slate-400 mt-1">Annual billing cycle</div></Card>
          <Card className="p-5"><div className="text-xs text-slate-500">Active Branches</div><div className="text-2xl font-bold font-mono mt-1">{branches.length} / 25</div></Card>
          <Card className="p-5"><div className="text-xs text-slate-500">Active Users</div><div className="text-2xl font-bold font-mono mt-1">{users.length} / 150</div></Card>
        </div>
      </div>
    )
  }

  if (section === 'integrations') {
    return (
      <div className="space-y-5">
        <PageHeader title="Integrations" subtitle="Connect external communication, storage, and AI providers when backend phases are enabled." />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { name: 'Backend Database', status: 'Pending Setup', desc: 'Phase 2 connects persistent backend APIs.' },
            { name: 'Google Gemini API', status: 'Pending Setup', desc: 'Phase 7 enables server-side AI assistants.' },
            { name: 'Email (SMTP / Workspace)', status: 'Pending Setup', desc: 'Send quotations, payslips, and invoice reminders.' },
            { name: 'WhatsApp Business API', status: 'Pending Setup', desc: 'Automated follow-up alerts and receipts.' },
            { name: 'Cloud File Storage', status: 'Pending Setup', desc: 'Store employee documents and resumes.' },
          ].map((i) => (
            <Card key={i.name} className="p-4 text-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-sm text-slate-900 dark:text-white">{i.name}</span>
                <StatusText value="Pending" />
              </div>
              <p className="text-slate-500">{i.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <PageHeader title={section === 'settings' ? 'General Settings' : 'Company Profile'} subtitle="Update tenant identity, currency, and workspace defaults." />
      <Card className="p-5 max-w-2xl space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input label="Company Name" value={companyForm.name} onChange={(e) => setCompanyForm({ ...companyForm, name: e.target.value })} />
          <Input label="Industry" value={companyForm.industry} onChange={(e) => setCompanyForm({ ...companyForm, industry: e.target.value })} />
          <Input label="HQ City" value={companyForm.city} onChange={(e) => setCompanyForm({ ...companyForm, city: e.target.value })} />
          <Select label="Currency" value={companyForm.currency} options={['INR', 'USD', 'EUR']} onChange={(e) => setCompanyForm({ ...companyForm, currency: e.target.value })} />
        </div>
        <Button
          variant="primary"
          onClick={() => {
            updateCompany(activeCompany.id, companyForm)
            notify('Company profile saved')
          }}
        >
          Save Profile
        </Button>
      </Card>
    </div>
  )
}
