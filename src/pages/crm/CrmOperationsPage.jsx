import { useState } from 'react'
import { Check, Plus, Printer, Trash2 } from 'lucide-react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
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
  Textarea,
} from '../../components/ui/Primitives'

export function CrmMastersPage({ masterKey = 'sources', title = 'Lead Sources' }) {
  const { masters, branches, addMasterItem, deleteMasterItem, addItem, deleteItem } = useApp()
  const [name, setName] = useState('')
  const [code, setCode] = useState('')
  const [price, setPrice] = useState('')

  const isBranches = masterKey === 'branches'
  const rows = isBranches ? branches : masters[masterKey] || []

  const handleAdd = (e) => {
    e.preventDefault()
    if (!name.trim()) return
    if (isBranches) {
      addItem(
        'branches',
        {
          id: `br-${Date.now()}`,
          companyId: 'cmp-1',
          name: name.trim(),
          code: code.trim() || 'BR',
          city: price.trim() || 'Bengaluru',
          state: 'India',
          manager: 'Dilip Kumar',
          phone: '—',
          headcount: 0,
        },
        'Branch',
      )
    } else {
      addMasterItem(masterKey, {
        id: `${masterKey}-${Date.now()}`,
        name: name.trim(),
        code: code.trim() || name.slice(0, 3).toUpperCase(),
        sku: code.trim() || undefined,
        price: price ? Number(price) : undefined,
        tax: price ? 18 : undefined,
        status: 'Active',
      })
    }
    setName('')
    setCode('')
    setPrice('')
  }

  return (
    <div className="space-y-5">
      <PageHeader title={title} subtitle={`Configure ${title.toLowerCase()} master data used across CRM and reporting.`} />
      <Card className="p-4">
        <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
          <Input label="Name *" value={name} onChange={(e) => setName(e.target.value)} placeholder={`New ${title.slice(0, -1)}`} />
          <Input label={isBranches ? 'Branch Code' : 'Code / SKU'} value={code} onChange={(e) => setCode(e.target.value)} placeholder="e.g. DX-01" />
          <Input label={isBranches ? 'City' : 'Price (optional)'} value={price} onChange={(e) => setPrice(e.target.value)} placeholder={isBranches ? 'Bengaluru' : '0'} />
          <Button type="submit" variant="primary" className="h-9">
            <Plus className="w-4 h-4" /> Add Entry
          </Button>
        </form>
      </Card>
      <Card className="p-4">
        <DataTable
          data={rows}
          exportName={`dilexora-${masterKey}`}
          columns={[
            { id: 'name', label: 'Name', accessor: 'name', render: (r) => <span className="font-semibold">{r.name}</span> },
            { id: 'code', label: isBranches ? 'Code' : 'Code / SKU', accessor: (r) => r.code || r.sku || '—' },
            ...(masterKey === 'products' || masterKey === 'services'
              ? [{ id: 'price', label: 'Base Price', accessor: 'price', align: 'right', render: (r) => formatCurrency(r.price || 0) }]
              : isBranches
                ? [
                    { id: 'city', label: 'City', accessor: 'city' },
                    { id: 'manager', label: 'Manager', accessor: 'manager' },
                    { id: 'headcount', label: 'Team Size', accessor: 'headcount', align: 'right' },
                  ]
                : []),
            { id: 'status', label: 'Status', accessor: (r) => r.status || 'Active', render: (r) => <StatusText value={r.status || 'Active'} /> },
            {
              id: 'actions',
              label: 'Actions',
              sortable: false,
              noExport: true,
              align: 'right',
              render: (r) => (
                <button
                  onClick={() => (isBranches ? deleteItem('branches', r.id, 'Branch') : deleteMasterItem(masterKey, r.id))}
                  className="p-1.5 text-slate-400 hover:text-red-600 rounded-md hover:bg-red-50 dark:hover:bg-red-500/10"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              ),
            },
          ]}
        />
      </Card>
    </div>
  )
}

export function CrmTasksPage({ mode = 'all' }) {
  const { tasks, calls, users, addItem, updateItem, deleteItem } = useApp()
  const [taskModal, setTaskModal] = useState(false)
  const [callModal, setCallModal] = useState(false)
  const [taskForm, setTaskForm] = useState({ title: '', customer: '', assignedTo: 'Ananya Nair', dueDate: new Date().toISOString().split('T')[0], priority: 'Medium', category: 'Follow-up', description: '' })
  const [callForm, setCallForm] = useState({ customer: '', phone: '', outcome: 'Interested', notes: '', nextFollowUp: '', assignedTo: 'Ananya Nair' })

  const visibleTasks = mode === 'mine' ? tasks.filter((t) => t.assignedTo === 'Ananya Nair' || t.assignedTo === 'Dilip Kumar') : tasks

  if (mode === 'calls') {
    return (
      <div className="space-y-5">
        <PageHeader
          title="Call Updates"
          subtitle="Log customer call outcomes, notes, and scheduled follow-ups."
          actions={<Button variant="primary" size="sm" onClick={() => setCallModal(true)}><Plus className="w-3.5 h-3.5" /> Log Call</Button>}
        />
        <Card className="p-4">
          <DataTable
            data={calls}
            exportName="dilexora-call-updates"
            columns={[
              { id: 'date', label: 'Date', accessor: 'date', render: (r) => formatDate(r.date) },
              { id: 'time', label: 'Time', accessor: 'time' },
              { id: 'customer', label: 'Customer', accessor: 'customer', render: (r) => <span className="font-semibold">{r.customer}</span> },
              { id: 'phone', label: 'Phone', accessor: 'phone', render: (r) => <span className="font-mono">{r.phone}</span> },
              { id: 'outcome', label: 'Outcome', accessor: 'outcome', render: (r) => <StatusText value={r.outcome === 'Interested' ? 'Interested' : 'Contacted'} /> },
              { id: 'notes', label: 'Notes', accessor: 'notes' },
              { id: 'nextFollowUp', label: 'Next Follow-up', accessor: 'nextFollowUp', render: (r) => formatDate(r.nextFollowUp) },
              { id: 'assignedTo', label: 'Owner', accessor: 'assignedTo' },
            ]}
          />
        </Card>
        <Modal open={callModal} onClose={() => setCallModal(false)} title="Log Call Update">
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault()
              if (!callForm.customer.trim()) return
              addItem(
                'calls',
                {
                  id: `CL-${Date.now().toString().slice(-4)}`,
                  date: new Date().toISOString().split('T')[0],
                  time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
                  ...callForm,
                },
                'Call update',
              )
              setCallModal(false)
              setCallForm({ customer: '', phone: '', outcome: 'Interested', notes: '', nextFollowUp: '', assignedTo: 'Ananya Nair' })
            }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input label="Customer Name *" value={callForm.customer} onChange={(e) => setCallForm({ ...callForm, customer: e.target.value })} />
              <Input label="Phone Number" value={callForm.phone} onChange={(e) => setCallForm({ ...callForm, phone: e.target.value })} />
              <Select label="Outcome" value={callForm.outcome} options={['Connected', 'Interested', 'Callback Requested', 'No Answer', 'Voicemail']} onChange={(e) => setCallForm({ ...callForm, outcome: e.target.value })} />
              <Select label="Assigned To" value={callForm.assignedTo} options={users.map((u) => u.name)} onChange={(e) => setCallForm({ ...callForm, assignedTo: e.target.value })} />
              <Input label="Next Follow-up" type="date" value={callForm.nextFollowUp} onChange={(e) => setCallForm({ ...callForm, nextFollowUp: e.target.value })} />
            </div>
            <Textarea label="Call Notes" rows={3} value={callForm.notes} onChange={(e) => setCallForm({ ...callForm, notes: e.target.value })} />
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setCallModal(false)}>Cancel</Button>
              <Button type="submit" variant="primary">Save Call Log</Button>
            </div>
          </form>
        </Modal>
      </div>
    )
  }

  if (mode === 'calendar') {
    const grouped = {}
    tasks.forEach((t) => {
      const k = t.dueDate || 'Unscheduled'
      if (!grouped[k]) grouped[k] = []
      grouped[k].push(t)
    })
    return (
      <div className="space-y-5">
        <PageHeader title="Follow-up Calendar" subtitle="Chronological schedule of upcoming reminders and customer commitments." />
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {Object.entries(grouped)
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([date, list]) => (
              <Card key={date} className="p-4">
                <div className="text-xs font-semibold text-orange-600 dark:text-orange-400 pb-2 border-b border-slate-100 dark:border-slate-800 tabular-nums">
                  {formatDate(date)} · {list.length} item(s)
                </div>
                <div className="divide-y divide-slate-100 dark:divide-slate-800 mt-2">
                  {list.map((t) => (
                    <div key={t.id} className="py-2.5 text-xs">
                      <div className="font-semibold text-slate-900 dark:text-white">{t.title}</div>
                      <div className="flex items-center justify-between text-slate-500 mt-0.5">
                        <span>{t.customer || t.assignedTo}</span>
                        <StatusText value={t.status} />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title={mode === 'mine' ? 'My Tasks' : 'Reminders & Tasks'}
        subtitle="Track follow-up deliverables, due dates, overdue alerts, and completion status."
        actions={<Button variant="primary" size="sm" onClick={() => setTaskModal(true)}><Plus className="w-3.5 h-3.5" /> New Task</Button>}
      />
      <Card className="p-4">
        <DataTable
          data={visibleTasks}
          exportName="dilexora-tasks"
          columns={[
            {
              id: 'title',
              label: 'Task',
              accessor: 'title',
              render: (r) => (
                <div>
                  <div className="font-semibold text-slate-900 dark:text-white">{r.title}</div>
                  <div className="text-[11px] text-slate-500">{r.customer} · {r.category}</div>
                </div>
              ),
            },
            { id: 'assignedTo', label: 'Assigned To', accessor: 'assignedTo' },
            { id: 'dueDate', label: 'Due Date', accessor: 'dueDate', render: (r) => formatDate(r.dueDate) },
            { id: 'priority', label: 'Priority', accessor: 'priority', render: (r) => <StatusText value={r.priority} /> },
            { id: 'status', label: 'Status', accessor: 'status', render: (r) => <StatusText value={r.status} /> },
            {
              id: 'actions',
              label: 'Actions',
              sortable: false,
              noExport: true,
              align: 'right',
              render: (r) => (
                <div className="inline-flex items-center gap-1">
                  {r.status !== 'Completed' && (
                    <button
                      onClick={() => updateItem('tasks', r.id, { status: 'Completed' }, 'Task')}
                      className="p-1.5 rounded-md text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-500/10"
                      title="Mark completed"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button
                    onClick={() => deleteItem('tasks', r.id, 'Task')}
                    className="p-1.5 rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10"
                    title="Delete task"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ),
            },
          ]}
        />
      </Card>

      <Modal open={taskModal} onClose={() => setTaskModal(false)} title="Create Task / Reminder">
        <form
          className="space-y-3"
          onSubmit={(e) => {
            e.preventDefault()
            if (!taskForm.title.trim()) return
            addItem('tasks', { id: `TSK-${Date.now().toString().slice(-4)}`, ...taskForm, status: 'Pending' }, 'Task')
            setTaskModal(false)
            setTaskForm({ title: '', customer: '', assignedTo: 'Ananya Nair', dueDate: new Date().toISOString().split('T')[0], priority: 'Medium', category: 'Follow-up', description: '' })
          }}
        >
          <Input label="Task Title *" value={taskForm.title} onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input label="Customer / Account" value={taskForm.customer} onChange={(e) => setTaskForm({ ...taskForm, customer: e.target.value })} />
            <Select label="Assigned To" value={taskForm.assignedTo} options={users.map((u) => u.name)} onChange={(e) => setTaskForm({ ...taskForm, assignedTo: e.target.value })} />
            <Input label="Due Date" type="date" value={taskForm.dueDate} onChange={(e) => setTaskForm({ ...taskForm, dueDate: e.target.value })} />
            <Select label="Priority" value={taskForm.priority} options={['High', 'Medium', 'Low']} onChange={(e) => setTaskForm({ ...taskForm, priority: e.target.value })} />
          </div>
          <Textarea label="Description" rows={2} value={taskForm.description} onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })} />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setTaskModal(false)}>Cancel</Button>
            <Button type="submit" variant="primary">Create Task</Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export function QuotationsPage() {
  const { quotations, masters, addItem, updateItem, notify } = useApp()
  const [open, setOpen] = useState(false)
  const [customer, setCustomer] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [productName, setProductName] = useState(masters.products[0]?.name || '')
  const [qty, setQty] = useState(1)
  const [price, setPrice] = useState(masters.products[0]?.price || 185000)
  const [discount, setDiscount] = useState(0)
  const [tax, setTax] = useState(18)

  const subtotal = Number(qty) * Number(price) - Number(discount)
  const grandTotal = Math.round(subtotal + (subtotal * Number(tax)) / 100)

  const convertToInvoice = (q) => {
    addItem(
      'invoices',
      {
        id: `INV-${Date.now().toString().slice(-5)}`,
        customer: q.companyName || q.customer,
        date: new Date().toISOString().split('T')[0],
        dueDate: new Date(Date.now() + 15 * 86400000).toISOString().split('T')[0],
        amount: q.total,
        paid: 0,
        status: 'Partial',
        branch: 'Bengaluru HQ',
      },
      'Invoice',
    )
    updateItem('quotations', q.id, { status: 'Approved' }, 'Quotation')
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title="Quotations"
        subtitle="Build itemized proposals with taxes and discounts, approve, print, or convert to invoice."
        actions={<Button variant="primary" size="sm" onClick={() => setOpen(true)}><Plus className="w-3.5 h-3.5" /> Create Quotation</Button>}
      />
      <Card className="p-4">
        <DataTable
          data={quotations}
          exportName="dilexora-quotations"
          columns={[
            { id: 'id', label: 'Quote ID', accessor: 'id', render: (r) => <span className="font-mono font-semibold">{r.id}</span> },
            { id: 'customer', label: 'Customer', accessor: 'customer', render: (r) => <div><div className="font-semibold">{r.customer}</div><div className="text-[11px] text-slate-500">{r.companyName}</div></div> },
            { id: 'date', label: 'Date', accessor: 'date', render: (r) => formatDate(r.date) },
            { id: 'validUntil', label: 'Valid Until', accessor: 'validUntil', render: (r) => formatDate(r.validUntil) },
            { id: 'total', label: 'Total (incl. tax)', accessor: 'total', align: 'right', render: (r) => <span className="font-mono font-semibold">{formatCurrency(r.total)}</span> },
            { id: 'status', label: 'Status', accessor: 'status', render: (r) => <StatusText value={r.status} /> },
            {
              id: 'actions',
              label: 'Actions',
              sortable: false,
              noExport: true,
              align: 'right',
              render: (r) => (
                <div className="inline-flex items-center gap-1.5">
                  <Button variant="outline" size="xs" onClick={() => notify(`Preparing printable summary for ${r.id}`, 'info')}>
                    <Printer className="w-3 h-3" /> PDF
                  </Button>
                  {r.status !== 'Approved' && (
                    <Button variant="success" size="xs" onClick={() => convertToInvoice(r)}>
                      Convert to Invoice
                    </Button>
                  )}
                </div>
              ),
            },
          ]}
        />
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="Create Quotation">
        <form
          className="space-y-3"
          onSubmit={(e) => {
            e.preventDefault()
            if (!customer.trim()) return
            addItem(
              'quotations',
              {
                id: `QT-${Date.now().toString().slice(-4)}`,
                customer: customer.trim(),
                companyName: companyName.trim() || customer.trim(),
                date: new Date().toISOString().split('T')[0],
                validUntil: new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0],
                items: [{ name: productName, qty: Number(qty), price: Number(price), discount: Number(discount), tax: Number(tax) }],
                total: grandTotal,
                status: 'Pending',
                assignedTo: 'Dilip Kumar',
              },
              'Quotation',
            )
            setOpen(false)
          }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input label="Customer Name *" value={customer} onChange={(e) => setCustomer(e.target.value)} />
            <Input label="Company Name" value={companyName} onChange={(e) => setCompanyName(e.target.value)} />
            <Select
              label="Product / Service"
              value={productName}
              options={masters.products.map((p) => p.name)}
              onChange={(e) => {
                setProductName(e.target.value)
                const match = masters.products.find((p) => p.name === e.target.value)
                if (match) setPrice(match.price)
              }}
            />
            <Input label="Quantity" type="number" min="1" value={qty} onChange={(e) => setQty(e.target.value)} />
            <Input label="Unit Price (INR)" type="number" value={price} onChange={(e) => setPrice(e.target.value)} />
            <Input label="Discount (INR)" type="number" value={discount} onChange={(e) => setDiscount(e.target.value)} />
            <Input label="Tax (%)" type="number" value={tax} onChange={(e) => setTax(e.target.value)} />
          </div>
          <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between text-sm">
            <span className="text-slate-600 dark:text-slate-300">Grand Total (incl. tax)</span>
            <span className="font-mono font-bold tabular-nums text-slate-900 dark:text-white">{formatCurrency(grandTotal)}</span>
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary">Save Quotation</Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export function CrmWorkflowPage({ type }) {
  const {
    dayClosings,
    priceRequests,
    cstAllocations,
    productionApprovals,
    leads,
    addItem,
    updateItem,
    notify,
  } = useApp()
  const [modalOpen, setModalOpen] = useState(false)
  const [formVal, setFormVal] = useState({ a: '', b: '', c: '', d: '' })

  if (type === 'day-closing' || type === 'cst-day-closing') {
    return (
      <div className="space-y-5">
        <PageHeader
          title={type === 'cst-day-closing' ? 'CST Day Closing' : 'Day Closing Reports'}
          subtitle="End-of-day sales and follow-up summary with manager review and approval."
          actions={<Button variant="primary" size="sm" onClick={() => setModalOpen(true)}><Plus className="w-3.5 h-3.5" /> Submit Report</Button>}
        />
        <Card className="p-4">
          <DataTable
            data={dayClosings}
            exportName={`dilexora-${type}`}
            columns={[
              { id: 'date', label: 'Date', accessor: 'date', render: (r) => formatDate(r.date) },
              { id: 'employee', label: 'Employee', accessor: 'employee', render: (r) => <span className="font-semibold">{r.employee}</span> },
              { id: 'branch', label: 'Branch', accessor: 'branch' },
              { id: 'callsCompleted', label: 'Calls', accessor: 'callsCompleted', align: 'right' },
              { id: 'followUpsCompleted', label: 'Follow-ups', accessor: 'followUpsCompleted', align: 'right' },
              { id: 'newLeads', label: 'New Leads', accessor: 'newLeads', align: 'right' },
              { id: 'convertedDeals', label: 'Converted', accessor: 'convertedDeals', align: 'right' },
              { id: 'collectionAmount', label: 'Collection', accessor: 'collectionAmount', align: 'right', render: (r) => formatCurrency(r.collectionAmount) },
              { id: 'status', label: 'Status', accessor: 'status', render: (r) => <StatusText value={r.status} /> },
              {
                id: 'actions',
                label: 'Review',
                sortable: false,
                noExport: true,
                align: 'right',
                render: (r) =>
                  r.status === 'Pending' ? (
                    <div className="inline-flex gap-1">
                      <Button variant="success" size="xs" onClick={() => updateItem('dayClosings', r.id, { status: 'Approved' }, 'Day Closing')}>Approve</Button>
                      <Button variant="outline" size="xs" onClick={() => updateItem('dayClosings', r.id, { status: 'Rejected' }, 'Day Closing')}>Reject</Button>
                    </div>
                  ) : (
                    <span className="text-[11px] text-slate-400">Reviewed</span>
                  ),
              },
            ]}
          />
        </Card>
        <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Submit Day Closing Report">
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault()
              addItem(
                'dayClosings',
                {
                  id: `DC-${Date.now().toString().slice(-4)}`,
                  employee: 'Dilip Kumar',
                  branch: 'Bengaluru HQ',
                  date: new Date().toISOString().split('T')[0],
                  leadsAssigned: 10,
                  callsCompleted: Number(formVal.a || 0),
                  followUpsCompleted: Number(formVal.b || 0),
                  newLeads: Number(formVal.c || 0),
                  quotations: 1,
                  convertedDeals: 0,
                  collectionAmount: 0,
                  pendingTasks: 2,
                  remarks: formVal.d,
                  status: 'Pending',
                },
                'Day Closing',
              )
              setModalOpen(false)
            }}
          >
            <div className="grid grid-cols-3 gap-3">
              <Input label="Calls Completed" type="number" onChange={(e) => setFormVal({ ...formVal, a: e.target.value })} />
              <Input label="Follow-ups Done" type="number" onChange={(e) => setFormVal({ ...formVal, b: e.target.value })} />
              <Input label="New Leads" type="number" onChange={(e) => setFormVal({ ...formVal, c: e.target.value })} />
            </div>
            <Textarea label="Daily Remarks" rows={3} onChange={(e) => setFormVal({ ...formVal, d: e.target.value })} />
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
              <Button type="submit" variant="primary">Submit Report</Button>
            </div>
          </form>
        </Modal>
      </div>
    )
  }

  if (type === 'price-requests') {
    return (
      <div className="space-y-5">
        <PageHeader title="Price Requests" subtitle="Discount exception workflow with approver history and audit trail." />
        <Card className="p-4">
          <DataTable
            data={priceRequests}
            exportName="dilexora-price-requests"
            columns={[
              { id: 'id', label: 'ID', accessor: 'id', render: (r) => <span className="font-mono">{r.id}</span> },
              { id: 'customer', label: 'Customer', accessor: 'customer', render: (r) => <span className="font-semibold">{r.customer}</span> },
              { id: 'product', label: 'Product', accessor: 'product' },
              { id: 'currentPrice', label: 'Current Price', accessor: 'currentPrice', align: 'right', render: (r) => formatCurrency(r.currentPrice) },
              { id: 'requestedPrice', label: 'Requested', accessor: 'requestedPrice', align: 'right', render: (r) => formatCurrency(r.requestedPrice) },
              { id: 'discountPct', label: 'Discount %', accessor: 'discountPct', align: 'right', render: (r) => `${r.discountPct}%` },
              { id: 'status', label: 'Status', accessor: 'status', render: (r) => <StatusText value={r.status} /> },
              {
                id: 'actions',
                label: 'Decision',
                sortable: false,
                noExport: true,
                align: 'right',
                render: (r) =>
                  r.status === 'Pending' ? (
                    <div className="inline-flex gap-1">
                      <Button variant="success" size="xs" onClick={() => updateItem('priceRequests', r.id, { status: 'Approved' }, 'Price Request')}>Approve</Button>
                      <Button variant="outline" size="xs" onClick={() => updateItem('priceRequests', r.id, { status: 'Rejected' }, 'Price Request')}>Reject</Button>
                    </div>
                  ) : <span className="text-[11px] text-slate-400">Closed</span>,
              },
            ]}
          />
        </Card>
      </div>
    )
  }

  if (type === 'cst-allocation' || type === 'ovp') {
    return (
      <div className="space-y-5">
        <PageHeader
          title={type === 'ovp' ? 'OVP Operations & Verification' : 'CST Allocation'}
          subtitle={type === 'ovp' ? 'Configurable operations verification pipeline across accounts.' : 'Allocate accounts to customer success managers and track target completion.'}
        />
        <Card className="p-4">
          <DataTable
            data={cstAllocations}
            columns={[
              { id: 'id', label: 'ID', accessor: 'id', render: (r) => <span className="font-mono">{r.id}</span> },
              { id: 'account', label: 'Account', accessor: 'account', render: (r) => <span className="font-semibold">{r.account}</span> },
              { id: 'manager', label: 'Assigned Manager', accessor: 'manager' },
              { id: 'branch', label: 'Branch', accessor: 'branch' },
              { id: 'allocated', label: 'Allocated / Target', accessor: 'allocated', align: 'right', render: (r) => `${r.allocated} / ${r.targetRecords}` },
              {
                id: 'completed',
                label: 'Completion',
                accessor: 'completed',
                render: (r) => {
                  const pct = Math.round((r.completed / Math.max(r.targetRecords, 1)) * 100)
                  return (
                    <div className="flex items-center gap-2 min-w-[120px]">
                      <div className="flex-1 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div className="h-full bg-orange-500 rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="font-mono text-[11px] tabular-nums">{pct}%</span>
                    </div>
                  )
                },
              },
              { id: 'status', label: 'Status', accessor: 'status', render: (r) => <StatusText value={r.status} /> },
            ]}
          />
        </Card>
      </div>
    )
  }

  if (type === 'production-approvals') {
    return (
      <div className="space-y-5">
        <PageHeader title="Production Approvals" subtitle="Review and approve implementation and custom engineering handoffs." />
        <Card className="p-4">
          <DataTable
            data={productionApprovals}
            columns={[
              { id: 'id', label: 'ID', accessor: 'id', render: (r) => <span className="font-mono">{r.id}</span> },
              { id: 'request', label: 'Request', accessor: 'request', render: (r) => <span className="font-semibold">{r.request}</span> },
              { id: 'team', label: 'Production Team', accessor: 'team' },
              { id: 'requestedBy', label: 'Requested By', accessor: 'requestedBy' },
              { id: 'date', label: 'Date', accessor: 'date', render: (r) => formatDate(r.date) },
              { id: 'remarks', label: 'Remarks', accessor: 'remarks' },
              { id: 'status', label: 'Status', accessor: 'status', render: (r) => <StatusText value={r.status} /> },
              {
                id: 'actions',
                label: 'Action',
                sortable: false,
                noExport: true,
                align: 'right',
                render: (r) =>
                  r.status === 'Pending' ? (
                    <Button variant="success" size="xs" onClick={() => updateItem('productionApprovals', r.id, { status: 'Approved' }, 'Approval')}>
                      Approve
                    </Button>
                  ) : <span className="text-[11px] text-slate-400">Approved</span>,
              },
            ]}
          />
        </Card>
      </div>
    )
  }

  if (type === 'reports') {
    const byBranch = {}
    leads.forEach((l) => {
      if (!byBranch[l.branch]) byBranch[l.branch] = { branch: l.branch, leads: 0, valueL: 0 }
      byBranch[l.branch].leads += 1
      byBranch[l.branch].valueL += Number(l.dealValue || 0) / 100000
    })
    const chartData = Object.values(byBranch).map((r) => ({ ...r, valueL: Number(r.valueL.toFixed(2)) }))
    return (
      <div className="space-y-5">
        <PageHeader title="CRM Reports & Analytics" subtitle="Consolidated branch pipeline and revenue performance derived from live CRM data." />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-4">
            <div className="text-xs text-slate-500">Total Pipeline Value</div>
            <div className="text-2xl font-bold font-mono tabular-nums mt-1">{formatCompactCurrency(leads.reduce((s, l) => s + l.dealValue, 0))}</div>
          </Card>
          <Card className="p-4">
            <div className="text-xs text-slate-500">Collected Revenue</div>
            <div className="text-2xl font-bold font-mono tabular-nums mt-1 text-emerald-600">{formatCompactCurrency(leads.reduce((s, l) => s + l.collectedAmount, 0))}</div>
          </Card>
          <Card className="p-4">
            <div className="text-xs text-slate-500">Avg Deal Size</div>
            <div className="text-2xl font-bold font-mono tabular-nums mt-1">{formatCompactCurrency(leads.reduce((s, l) => s + l.dealValue, 0) / Math.max(leads.length, 1))}</div>
          </Card>
        </div>
        <Card className="p-4">
          <h3 className="text-sm font-semibold mb-3">Pipeline Value by Branch (₹L)</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b820" />
                <XAxis dataKey="branch" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="valueL" name="Deal Value (₹L)" fill="#EA580C" radius={[4, 4, 0, 0]} maxBarSize={48} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <PageHeader title="CRM Settings" subtitle="Configure lead auto-assignment, duplicate checks, quotation prefix, and follow-up SLA." />
      <Card className="p-5 max-w-2xl space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input label="Lead ID Prefix" defaultValue="LD-" />
          <Input label="Quotation Prefix" defaultValue="QT-" />
          <Input label="Default Tax Rate (%)" type="number" defaultValue="18" />
          <Select label="Auto-Assign Mode" options={['Round Robin by Branch', 'Manual Assignment', 'Territory Owner']} />
        </div>
        <Button variant="primary" onClick={() => notify('CRM settings saved locally')}>Save CRM Settings</Button>
      </Card>
    </div>
  )
}
