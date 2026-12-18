import { useState } from 'react'
import { Plus } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { formatCompactCurrency, formatCurrency, formatDate } from '../../utils/cn'
import {
  Button,
  Card,
  DataTable,
  Input,
  Modal,
  PageHeader,
  Select,
  StatusText,
} from '../../components/ui/Primitives'

export default function ProjectsPage({ view = 'dashboard' }) {
  const { projects, users, tasks, addItem } = useApp()
  const [modalOpen, setModalOpen] = useState(view === 'create')
  const [form, setForm] = useState({ name: '', category: 'Implementation', manager: 'Rohan Kulkarni', budget: 400000, endDate: '' })

  const totalBudget = projects.reduce((s, p) => s + Number(p.budget || 0), 0)
  const totalSpent = projects.reduce((s, p) => s + Number(p.spent || 0), 0)
  const avgProgress = Math.round(projects.reduce((s, p) => s + p.progress, 0) / Math.max(projects.length, 1))

  return (
    <div className="space-y-5">
      <PageHeader
        title={view === 'dashboard' ? 'Project Dashboard' : `Projects · ${view.replace('-', ' ')}`}
        subtitle="Track budgets, milestones, delivery progress, team workload, and timelines."
        actions={<Button variant="primary" size="sm" onClick={() => setModalOpen(true)}><Plus className="w-3.5 h-3.5" /> Create Project</Button>}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4"><div className="text-xs text-slate-500">Active Projects</div><div className="text-2xl font-bold font-mono tabular-nums mt-1">{projects.length}</div></Card>
        <Card className="p-4"><div className="text-xs text-slate-500">Total Budget</div><div className="text-2xl font-bold font-mono tabular-nums mt-1">{formatCompactCurrency(totalBudget)}</div></Card>
        <Card className="p-4"><div className="text-xs text-slate-500">Budget Utilized</div><div className="text-2xl font-bold font-mono tabular-nums mt-1 text-orange-600">{formatCompactCurrency(totalSpent)}</div></Card>
        <Card className="p-4"><div className="text-xs text-slate-500">Avg Progress</div><div className="text-2xl font-bold font-mono tabular-nums mt-1 text-emerald-600">{avgProgress}%</div></Card>
      </div>

      {view === 'tasks' || view === 'my-tasks' ? (
        <Card className="p-4">
          <DataTable
            data={tasks}
            columns={[
              { id: 'title', label: 'Task', accessor: 'title', render: (r) => <span className="font-semibold">{r.title}</span> },
              { id: 'assignedTo', label: 'Assignee', accessor: 'assignedTo' },
              { id: 'dueDate', label: 'Due Date', accessor: 'dueDate', render: (r) => formatDate(r.dueDate) },
              { id: 'priority', label: 'Priority', accessor: 'priority', render: (r) => <StatusText value={r.priority} /> },
              { id: 'status', label: 'Status', accessor: 'status', render: (r) => <StatusText value={r.status} /> },
            ]}
          />
        </Card>
      ) : (
        <Card className="p-4">
          <DataTable
            data={projects}
            exportName="dilexora-projects"
            columns={[
              { id: 'id', label: 'ID', accessor: 'id', render: (r) => <span className="font-mono">{r.id}</span> },
              { id: 'name', label: 'Project', accessor: 'name', render: (r) => <div><div className="font-semibold text-slate-900 dark:text-white">{r.name}</div><div className="text-[11px] text-slate-500">{r.category}</div></div> },
              { id: 'manager', label: 'Manager', accessor: 'manager' },
              { id: 'budget', label: 'Budget', accessor: 'budget', align: 'right', render: (r) => formatCurrency(r.budget) },
              { id: 'spent', label: 'Spent', accessor: 'spent', align: 'right', render: (r) => formatCurrency(r.spent) },
              {
                id: 'progress',
                label: 'Progress',
                accessor: 'progress',
                render: (r) => (
                  <div className="flex items-center gap-2 min-w-[120px]">
                    <div className="flex-1 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div className="h-full bg-blue-600 rounded-full" style={{ width: `${r.progress}%` }} />
                    </div>
                    <span className="font-mono text-[11px] tabular-nums">{r.progress}%</span>
                  </div>
                ),
              },
              { id: 'endDate', label: 'Target End', accessor: 'endDate', render: (r) => formatDate(r.endDate) },
              { id: 'status', label: 'Status', accessor: 'status', render: (r) => <StatusText value={r.status} /> },
            ]}
          />
        </Card>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Create New Project">
        <form
          className="space-y-3"
          onSubmit={(e) => {
            e.preventDefault()
            if (!form.name.trim()) return
            addItem(
              'projects',
              {
                id: `PRJ-0${projects.length + 1}`,
                ...form,
                budget: Number(form.budget || 0),
                spent: 0,
                progress: 10,
                startDate: new Date().toISOString().split('T')[0],
                endDate: form.endDate || new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
                status: 'Active',
                teamSize: 4,
              },
              'Project',
            )
            setModalOpen(false)
          }}
        >
          <Input label="Project Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <div className="grid grid-cols-2 gap-3">
            <Select label="Category" value={form.category} options={['Implementation', 'Custom Dev', 'Product', 'Consulting']} onChange={(e) => setForm({ ...form, category: e.target.value })} />
            <Select label="Project Manager" value={form.manager} options={users.map((u) => u.name)} onChange={(e) => setForm({ ...form, manager: e.target.value })} />
            <Input label="Budget (INR)" type="number" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} />
            <Input label="Target End Date" type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary">Create Project</Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
