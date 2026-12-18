import { useMemo, useState } from 'react'
import { Edit3, Eye, GitMerge, Plus, Trash2, Upload } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { LEAD_STAGES } from '../../data/mockData'
import { cn, formatCompactCurrency, formatCurrency, formatDate } from '../../utils/cn'
import {
  Button,
  Card,
  ConfirmDialog,
  DataTable,
  EmptyState,
  PageHeader,
  Select,
  StatusText,
} from '../../components/ui/Primitives'
import { LeadDetailDrawer, LeadModal } from '../../components/crm/LeadModal'

export default function LeadsPage({ view = 'all' }) {
  const { leads, updateLead, deleteLead, mergeLeads, notify } = useApp()
  const [modalOpen, setModalOpen] = useState(view === 'add')
  const [editingLead, setEditingLead] = useState(null)
  const [viewingLead, setViewingLead] = useState(null)
  const [deletingLead, setDeletingLead] = useState(null)
  const [stageFilter, setStageFilter] = useState('All')
  const [draggedLeadId, setDraggedLeadId] = useState(null)

  const filteredLeads = useMemo(() => {
    if (stageFilter === 'All') return leads
    return leads.filter((l) => l.stage === stageFilter)
  }, [leads, stageFilter])

  // Flatten Lead Products
  const allProducts = useMemo(() => {
    const rows = []
    leads.forEach((l) => {
      ;(l.products || []).forEach((p) => {
        const net = (p.qty || 1) * (p.price || 0) - (p.discount || 0)
        const total = net + (net * (p.tax || 18)) / 100
        rows.push({
          id: `${l.id}-${p.id}`,
          leadId: l.id,
          leadName: l.name,
          branch: l.branch,
          product: p.name,
          qty: p.qty || 1,
          price: p.price || 0,
          discount: p.discount || 0,
          tax: p.tax || 18,
          total,
          status: p.status || (l.stage === 'Converted' ? 'Converted' : 'Interested'),
          leadStage: l.stage,
        })
      })
    })
    return rows
  }, [leads])

  // Duplicate detection by phone, email, or exact name
  const duplicatePairs = useMemo(() => {
    const pairs = []
    for (let i = 0; i < leads.length; i += 1) {
      for (let j = i + 1; j < leads.length; j += 1) {
        const a = leads[i]
        const b = leads[j]
        const reasons = []
        if (a.mobile && a.mobile === b.mobile) reasons.push('Mobile Number')
        if (a.email && a.email.toLowerCase() === b.email?.toLowerCase()) reasons.push('Email')
        if (a.name.trim().toLowerCase() === b.name.trim().toLowerCase()) reasons.push('Customer Name')
        if (reasons.length > 0) {
          pairs.push({ id: `${a.id}-${b.id}`, primary: a, secondary: b, reasons })
        }
      }
    }
    return pairs
  }, [leads])

  const columns = [
    {
      id: 'id',
      label: 'Lead ID',
      accessor: 'id',
      render: (r) => <span className="font-mono text-xs text-slate-500">{r.id}</span>,
    },
    {
      id: 'name',
      label: 'Customer',
      accessor: 'name',
      render: (r) => (
        <div>
          <button
            onClick={() => setViewingLead(r)}
            className="font-semibold text-slate-900 dark:text-white hover:text-orange-600 dark:hover:text-orange-400"
          >
            {r.name}
          </button>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">{r.companyName || 'Individual'}</div>
        </div>
      ),
    },
    {
      id: 'mobile',
      label: 'Mobile',
      accessor: 'mobile',
      render: (r) => <span className="font-mono tabular-nums">{r.mobile}</span>,
    },
    { id: 'source', label: 'Source', accessor: 'source' },
    { id: 'stage', label: 'Stage', accessor: 'stage', render: (r) => <StatusText value={r.stage} /> },
    { id: 'priority', label: 'Priority', accessor: 'priority', render: (r) => <StatusText value={r.priority} /> },
    {
      id: 'dealValue',
      label: 'Deal Value',
      accessor: 'dealValue',
      align: 'right',
      render: (r) => <span className="font-mono font-semibold tabular-nums">{formatCurrency(r.dealValue)}</span>,
    },
    { id: 'assignedTo', label: 'Assigned To', accessor: 'assignedTo' },
    { id: 'branch', label: 'Branch', accessor: 'branch' },
    {
      id: 'createdDate',
      label: 'Created',
      accessor: 'createdDate',
      render: (r) => <span className="tabular-nums text-slate-500">{formatDate(r.createdDate)}</span>,
    },
    {
      id: 'actions',
      label: 'Actions',
      sortable: false,
      noExport: true,
      align: 'right',
      render: (r) => (
        <div className="inline-flex items-center gap-1">
          <button onClick={() => setViewingLead(r)} className="p-1.5 rounded-md text-slate-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-500/10" title="View">
            <Eye className="w-3.5 h-3.5" />
          </button>
          <button onClick={() => { setEditingLead(r); setModalOpen(true) }} className="p-1.5 rounded-md text-slate-500 hover:text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-500/10" title="Edit">
            <Edit3 className="w-3.5 h-3.5" />
          </button>
          <button onClick={() => setDeletingLead(r)} className="p-1.5 rounded-md text-slate-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10" title="Delete">
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
  ]

  const titles = {
    all: { title: 'All Leads', subtitle: 'Manage customer inquiries, assignments, history, and exports.' },
    add: { title: 'Add Lead', subtitle: 'Register a new sales opportunity and assign it to a branch and owner.' },
    products: { title: 'Lead Products', subtitle: 'Line-item breakdown of products and services across all leads.' },
    duplicates: { title: 'Duplicate Leads', subtitle: 'Detect potential duplicates by phone, email, or name and merge cleanly.' },
    pipeline: { title: 'Sales Pipeline', subtitle: 'Drag and drop deals across stages to update pipeline status instantly.' },
  }
  const meta = titles[view] || titles.all

  return (
    <div className="space-y-5">
      <PageHeader
        title={meta.title}
        subtitle={meta.subtitle}
        actions={
          <>
            {view === 'all' && (
              <Button variant="outline" size="sm" onClick={() => notify('CSV import template ready for Phase 2 API sync', 'info')}>
                <Upload className="w-3.5 h-3.5" />
                Import CSV
              </Button>
            )}
            <Button variant="primary" size="sm" onClick={() => { setEditingLead(null); setModalOpen(true) }}>
              <Plus className="w-3.5 h-3.5" />
              Add Lead
            </Button>
          </>
        }
      />

      {view === 'products' && (
        <Card className="p-4">
          <DataTable
            data={allProducts}
            exportName="dilexora-lead-products"
            searchPlaceholder="Search product, lead, branch..."
            columns={[
              { id: 'leadId', label: 'Lead ID', accessor: 'leadId', render: (r) => <span className="font-mono">{r.leadId}</span> },
              { id: 'leadName', label: 'Customer', accessor: 'leadName', render: (r) => <span className="font-semibold">{r.leadName}</span> },
              { id: 'product', label: 'Product / Service', accessor: 'product' },
              { id: 'qty', label: 'Qty', accessor: 'qty', align: 'right' },
              { id: 'price', label: 'Unit Price', accessor: 'price', align: 'right', render: (r) => formatCurrency(r.price) },
              { id: 'tax', label: 'Tax %', accessor: 'tax', align: 'right', render: (r) => `${r.tax}%` },
              { id: 'total', label: 'Total (incl. tax)', accessor: 'total', align: 'right', render: (r) => <span className="font-mono font-semibold">{formatCurrency(r.total)}</span> },
              { id: 'status', label: 'Product Status', accessor: 'status', render: (r) => <StatusText value={r.status} /> },
              { id: 'leadStage', label: 'Lead Stage', accessor: 'leadStage', render: (r) => <StatusText value={r.leadStage} /> },
            ]}
          />
        </Card>
      )}

      {view === 'duplicates' && (
        <div className="space-y-4">
          {duplicatePairs.length === 0 ? (
            <Card className="p-6">
              <EmptyState
                title="No duplicate leads detected"
                description="All lead records currently have unique mobile numbers, email addresses, and customer names."
              />
            </Card>
          ) : (
            duplicatePairs.map((pair) => (
              <Card key={pair.id} className="p-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
                  <div className="text-xs text-slate-600 dark:text-slate-300">
                    Matched on:{' '}
                    <span className="font-semibold text-amber-600 dark:text-amber-400">
                      {pair.reasons.join(' · ')}
                    </span>
                  </div>
                  <Button
                    variant="primary"
                    size="xs"
                    onClick={() => mergeLeads(pair.primary.id, pair.secondary.id)}
                  >
                    <GitMerge className="w-3.5 h-3.5" />
                    Merge into {pair.primary.id}
                  </Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 text-xs">
                  {[
                    { label: 'Primary Record', data: pair.primary },
                    { label: 'Duplicate Candidate', data: pair.secondary },
                  ].map((side) => (
                    <div key={side.label} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 space-y-1">
                      <div className="text-[11px] font-semibold text-slate-400">
                        {side.label} · {side.data.id}
                      </div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-white">
                        {side.data.name}
                      </div>
                      <div className="text-slate-500">{side.data.companyName}</div>
                      <div className="font-mono text-slate-700 dark:text-slate-300">
                        {side.data.mobile} · {side.data.email || '—'}
                      </div>
                      <div className="flex items-center justify-between pt-1">
                        <StatusText value={side.data.stage} />
                        <span className="font-mono font-semibold tabular-nums">
                          {formatCurrency(side.data.dealValue)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            ))
          )}
        </div>
      )}

      {view === 'pipeline' && (
        <div className="overflow-x-auto pb-4 custom-scrollbar">
          <div className="flex gap-3 min-w-max">
            {LEAD_STAGES.map((stage) => {
              const stageLeads = leads.filter((l) => l.stage === stage)
              const stageSum = stageLeads.reduce((s, l) => s + Number(l.dealValue || 0), 0)
              return (
                <div
                  key={stage}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => {
                    if (draggedLeadId) {
                      updateLead(draggedLeadId, { stage })
                      setDraggedLeadId(null)
                    }
                  }}
                  className="w-64 shrink-0 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-2.5 flex flex-col max-h-[70vh]"
                >
                  <div className="flex items-center justify-between px-1 pb-2.5 border-b border-slate-200/70 dark:border-slate-800">
                    <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                      {stage} ({stageLeads.length})
                    </span>
                    <span className="text-[11px] font-mono tabular-nums text-slate-500">
                      {formatCompactCurrency(stageSum)}
                    </span>
                  </div>
                  <div className="space-y-2 mt-2.5 overflow-y-auto custom-scrollbar flex-1 min-h-[120px]">
                    {stageLeads.map((l) => (
                      <div
                        key={l.id}
                        draggable
                        onDragStart={() => setDraggedLeadId(l.id)}
                        onClick={() => setViewingLead(l)}
                        className={cn(
                          'p-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 cursor-grab active:cursor-grabbing hover:border-orange-400 transition-colors',
                          draggedLeadId === l.id && 'opacity-60',
                        )}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-xs font-semibold text-slate-900 dark:text-white leading-snug">
                            {l.name}
                          </span>
                          <StatusText value={l.priority} />
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                          {l.companyName}
                        </div>
                        <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100 dark:border-slate-700 text-[11px]">
                          <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-white">
                            {formatCompactCurrency(l.dealValue)}
                          </span>
                          <span className="text-slate-400 truncate max-w-[100px]">{l.assignedTo.split(' ')[0]}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {(view === 'all' || view === 'add') && (
        <Card className="p-4">
          <DataTable
            data={filteredLeads}
            columns={columns}
            searchPlaceholder="Search lead name, phone, company, branch..."
            pageSize={10}
            exportName="dilexora-all-leads"
            toolbarRight={
              <div className="w-40">
                <Select
                  value={stageFilter}
                  options={['All', ...LEAD_STAGES]}
                  onChange={(e) => setStageFilter(e.target.value)}
                />
              </div>
            }
          />
        </Card>
      )}

      <LeadModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false)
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
          setModalOpen(true)
        }}
      />
      <ConfirmDialog
        open={!!deletingLead}
        onClose={() => setDeletingLead(null)}
        onConfirm={() => deletingLead && deleteLead(deletingLead.id)}
        title="Delete Lead"
        message={`Delete ${deletingLead?.name} (${deletingLead?.id}) permanently from this workspace?`}
      />
    </div>
  )
}
