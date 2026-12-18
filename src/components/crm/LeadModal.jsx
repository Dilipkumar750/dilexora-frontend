import { useEffect, useState } from 'react'
import { Building2, Mail, MapPin, Phone, Plus, Trash2, User } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { LEAD_PRIORITIES, LEAD_SOURCES, LEAD_STAGES } from '../../data/mockData'
import { formatCurrency, formatDate } from '../../utils/cn'
import { Button, Drawer, Input, Modal, Select, StatusText, Textarea } from '../ui/Primitives'

const EMPTY_LEAD = {
  name: '',
  companyName: '',
  mobile: '',
  altMobile: '',
  email: '',
  address: '',
  city: '',
  state: '',
  source: 'Website Form',
  category: 'Enterprise SaaS',
  priority: 'Medium',
  stage: 'New',
  dealValue: '',
  collectedAmount: '',
  assignedTo: 'Ananya Nair',
  branch: 'Bengaluru HQ',
  nextFollowUp: '',
  notes: '',
  products: [],
}

export function LeadModal({ open, onClose, lead = null }) {
  const { addLead, updateLead, users, branches, masters } = useApp()
  const [form, setForm] = useState(EMPTY_LEAD)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (lead) {
      setForm({ ...EMPTY_LEAD, ...lead })
    } else {
      setForm(EMPTY_LEAD)
    }
    setErrors({})
  }, [lead, open])

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErr = {}
    if (!form.name.trim()) nextErr.name = 'Customer name is required'
    if (!form.mobile.trim()) nextErr.mobile = 'Mobile number is required'
    if (Object.keys(nextErr).length > 0) {
      setErrors(nextErr)
      return
    }
    if (lead) {
      updateLead(lead.id, {
        ...form,
        dealValue: Number(form.dealValue || 0),
        collectedAmount: Number(form.collectedAmount || 0),
      })
    } else {
      addLead({
        ...form,
        dealValue: Number(form.dealValue || 0),
        collectedAmount: Number(form.collectedAmount || 0),
      })
    }
    onClose()
  }

  const addProductRow = () => {
    const first = masters.products[0]
    setForm((f) => ({
      ...f,
      products: [
        ...(f.products || []),
        {
          id: `lp-${Date.now()}`,
          name: first?.name || 'Dilexora CRM Suite',
          qty: 1,
          price: first?.price || 185000,
          discount: 0,
          tax: 18,
          status: 'Interested',
        },
      ],
    }))
  }

  const removeProductRow = (id) => {
    setForm((f) => ({ ...f, products: f.products.filter((p) => p.id !== id) }))
  }

  const branchNames = branches.map((b) => b.name)
  const userNames = users.map((u) => u.name)

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={lead ? `Edit Lead · ${lead.id}` : 'Add New Lead'}
      subtitle="Capture customer details, pipeline stage, assigned owner, and deal value."
      maxWidth="max-w-3xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <Input
            label="Customer Name *"
            value={form.name}
            error={errors.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g. Aarav Patel"
          />
          <Input
            label="Company Name"
            value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            placeholder="e.g. Meridian Logistics"
          />
          <Input
            label="Mobile Number *"
            value={form.mobile}
            error={errors.mobile}
            onChange={(e) => setForm({ ...form, mobile: e.target.value })}
            placeholder="98XXXXXXXX"
          />
          <Input
            label="Alternative Mobile"
            value={form.altMobile}
            onChange={(e) => setForm({ ...form, altMobile: e.target.value })}
            placeholder="Optional"
          />
          <Input
            label="Email Address"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="contact@company.com"
          />
          <Input
            label="City"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            placeholder="Bengaluru"
          />
          <Input
            label="State"
            value={form.state}
            onChange={(e) => setForm({ ...form, state: e.target.value })}
            placeholder="Karnataka"
          />
          <Select
            label="Lead Source"
            value={form.source}
            options={LEAD_SOURCES}
            onChange={(e) => setForm({ ...form, source: e.target.value })}
          />
          <Select
            label="Lead Category"
            value={form.category}
            options={masters.categories.map((c) => c.name)}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />
          <Select
            label="Priority"
            value={form.priority}
            options={LEAD_PRIORITIES}
            onChange={(e) => setForm({ ...form, priority: e.target.value })}
          />
          <Select
            label="Lead Stage"
            value={form.stage}
            options={LEAD_STAGES}
            onChange={(e) => setForm({ ...form, stage: e.target.value })}
          />
          <Input
            label="Deal Value (INR)"
            type="number"
            value={form.dealValue}
            onChange={(e) => setForm({ ...form, dealValue: e.target.value })}
            placeholder="250000"
          />
          <Input
            label="Collected Amount (INR)"
            type="number"
            value={form.collectedAmount}
            onChange={(e) => setForm({ ...form, collectedAmount: e.target.value })}
            placeholder="0"
          />
          <Select
            label="Assigned Employee"
            value={form.assignedTo}
            options={userNames}
            onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}
          />
          <Select
            label="Assigned Branch"
            value={form.branch}
            options={branchNames}
            onChange={(e) => setForm({ ...form, branch: e.target.value })}
          />
          <Input
            label="Next Follow-up Date"
            type="date"
            value={form.nextFollowUp}
            onChange={(e) => setForm({ ...form, nextFollowUp: e.target.value })}
          />
          <div className="sm:col-span-2">
            <Input
              label="Street Address"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder="Office building, area"
            />
          </div>
        </div>

        {/* Interested Products */}
        <div className="border-t border-slate-200 dark:border-slate-800 pt-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Lead Products / Services ({form.products?.length || 0})
            </span>
            <Button type="button" variant="outline" size="xs" onClick={addProductRow}>
              <Plus className="w-3 h-3" />
              Add Product
            </Button>
          </div>
          {form.products && form.products.length > 0 && (
            <div className="space-y-2">
              {form.products.map((p, idx) => (
                <div key={p.id} className="grid grid-cols-12 gap-2 items-end">
                  <div className="col-span-5">
                    <Select
                      label={idx === 0 ? 'Product' : undefined}
                      value={p.name}
                      options={[...masters.products.map((m) => m.name), ...masters.services.map((s) => s.name)]}
                      onChange={(e) => {
                        const updated = [...form.products]
                        updated[idx] = { ...p, name: e.target.value }
                        setForm({ ...form, products: updated })
                      }}
                    />
                  </div>
                  <div className="col-span-2">
                    <Input
                      label={idx === 0 ? 'Qty' : undefined}
                      type="number"
                      min="1"
                      value={p.qty}
                      onChange={(e) => {
                        const updated = [...form.products]
                        updated[idx] = { ...p, qty: Number(e.target.value || 1) }
                        setForm({ ...form, products: updated })
                      }}
                    />
                  </div>
                  <div className="col-span-3">
                    <Input
                      label={idx === 0 ? 'Unit Price' : undefined}
                      type="number"
                      value={p.price}
                      onChange={(e) => {
                        const updated = [...form.products]
                        updated[idx] = { ...p, price: Number(e.target.value || 0) }
                        setForm({ ...form, products: updated })
                      }}
                    />
                  </div>
                  <div className="col-span-2 flex justify-end pb-1">
                    <button
                      type="button"
                      onClick={() => removeProductRow(p.id)}
                      className="p-2 text-slate-400 hover:text-red-600 rounded-md hover:bg-red-50 dark:hover:bg-red-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <Textarea
          label="Notes"
          rows={3}
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          placeholder="Call summary, requirements, or special commercial terms..."
        />

        <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            {lead ? 'Save Changes' : 'Create Lead'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}

export function LeadDetailDrawer({ lead, onClose, onEdit }) {
  const { calls, tasks, quotations, updateLead } = useApp()
  const [tab, setTab] = useState('overview')
  const [noteInput, setNoteInput] = useState('')

  if (!lead) return null

  const leadCalls = calls.filter((c) => c.customer === lead.name || c.phone === lead.mobile)
  const leadTasks = tasks.filter((t) => t.leadId === lead.id || t.customer === lead.name)
  const leadQuotes = quotations.filter((q) => q.leadId === lead.id || q.customer === lead.name)

  const handleAddNote = () => {
    if (!noteInput.trim()) return
    const nextNotes = `${lead.notes ? `${lead.notes}\n` : ''}[${new Date().toLocaleDateString('en-IN')}] ${noteInput.trim()}`
    updateLead(lead.id, { notes: nextNotes })
    setNoteInput('')
  }

  return (
    <Drawer
      open={!!lead}
      onClose={onClose}
      title={lead.name}
      subtitle={`${lead.id} · ${lead.companyName || 'Individual'} · ${lead.branch}`}
    >
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Deal Value</div>
            <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
              {formatCurrency(lead.dealValue)}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
              Collected {formatCurrency(lead.collectedAmount)} · Stage:{' '}
              <StatusText value={lead.stage} />
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={() => onEdit(lead)}>
            Edit Lead
          </Button>
        </div>

        {/* Interactive Tabs */}
        <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-x-auto">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'products', label: `Products (${lead.products?.length || 0})` },
            { id: 'activity', label: `Activity (${leadCalls.length + leadTasks.length})` },
            { id: 'quotes', label: `Quotes (${leadQuotes.length})` },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors ${
                tab === t.id
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'overview' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span className="font-mono">{lead.mobile}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300 min-w-0">
                <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span className="truncate">{lead.email || '—'}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>{lead.companyName || '—'}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <User className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>{lead.assignedTo}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300 col-span-2">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>{[lead.address, lead.city, lead.state].filter(Boolean).join(', ') || '—'}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 py-3 border-y border-slate-200 dark:border-slate-800 text-xs">
              <div>
                <div className="text-slate-400">Source</div>
                <div className="font-medium text-slate-800 dark:text-slate-100 mt-0.5">{lead.source}</div>
              </div>
              <div>
                <div className="text-slate-400">Priority</div>
                <div className="mt-0.5"><StatusText value={lead.priority} /></div>
              </div>
              <div>
                <div className="text-slate-400">Category</div>
                <div className="font-medium text-slate-800 dark:text-slate-100 mt-0.5">{lead.category}</div>
              </div>
              <div>
                <div className="text-slate-400">Created</div>
                <div className="font-medium text-slate-800 dark:text-slate-100 mt-0.5 tabular-nums">{formatDate(lead.createdDate)}</div>
              </div>
              <div>
                <div className="text-slate-400">Next Follow-up</div>
                <div className="font-medium text-slate-800 dark:text-slate-100 mt-0.5 tabular-nums">{formatDate(lead.nextFollowUp)}</div>
              </div>
              <div>
                <div className="text-slate-400">Branch</div>
                <div className="font-medium text-slate-800 dark:text-slate-100 mt-0.5">{lead.branch}</div>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-slate-900 dark:text-white mb-2">Internal Notes</h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 whitespace-pre-line bg-slate-50 dark:bg-slate-800/60 p-3 rounded-lg">
                {lead.notes || 'No notes recorded yet.'}
              </p>
              <div className="flex gap-2 mt-2">
                <input
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder="Add a quick note..."
                  className="flex-1 h-9 px-3 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-orange-500/30"
                />
                <Button size="sm" onClick={handleAddNote}>
                  Add Note
                </Button>
              </div>
            </div>
          </div>
        )}

        {tab === 'products' && (
          <div className="space-y-2">
            {(lead.products || []).length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center">No products linked to this lead yet.</p>
            ) : (
              lead.products.map((p) => (
                <div key={p.id} className="flex items-center justify-between py-2.5 border-b border-slate-100 dark:border-slate-800 text-xs">
                  <div>
                    <div className="font-semibold text-slate-800 dark:text-slate-100">{p.name}</div>
                    <div className="text-slate-500 dark:text-slate-400">
                      Qty {p.qty} · Unit {formatCurrency(p.price)} · Tax {p.tax}%
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono font-semibold tabular-nums text-slate-900 dark:text-white">
                      {formatCurrency(p.qty * p.price - (p.discount || 0))}
                    </div>
                    <StatusText value={p.status || 'Interested'} />
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {tab === 'activity' && (
          <div className="space-y-4 text-xs">
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Call Updates</h4>
              {leadCalls.length === 0 ? (
                <p className="text-slate-500">No calls logged for this lead.</p>
              ) : (
                <div className="space-y-2">
                  {leadCalls.map((c) => (
                    <div key={c.id} className="pb-2 border-b border-slate-100 dark:border-slate-800">
                      <div className="flex justify-between">
                        <span className="font-semibold text-slate-800 dark:text-slate-100">{c.outcome}</span>
                        <span className="text-slate-400 tabular-nums">{formatDate(c.date)} · {c.time}</span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-300 mt-0.5">{c.notes}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Follow-up Tasks</h4>
              {leadTasks.length === 0 ? (
                <p className="text-slate-500">No tasks linked.</p>
              ) : (
                <div className="space-y-2">
                  {leadTasks.map((t) => (
                    <div key={t.id} className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                      <div>
                        <div className="font-medium text-slate-800 dark:text-slate-100">{t.title}</div>
                        <div className="text-slate-400 tabular-nums">Due {formatDate(t.dueDate)} · {t.assignedTo}</div>
                      </div>
                      <StatusText value={t.status} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {tab === 'quotes' && (
          <div className="space-y-2 text-xs">
            {leadQuotes.length === 0 ? (
              <p className="text-slate-500 py-6 text-center">No quotations generated for this lead.</p>
            ) : (
              leadQuotes.map((q) => (
                <div key={q.id} className="flex items-center justify-between py-2.5 border-b border-slate-100 dark:border-slate-800">
                  <div>
                    <div className="font-mono font-semibold text-slate-800 dark:text-slate-100">{q.id}</div>
                    <div className="text-slate-400 tabular-nums">{formatDate(q.date)} · Valid till {formatDate(q.validUntil)}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono font-semibold tabular-nums text-slate-900 dark:text-white">{formatCurrency(q.total)}</div>
                    <StatusText value={q.status} />
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </Drawer>
  )
}
