import { useState } from 'react'
import { FileText, Plus, Printer, Trash2 } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { formatCompactCurrency, formatCurrency, formatDate, getInitials } from '../../utils/cn'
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

export default function HrmsModulePage({ section, sub = 'all' }) {
  const {
    employees,
    branches,
    masters,
    attendance,
    leaves,
    jobs,
    candidates,
    goals,
    addItem,
    updateItem,
    deleteItem,
    addMasterItem,
    deleteMasterItem,
    notify,
  } = useApp()

  const [modalOpen, setModalOpen] = useState(section === 'employees' && sub === 'add')
  const [payslipEmp, setPayslipEmp] = useState(null)
  const [empForm, setEmpForm] = useState({ name: '', department: 'Sales & Revenue', designation: 'Account Executive', branch: 'Bengaluru HQ', email: '', phone: '', salary: 85000, type: 'Full-Time Permanent' })
  const [leaveForm, setLeaveForm] = useState({ employee: 'Dilip Kumar', department: 'Management', type: 'Casual Leave', from: new Date().toISOString().split('T')[0], to: new Date().toISOString().split('T')[0], days: 1, reason: '' })
  const [masterInput, setMasterInput] = useState('')

  if (section === 'employees') {
    if (sub === 'directory') {
      return (
        <div className="space-y-5">
          <PageHeader title="Employee Directory" subtitle="Browse employees across departments and branches." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {employees.map((e) => (
              <Card key={e.id} className="p-4 text-xs space-y-2.5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-slate-900 dark:bg-orange-500 text-white font-semibold flex items-center justify-center shrink-0">
                    {getInitials(e.name)}
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold text-sm text-slate-900 dark:text-white truncate">{e.name}</div>
                    <div className="text-slate-500 truncate">{e.designation}</div>
                  </div>
                </div>
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1 text-slate-600 dark:text-slate-300">
                  <div>{e.department} · {e.branch}</div>
                  <div className="truncate">{e.email}</div>
                  <div className="font-mono">{e.phone}</div>
                </div>
                <div className="flex justify-between items-center pt-1">
                  <span className="font-mono text-slate-400">{e.id}</span>
                  <StatusText value={e.status} />
                </div>
              </Card>
            ))}
          </div>
        </div>
      )
    }

    if (sub === 'id-cards') {
      return (
        <div className="space-y-5">
          <PageHeader title="Employee ID Cards" subtitle="Printable identity card previews for active employees." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {employees.slice(0, 6).map((e) => (
              <Card key={e.id} className="p-5 flex flex-col items-center text-center">
                <div className="text-[11px] font-bold tracking-widest text-orange-600 dark:text-orange-400 mb-3">DILEXORA ENTERPRISE</div>
                <div className="w-16 h-16 rounded-xl bg-slate-900 dark:bg-slate-800 text-white text-xl font-bold flex items-center justify-center mb-3">
                  {getInitials(e.name)}
                </div>
                <div className="text-base font-bold text-slate-900 dark:text-white">{e.name}</div>
                <div className="text-xs text-slate-500 mt-0.5">{e.designation}</div>
                <div className="w-full mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 gap-2 text-[11px] text-left">
                  <div><span className="text-slate-400 block">ID</span><span className="font-mono font-semibold">{e.id}</span></div>
                  <div><span className="text-slate-400 block">Branch</span><span className="font-semibold">{e.branch}</span></div>
                  <div><span className="text-slate-400 block">Dept</span><span>{e.department.split(' ')[0]}</span></div>
                  <div><span className="text-slate-400 block">Emergency</span><span className="font-mono">{e.emergencyContact}</span></div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )
    }

    if (sub === 'documents') {
      return (
        <div className="space-y-5">
          <PageHeader title="Employee Documents" subtitle="Verify onboarding letters, ID proofs, and compliance files." />
          <Card className="p-4">
            <DataTable
              data={employees.map((e) => ({ id: e.id, employee: e.name, department: e.department, offerLetter: 'Verified', idProof: 'Verified', nda: 'Signed', taxForm: 'Submitted' }))}
              columns={[
                { id: 'id', label: 'Emp ID', accessor: 'id', render: (r) => <span className="font-mono">{r.id}</span> },
                { id: 'employee', label: 'Employee', accessor: 'employee', render: (r) => <span className="font-semibold">{r.employee}</span> },
                { id: 'department', label: 'Department', accessor: 'department' },
                { id: 'offerLetter', label: 'Offer Letter', accessor: 'offerLetter', render: () => <StatusText value="Approved" /> },
                { id: 'idProof', label: 'ID Proof', accessor: 'idProof', render: () => <StatusText value="Approved" /> },
                { id: 'nda', label: 'NDA', accessor: 'nda', render: () => <StatusText value="Approved" /> },
                { id: 'taxForm', label: 'Action', sortable: false, align: 'right', render: (r) => <Button variant="outline" size="xs" onClick={() => notify(`Opened document folder for ${r.employee}`, 'info')}><FileText className="w-3 h-3" /> View</Button> },
              ]}
            />
          </Card>
        </div>
      )
    }

    return (
      <div className="space-y-5">
        <PageHeader
          title={sub === 'add' ? 'Add Employee' : 'All Employees'}
          subtitle="Manage employee profiles, reporting lines, branch assignments, and compensation."
          actions={<Button variant="primary" size="sm" onClick={() => setModalOpen(true)}><Plus className="w-3.5 h-3.5" /> Add Employee</Button>}
        />
        <Card className="p-4">
          <DataTable
            data={employees}
            exportName="dilexora-employees"
            columns={[
              { id: 'id', label: 'Emp ID', accessor: 'id', render: (r) => <span className="font-mono">{r.id}</span> },
              { id: 'name', label: 'Name', accessor: 'name', render: (r) => <div><div className="font-semibold text-slate-900 dark:text-white">{r.name}</div><div className="text-[11px] text-slate-500">{r.email}</div></div> },
              { id: 'department', label: 'Department', accessor: 'department' },
              { id: 'designation', label: 'Designation', accessor: 'designation' },
              { id: 'branch', label: 'Branch', accessor: 'branch' },
              { id: 'joiningDate', label: 'Joined', accessor: 'joiningDate', render: (r) => formatDate(r.joiningDate) },
              { id: 'salary', label: 'Monthly CTC', accessor: 'salary', align: 'right', render: (r) => <span className="font-mono font-semibold">{formatCurrency(r.salary)}</span> },
              { id: 'status', label: 'Status', accessor: 'status', render: (r) => <StatusText value={r.status} /> },
              { id: 'actions', label: 'Actions', sortable: false, noExport: true, align: 'right', render: (r) => <button onClick={() => deleteItem('employees', r.id, 'Employee')} className="p-1.5 text-slate-400 hover:text-red-600 rounded-md hover:bg-red-50 dark:hover:bg-red-500/10"><Trash2 className="w-3.5 h-3.5" /></button> },
            ]}
          />
        </Card>
        <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Register New Employee">
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault()
              if (!empForm.name.trim()) return
              addItem(
                'employees',
                {
                  id: `EMP-0${employees.length + 11}`,
                  ...empForm,
                  salary: Number(empForm.salary || 0),
                  joiningDate: new Date().toISOString().split('T')[0],
                  manager: 'Dilip Kumar',
                  status: 'Active',
                  emergencyContact: empForm.phone,
                },
                'Employee',
              )
              setModalOpen(false)
            }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input label="Full Name *" value={empForm.name} onChange={(e) => setEmpForm({ ...empForm, name: e.target.value })} />
              <Input label="Email" type="email" value={empForm.email} onChange={(e) => setEmpForm({ ...empForm, email: e.target.value })} />
              <Input label="Phone" value={empForm.phone} onChange={(e) => setEmpForm({ ...empForm, phone: e.target.value })} />
              <Select label="Department" value={empForm.department} options={masters.departments.map((d) => d.name)} onChange={(e) => setEmpForm({ ...empForm, department: e.target.value })} />
              <Select label="Designation" value={empForm.designation} options={masters.designations.map((d) => d.name)} onChange={(e) => setEmpForm({ ...empForm, designation: e.target.value })} />
              <Select label="Branch" value={empForm.branch} options={branches.map((b) => b.name)} onChange={(e) => setEmpForm({ ...empForm, branch: e.target.value })} />
              <Select label="Employment Type" value={empForm.type} options={masters.employmentTypes.map((t) => t.name)} onChange={(e) => setEmpForm({ ...empForm, type: e.target.value })} />
              <Input label="Monthly Salary (INR)" type="number" value={empForm.salary} onChange={(e) => setEmpForm({ ...empForm, salary: e.target.value })} />
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
              <Button type="submit" variant="primary">Save Employee</Button>
            </div>
          </form>
        </Modal>
      </div>
    )
  }

  if (section === 'masters') {
    const keyMap = { departments: 'departments', designations: 'designations', 'employment-types': 'employmentTypes', branches: 'branches' }
    const k = keyMap[sub] || 'departments'
    const rows = k === 'branches' ? branches : masters[k] || []
    return (
      <div className="space-y-5">
        <PageHeader title={`HR Masters · ${sub.replace('-', ' ')}`} subtitle="Maintain organizational master tables for HRMS workflows." />
        <Card className="p-4">
          <form
            className="flex gap-2 max-w-md"
            onSubmit={(e) => {
              e.preventDefault()
              if (!masterInput.trim()) return
              if (k === 'branches') {
                addItem('branches', { id: `br-${Date.now()}`, name: masterInput.trim(), code: 'BR', city: 'India', manager: 'Dilip Kumar', headcount: 0 }, 'Branch')
              } else {
                addMasterItem(k, { id: `${k}-${Date.now()}`, name: masterInput.trim(), status: 'Active' })
              }
              setMasterInput('')
            }}
          >
            <Input value={masterInput} onChange={(e) => setMasterInput(e.target.value)} placeholder={`Add new ${sub}...`} className="flex-1" />
            <Button type="submit" variant="primary" className="h-9">Add</Button>
          </form>
        </Card>
        <Card className="p-4">
          <DataTable
            data={rows}
            columns={[
              { id: 'name', label: 'Name', accessor: 'name', render: (r) => <span className="font-semibold">{r.name}</span> },
              { id: 'status', label: 'Status', accessor: (r) => r.status || 'Active', render: (r) => <StatusText value={r.status || 'Active'} /> },
              { id: 'actions', label: 'Actions', sortable: false, align: 'right', render: (r) => <button onClick={() => (k === 'branches' ? deleteItem('branches', r.id, 'Branch') : deleteMasterItem(k, r.id))} className="p-1.5 text-slate-400 hover:text-red-600"><Trash2 className="w-3.5 h-3.5" /></button> },
            ]}
          />
        </Card>
      </div>
    )
  }

  if (section === 'attendance') {
    const myRow = attendance.find((a) => a.employeeId === 'EMP-001')
    const handlePunch = () => {
      const nowTime = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false })
      if (!myRow) {
        addItem('attendance', { id: `AT-${Date.now()}`, employeeId: 'EMP-001', employee: 'Dilip Kumar', branch: 'Bengaluru HQ', date: new Date().toISOString().split('T')[0], checkIn: nowTime, checkOut: '', hours: 'In Progress', status: 'Present', overtime: '0h' }, 'Attendance')
      } else if (!myRow.checkOut) {
        updateItem('attendance', myRow.id, { checkOut: nowTime, hours: '8h 30m' }, 'Attendance')
      }
    }
    return (
      <div className="space-y-5">
        <PageHeader
          title={`Attendance · ${sub.replace('-', ' ')}`}
          subtitle="Monitor daily logs, check-in/check-out punches, overtime, and correction requests."
          actions={<Button variant="primary" size="sm" onClick={handlePunch}>{myRow && !myRow.checkOut ? 'Check Out Now' : 'Check In Now'}</Button>}
        />
        <Card className="p-4">
          <DataTable
            data={attendance}
            exportName="dilexora-attendance"
            columns={[
              { id: 'employeeId', label: 'Emp ID', accessor: 'employeeId', render: (r) => <span className="font-mono">{r.employeeId}</span> },
              { id: 'employee', label: 'Employee', accessor: 'employee', render: (r) => <span className="font-semibold">{r.employee}</span> },
              { id: 'branch', label: 'Branch', accessor: 'branch' },
              { id: 'date', label: 'Date', accessor: 'date', render: (r) => formatDate(r.date) },
              { id: 'checkIn', label: 'Check In', accessor: 'checkIn' },
              { id: 'checkOut', label: 'Check Out', accessor: (r) => r.checkOut || '—' },
              { id: 'hours', label: 'Working Hours', accessor: 'hours' },
              { id: 'overtime', label: 'Overtime', accessor: 'overtime' },
              { id: 'status', label: 'Status', accessor: 'status', render: (r) => <StatusText value={r.status} /> },
            ]}
          />
        </Card>
      </div>
    )
  }

  if (section === 'leave') {
    return (
      <div className="space-y-5">
        <PageHeader
          title={`Leave Management · ${sub.replace('-', ' ')}`}
          subtitle="Apply for leave, track balances, and approve or reject team requests."
          actions={<Button variant="primary" size="sm" onClick={() => setModalOpen(true)}><Plus className="w-3.5 h-3.5" /> Apply Leave</Button>}
        />
        {sub === 'balances' && (
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            {[
              { type: 'Casual Leave', balance: 8, total: 12 },
              { type: 'Sick Leave', balance: 6, total: 10 },
              { type: 'Earned Leave', balance: 14, total: 18 },
              { type: 'Comp Off', balance: 2, total: 4 },
            ].map((b) => (
              <Card key={b.type} className="p-4">
                <div className="text-xs text-slate-500">{b.type}</div>
                <div className="text-2xl font-bold font-mono tabular-nums mt-1">{b.balance} <span className="text-sm font-normal text-slate-400">/ {b.total}</span></div>
              </Card>
            ))}
          </div>
        )}
        <Card className="p-4">
          <DataTable
            data={leaves}
            exportName="dilexora-leaves"
            columns={[
              { id: 'id', label: 'Request ID', accessor: 'id', render: (r) => <span className="font-mono">{r.id}</span> },
              { id: 'employee', label: 'Employee', accessor: 'employee', render: (r) => <span className="font-semibold">{r.employee}</span> },
              { id: 'department', label: 'Department', accessor: 'department' },
              { id: 'type', label: 'Leave Type', accessor: 'type' },
              { id: 'from', label: 'From', accessor: 'from', render: (r) => formatDate(r.from) },
              { id: 'to', label: 'To', accessor: 'to', render: (r) => formatDate(r.to) },
              { id: 'days', label: 'Days', accessor: 'days', align: 'right' },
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
                      <Button variant="success" size="xs" onClick={() => updateItem('leaves', r.id, { status: 'Approved' }, 'Leave')}>Approve</Button>
                      <Button variant="outline" size="xs" onClick={() => updateItem('leaves', r.id, { status: 'Rejected' }, 'Leave')}>Reject</Button>
                    </div>
                  ) : <span className="text-[11px] text-slate-400">Reviewed</span>,
              },
            ]}
          />
        </Card>
        <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Apply for Leave">
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault()
              addItem('leaves', { id: `LV-${Date.now().toString().slice(-4)}`, ...leaveForm, days: Number(leaveForm.days || 1), status: 'Pending', approver: 'Ananya Nair' }, 'Leave Request')
              setModalOpen(false)
            }}
          >
            <div className="grid grid-cols-2 gap-3">
              <Select label="Leave Type" value={leaveForm.type} options={['Casual Leave', 'Sick Leave', 'Earned Leave', 'Work From Home']} onChange={(e) => setLeaveForm({ ...leaveForm, type: e.target.value })} />
              <Input label="Days" type="number" min="1" value={leaveForm.days} onChange={(e) => setLeaveForm({ ...leaveForm, days: e.target.value })} />
              <Input label="From Date" type="date" value={leaveForm.from} onChange={(e) => setLeaveForm({ ...leaveForm, from: e.target.value })} />
              <Input label="To Date" type="date" value={leaveForm.to} onChange={(e) => setLeaveForm({ ...leaveForm, to: e.target.value })} />
            </div>
            <Textarea label="Reason" rows={3} value={leaveForm.reason} onChange={(e) => setLeaveForm({ ...leaveForm, reason: e.target.value })} />
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
              <Button type="submit" variant="primary">Submit Request</Button>
            </div>
          </form>
        </Modal>
      </div>
    )
  }

  if (section === 'payroll') {
    const grossTotal = employees.reduce((s, e) => s + Number(e.salary || 0), 0)
    const deductionsTotal = Math.round(grossTotal * 0.14)
    return (
      <div className="space-y-5">
        <PageHeader
          title={`Payroll · ${sub.replace('-', ' ')}`}
          subtitle="Manage salary structures, monthly processing, statutory deductions, and printable payslips."
          actions={<Button variant="primary" size="sm" onClick={() => notify('Monthly payroll batch prepared for approval')}>Run Payroll</Button>}
        />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="p-4"><div className="text-xs text-slate-500">Gross Payroll</div><div className="text-2xl font-bold font-mono tabular-nums mt-1">{formatCompactCurrency(grossTotal)}</div></Card>
          <Card className="p-4"><div className="text-xs text-slate-500">Statutory Deductions (14%)</div><div className="text-2xl font-bold font-mono tabular-nums mt-1 text-amber-600">{formatCompactCurrency(deductionsTotal)}</div></Card>
          <Card className="p-4"><div className="text-xs text-slate-500">Net Payable</div><div className="text-2xl font-bold font-mono tabular-nums mt-1 text-emerald-600">{formatCompactCurrency(grossTotal - deductionsTotal)}</div></Card>
        </div>
        <Card className="p-4">
          <DataTable
            data={employees}
            exportName="dilexora-payroll"
            columns={[
              { id: 'id', label: 'Emp ID', accessor: 'id', render: (r) => <span className="font-mono">{r.id}</span> },
              { id: 'name', label: 'Employee', accessor: 'name', render: (r) => <span className="font-semibold">{r.name}</span> },
              { id: 'department', label: 'Department', accessor: 'department' },
              { id: 'basic', label: 'Basic (60%)', accessor: (r) => Math.round(r.salary * 0.6), align: 'right', render: (r) => formatCurrency(Math.round(r.salary * 0.6)) },
              { id: 'hra', label: 'Allowances (40%)', accessor: (r) => Math.round(r.salary * 0.4), align: 'right', render: (r) => formatCurrency(Math.round(r.salary * 0.4)) },
              { id: 'deduction', label: 'Deductions', accessor: (r) => Math.round(r.salary * 0.14), align: 'right', render: (r) => formatCurrency(Math.round(r.salary * 0.14)) },
              { id: 'net', label: 'Net Pay', accessor: (r) => Math.round(r.salary * 0.86), align: 'right', render: (r) => <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">{formatCurrency(Math.round(r.salary * 0.86))}</span> },
              { id: 'payslip', label: 'Payslip', sortable: false, noExport: true, align: 'right', render: (r) => <Button variant="outline" size="xs" onClick={() => setPayslipEmp(r)}><Printer className="w-3 h-3" /> View</Button> },
            ]}
          />
        </Card>
        <Modal open={!!payslipEmp} onClose={() => setPayslipEmp(null)} title={`Payslip · ${payslipEmp?.name || ''}`} subtitle={`${payslipEmp?.id} · ${payslipEmp?.designation}`}>
          {payslipEmp && (
            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
                <div>Basic Salary</div><div className="text-right font-mono">{formatCurrency(Math.round(payslipEmp.salary * 0.6))}</div>
                <div>HRA & Special Allowance</div><div className="text-right font-mono">{formatCurrency(Math.round(payslipEmp.salary * 0.4))}</div>
                <div>PF & Statutory Deductions</div><div className="text-right font-mono text-red-600">-{formatCurrency(Math.round(payslipEmp.salary * 0.14))}</div>
              </div>
              <div className="flex justify-between text-sm font-bold">
                <span>Net Payable</span>
                <span className="font-mono text-emerald-600">{formatCurrency(Math.round(payslipEmp.salary * 0.86))}</span>
              </div>
              <div className="flex justify-end pt-2">
                <Button variant="primary" size="sm" onClick={() => { notify(`Payslip ready for ${payslipEmp.name}`); setPayslipEmp(null) }}>Download PDF</Button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    )
  }

  if (section === 'recruitment') {
    return (
      <div className="space-y-5">
        <PageHeader title={`Recruitment · ${sub}`} subtitle="Track job openings, candidate pipelines, and interview stages." />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card className="p-4">
            <h3 className="text-sm font-semibold mb-3">Job Openings ({jobs.length})</h3>
            <DataTable
              data={jobs}
              pageSize={5}
              columns={[
                { id: 'title', label: 'Role', accessor: 'title', render: (r) => <span className="font-semibold">{r.title}</span> },
                { id: 'branch', label: 'Branch', accessor: 'branch' },
                { id: 'openings', label: 'Seats', accessor: 'openings', align: 'right' },
                { id: 'applicants', label: 'Applicants', accessor: 'applicants', align: 'right' },
                { id: 'status', label: 'Status', accessor: 'status', render: (r) => <StatusText value={r.status} /> },
              ]}
            />
          </Card>
          <Card className="p-4">
            <h3 className="text-sm font-semibold mb-3">Candidates ({candidates.length})</h3>
            <DataTable
              data={candidates}
              pageSize={5}
              columns={[
                { id: 'name', label: 'Candidate', accessor: 'name', render: (r) => <span className="font-semibold">{r.name}</span> },
                { id: 'job', label: 'Role', accessor: 'job' },
                { id: 'experience', label: 'Exp', accessor: 'experience' },
                { id: 'stage', label: 'Stage', accessor: 'stage', render: (r) => <StatusText value={r.stage === 'Offer' ? 'Approved' : 'In Progress'} /> },
              ]}
            />
          </Card>
        </div>
      </div>
    )
  }

  if (section === 'performance') {
    return (
      <div className="space-y-5">
        <PageHeader title={`Performance · ${sub}`} subtitle="Align employee goals, KPIs, and quarterly review cycles." />
        <Card className="p-4">
          <DataTable
            data={goals}
            columns={[
              { id: 'employee', label: 'Employee', accessor: 'employee', render: (r) => <span className="font-semibold">{r.employee}</span> },
              { id: 'goal', label: 'Goal', accessor: 'goal' },
              { id: 'kpi', label: 'KPI Metric', accessor: 'kpi' },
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
              { id: 'dueDate', label: 'Target Date', accessor: 'dueDate', render: (r) => formatDate(r.dueDate) },
              { id: 'status', label: 'Status', accessor: 'status', render: (r) => <StatusText value={r.status} /> },
            ]}
          />
        </Card>
      </div>
    )
  }

  if (section === 'self-service') {
    const me = employees[0]
    return (
      <div className="space-y-5">
        <PageHeader title="Employee Self Service" subtitle="Your personal profile, attendance status, leave balances, and announcements." />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Card className="p-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-slate-900 dark:bg-orange-500 text-white font-bold flex items-center justify-center">
                {getInitials(me?.name)}
              </div>
              <div>
                <div className="font-bold text-slate-900 dark:text-white">{me?.name}</div>
                <div className="text-xs text-slate-500">{me?.designation} · {me?.id}</div>
              </div>
            </div>
            <div className="text-xs space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-300">
              <div>Branch: {me?.branch}</div>
              <div>Email: {me?.email}</div>
              <div>Joined: {formatDate(me?.joiningDate)}</div>
            </div>
          </Card>
          <Card className="p-5 lg:col-span-2">
            <h3 className="text-sm font-semibold mb-3">Company Announcements</h3>
            <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              <div className="py-2.5"><div className="font-semibold text-slate-900 dark:text-white">Q4 Performance Review Cycle Opens</div><p className="text-slate-500 mt-0.5">All managers must complete goal scoring and feedback by month-end.</p></div>
              <div className="py-2.5"><div className="font-semibold text-slate-900 dark:text-white">Updated Travel Reimbursement Policy</div><p className="text-slate-500 mt-0.5">Submit client visit receipts within 7 working days in Finance &gt; Expenses.</p></div>
            </div>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <PageHeader title={section === 'reports' ? 'HR Reports' : 'HR Settings'} subtitle="Configure attendance rules, leave policies, payroll cycles, and statutory deductions." />
      <Card className="p-5 max-w-2xl space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input label="Shift Start Time" defaultValue="09:00" />
          <Input label="Grace Period (mins)" type="number" defaultValue="15" />
          <Input label="Payroll Cycle Day" type="number" defaultValue="1" />
          <Input label="Statutory Deduction (%)" type="number" defaultValue="14" />
        </div>
        <Button variant="primary" onClick={() => notify('HR policy settings saved')}>Save HR Settings</Button>
      </Card>
    </div>
  )
}
