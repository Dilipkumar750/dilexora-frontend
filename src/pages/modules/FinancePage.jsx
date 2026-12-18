import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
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

export default function FinancePage({ view = 'dashboard' }) {
  const { invoices, expenses, vendors, branches, addItem, updateItem } = useApp()
  const [modalOpen, setModalOpen] = useState(false)
  const [invForm, setInvForm] = useState({ customer: '', amount: '', branch: 'Bengaluru HQ' })

  const totalBilled = invoices.reduce((s, i) => s + Number(i.amount || 0), 0)
  const totalCollected = invoices.reduce((s, i) => s + Number(i.paid || 0), 0)
  const totalExpenses = expenses.reduce((s, e) => s + Number(e.amount || 0), 0)
  const outstanding = Math.max(0, totalBilled - totalCollected)

  const chartData = [
    { name: 'Billed', amountL: Number((totalBilled / 100000).toFixed(2)) },
    { name: 'Collected', amountL: Number((totalCollected / 100000).toFixed(2)) },
    { name: 'Outstanding', amountL: Number((outstanding / 100000).toFixed(2)) },
    { name: 'Expenses', amountL: Number((totalExpenses / 100000).toFixed(2)) },
  ]

  return (
    <div className="space-y-5">
      <PageHeader
        title={view === 'dashboard' ? 'Finance Dashboard' : `Finance · ${view}`}
        subtitle="Manage customer invoices, collections, expenses, vendors, and financial health."
        actions={<Button variant="primary" size="sm" onClick={() => setModalOpen(true)}><Plus className="w-3.5 h-3.5" /> New Invoice</Button>}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4"><div className="text-xs text-slate-500">Total Billed</div><div className="text-2xl font-bold font-mono tabular-nums mt-1">{formatCompactCurrency(totalBilled)}</div></Card>
        <Card className="p-4"><div className="text-xs text-slate-500">Collected</div><div className="text-2xl font-bold font-mono tabular-nums mt-1 text-emerald-600">{formatCompactCurrency(totalCollected)}</div></Card>
        <Card className="p-4"><div className="text-xs text-slate-500">Outstanding</div><div className="text-2xl font-bold font-mono tabular-nums mt-1 text-red-600">{formatCompactCurrency(outstanding)}</div></Card>
        <Card className="p-4"><div className="text-xs text-slate-500">Total Expenses</div><div className="text-2xl font-bold font-mono tabular-nums mt-1 text-amber-600">{formatCompactCurrency(totalExpenses)}</div></Card>
      </div>

      {view === 'dashboard' && (
        <Card className="p-4">
          <h2 className="text-sm font-semibold mb-3">Revenue & Expense Summary (₹L)</h2>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b820" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="amountL" name="Amount (₹L)" fill="#2563EB" radius={[4, 4, 0, 0]} maxBarSize={56} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      )}

      {(view === 'expenses' || view === 'purchases') ? (
        <Card className="p-4">
          <DataTable
            data={expenses}
            exportName="dilexora-expenses"
            columns={[
              { id: 'id', label: 'Ref', accessor: 'id', render: (r) => <span className="font-mono">{r.id}</span> },
              { id: 'category', label: 'Category', accessor: 'category', render: (r) => <span className="font-semibold">{r.category}</span> },
              { id: 'vendor', label: 'Vendor', accessor: 'vendor' },
              { id: 'branch', label: 'Branch', accessor: 'branch' },
              { id: 'date', label: 'Date', accessor: 'date', render: (r) => formatDate(r.date) },
              { id: 'amount', label: 'Amount', accessor: 'amount', align: 'right', render: (r) => formatCurrency(r.amount) },
              { id: 'status', label: 'Status', accessor: 'status', render: (r) => <StatusText value={r.status} /> },
            ]}
          />
        </Card>
      ) : view === 'vendors' ? (
        <Card className="p-4">
          <DataTable
            data={vendors}
            exportName="dilexora-vendors"
            columns={[
              { id: 'name', label: 'Vendor', accessor: 'name', render: (r) => <span className="font-semibold">{r.name}</span> },
              { id: 'category', label: 'Category', accessor: 'category' },
              { id: 'contact', label: 'Billing Contact', accessor: 'contact' },
              { id: 'totalSpend', label: 'Total Spend', accessor: 'totalSpend', align: 'right', render: (r) => formatCurrency(r.totalSpend) },
              { id: 'status', label: 'Status', accessor: 'status', render: (r) => <StatusText value={r.status} /> },
            ]}
          />
        </Card>
      ) : (
        <Card className="p-4">
          <DataTable
            data={invoices}
            exportName="dilexora-invoices"
            columns={[
              { id: 'id', label: 'Invoice #', accessor: 'id', render: (r) => <span className="font-mono font-semibold">{r.id}</span> },
              { id: 'customer', label: 'Customer', accessor: 'customer', render: (r) => <span className="font-semibold">{r.customer}</span> },
              { id: 'branch', label: 'Branch', accessor: 'branch' },
              { id: 'date', label: 'Issued', accessor: 'date', render: (r) => formatDate(r.date) },
              { id: 'dueDate', label: 'Due', accessor: 'dueDate', render: (r) => formatDate(r.dueDate) },
              { id: 'amount', label: 'Total', accessor: 'amount', align: 'right', render: (r) => formatCurrency(r.amount) },
              { id: 'paid', label: 'Paid', accessor: 'paid', align: 'right', render: (r) => <span className="text-emerald-600 dark:text-emerald-400 font-mono">{formatCurrency(r.paid)}</span> },
              { id: 'status', label: 'Status', accessor: 'status', render: (r) => <StatusText value={r.status} /> },
              {
                id: 'actions',
                label: 'Action',
                sortable: false,
                noExport: true,
                align: 'right',
                render: (r) =>
                  r.status !== 'Paid' ? (
                    <Button variant="success" size="xs" onClick={() => updateItem('invoices', r.id, { paid: r.amount, status: 'Paid' }, 'Invoice')}>
                      Mark Paid
                    </Button>
                  ) : <span className="text-[11px] text-slate-400">Settled</span>,
              },
            ]}
          />
        </Card>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Create Customer Invoice">
        <form
          className="space-y-3"
          onSubmit={(e) => {
            e.preventDefault()
            if (!invForm.customer.trim() || !invForm.amount) return
            addItem(
              'invoices',
              {
                id: `INV-2026-0${invoices.length + 1}`,
                customer: invForm.customer.trim(),
                branch: invForm.branch,
                date: new Date().toISOString().split('T')[0],
                dueDate: new Date(Date.now() + 15 * 86400000).toISOString().split('T')[0],
                amount: Number(invForm.amount),
                paid: 0,
                status: 'Partial',
              },
              'Invoice',
            )
            setModalOpen(false)
            setInvForm({ customer: '', amount: '', branch: 'Bengaluru HQ' })
          }}
        >
          <Input label="Customer Name *" value={invForm.customer} onChange={(e) => setInvForm({ ...invForm, customer: e.target.value })} />
          <Input label="Invoice Amount (INR) *" type="number" value={invForm.amount} onChange={(e) => setInvForm({ ...invForm, amount: e.target.value })} />
          <Select label="Branch" value={invForm.branch} options={branches.map((b) => b.name)} onChange={(e) => setInvForm({ ...invForm, branch: e.target.value })} />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary">Create Invoice</Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
