import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import AppShell from './components/layout/AppShell'
import CrmDashboard from './pages/crm/CrmDashboard'
import LeadsPage from './pages/crm/LeadsPage'
import {
  CrmMastersPage,
  CrmTasksPage,
  CrmWorkflowPage,
  QuotationsPage,
} from './pages/crm/CrmOperationsPage'
import HrDashboard from './pages/hrms/HrDashboard'
import HrmsModulePage from './pages/hrms/HrmsModulePage'
import ProjectsPage from './pages/modules/ProjectsPage'
import FinancePage from './pages/modules/FinancePage'
import AiAssistantPage from './pages/modules/AiAssistantPage'
import AdminPage from './pages/modules/AdminPage'

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppShell>
          <Routes>
            <Route path="/" element={<Navigate to="/crm/dashboard" replace />} />

            {/* CRM */}
            <Route path="/crm/dashboard" element={<CrmDashboard />} />
            <Route path="/crm/masters/sources" element={<CrmMastersPage masterKey="sources" title="Lead Sources" />} />
            <Route path="/crm/masters/status" element={<CrmMastersPage masterKey="status" title="Lead Status" />} />
            <Route path="/crm/masters/categories" element={<CrmMastersPage masterKey="categories" title="Lead Categories" />} />
            <Route path="/crm/masters/products" element={<CrmMastersPage masterKey="products" title="Products" />} />
            <Route path="/crm/masters/services" element={<CrmMastersPage masterKey="services" title="Services" />} />
            <Route path="/crm/masters/branches" element={<CrmMastersPage masterKey="branches" title="Branches" />} />
            <Route path="/crm/masters/customer-categories" element={<CrmMastersPage masterKey="customerCategories" title="Customer Categories" />} />

            <Route path="/crm/leads/all" element={<LeadsPage view="all" />} />
            <Route path="/crm/leads/products" element={<LeadsPage view="products" />} />
            <Route path="/crm/leads/duplicates" element={<LeadsPage view="duplicates" />} />
            <Route path="/crm/leads/pipeline" element={<LeadsPage view="pipeline" />} />
            <Route path="/crm/leads/add" element={<LeadsPage view="add" />} />

            <Route path="/crm/tasks/all" element={<CrmTasksPage mode="all" />} />
            <Route path="/crm/tasks/calls" element={<CrmTasksPage mode="calls" />} />
            <Route path="/crm/tasks/calendar" element={<CrmTasksPage mode="calendar" />} />
            <Route path="/crm/tasks/mine" element={<CrmTasksPage mode="mine" />} />

            <Route path="/crm/quotations" element={<QuotationsPage />} />
            <Route path="/crm/day-closing" element={<CrmWorkflowPage type="day-closing" />} />
            <Route path="/crm/reports" element={<CrmWorkflowPage type="reports" />} />
            <Route path="/crm/price-requests" element={<CrmWorkflowPage type="price-requests" />} />
            <Route path="/crm/cst-allocation" element={<CrmWorkflowPage type="cst-allocation" />} />
            <Route path="/crm/cst-day-closing" element={<CrmWorkflowPage type="cst-day-closing" />} />
            <Route path="/crm/ovp" element={<CrmWorkflowPage type="ovp" />} />
            <Route path="/crm/production-approvals" element={<CrmWorkflowPage type="production-approvals" />} />
            <Route path="/crm/settings" element={<CrmWorkflowPage type="settings" />} />

            {/* HRMS */}
            <Route path="/hrms/dashboard" element={<HrDashboard />} />
            <Route path="/hrms/employees/all" element={<HrmsModulePage section="employees" sub="all" />} />
            <Route path="/hrms/employees/add" element={<HrmsModulePage section="employees" sub="add" />} />
            <Route path="/hrms/employees/directory" element={<HrmsModulePage section="employees" sub="directory" />} />
            <Route path="/hrms/employees/documents" element={<HrmsModulePage section="employees" sub="documents" />} />
            <Route path="/hrms/employees/id-cards" element={<HrmsModulePage section="employees" sub="id-cards" />} />

            <Route path="/hrms/masters/departments" element={<HrmsModulePage section="masters" sub="departments" />} />
            <Route path="/hrms/masters/designations" element={<HrmsModulePage section="masters" sub="designations" />} />
            <Route path="/hrms/masters/branches" element={<HrmsModulePage section="masters" sub="branches" />} />
            <Route path="/hrms/masters/employment-types" element={<HrmsModulePage section="masters" sub="employment-types" />} />

            <Route path="/hrms/attendance/daily" element={<HrmsModulePage section="attendance" sub="daily" />} />
            <Route path="/hrms/attendance/monthly" element={<HrmsModulePage section="attendance" sub="monthly" />} />
            <Route path="/hrms/attendance/punch" element={<HrmsModulePage section="attendance" sub="punch" />} />
            <Route path="/hrms/attendance/corrections" element={<HrmsModulePage section="attendance" sub="corrections" />} />
            <Route path="/hrms/attendance/overtime" element={<HrmsModulePage section="attendance" sub="overtime" />} />

            <Route path="/hrms/leave/apply" element={<HrmsModulePage section="leave" sub="apply" />} />
            <Route path="/hrms/leave/requests" element={<HrmsModulePage section="leave" sub="requests" />} />
            <Route path="/hrms/leave/approvals" element={<HrmsModulePage section="leave" sub="approvals" />} />
            <Route path="/hrms/leave/types" element={<HrmsModulePage section="leave" sub="types" />} />
            <Route path="/hrms/leave/balances" element={<HrmsModulePage section="leave" sub="balances" />} />
            <Route path="/hrms/leave/calendar" element={<HrmsModulePage section="leave" sub="calendar" />} />

            <Route path="/hrms/payroll/structure" element={<HrmsModulePage section="payroll" sub="structure" />} />
            <Route path="/hrms/payroll/processing" element={<HrmsModulePage section="payroll" sub="processing" />} />
            <Route path="/hrms/payroll/payslips" element={<HrmsModulePage section="payroll" sub="payslips" />} />
            <Route path="/hrms/payroll/history" element={<HrmsModulePage section="payroll" sub="history" />} />
            <Route path="/hrms/payroll/reports" element={<HrmsModulePage section="payroll" sub="reports" />} />

            <Route path="/hrms/recruitment/jobs" element={<HrmsModulePage section="recruitment" sub="jobs" />} />
            <Route path="/hrms/recruitment/candidates" element={<HrmsModulePage section="recruitment" sub="candidates" />} />
            <Route path="/hrms/recruitment/interviews" element={<HrmsModulePage section="recruitment" sub="interviews" />} />
            <Route path="/hrms/recruitment/pipeline" element={<HrmsModulePage section="recruitment" sub="pipeline" />} />

            <Route path="/hrms/performance/goals" element={<HrmsModulePage section="performance" sub="goals" />} />
            <Route path="/hrms/performance/reviews" element={<HrmsModulePage section="performance" sub="reviews" />} />
            <Route path="/hrms/performance/kpis" element={<HrmsModulePage section="performance" sub="kpis" />} />

            <Route path="/hrms/self-service" element={<HrmsModulePage section="self-service" />} />
            <Route path="/hrms/reports" element={<HrmsModulePage section="reports" />} />
            <Route path="/hrms/settings" element={<HrmsModulePage section="settings" />} />

            {/* Projects */}
            <Route path="/projects/dashboard" element={<ProjectsPage view="dashboard" />} />
            <Route path="/projects/all" element={<ProjectsPage view="all" />} />
            <Route path="/projects/create" element={<ProjectsPage view="create" />} />
            <Route path="/projects/categories" element={<ProjectsPage view="categories" />} />
            <Route path="/projects/tasks" element={<ProjectsPage view="tasks" />} />
            <Route path="/projects/my-tasks" element={<ProjectsPage view="my-tasks" />} />
            <Route path="/projects/workload" element={<ProjectsPage view="workload" />} />
            <Route path="/projects/time-tracking" element={<ProjectsPage view="time-tracking" />} />
            <Route path="/projects/reports" element={<ProjectsPage view="reports" />} />

            {/* Finance */}
            <Route path="/finance/dashboard" element={<FinancePage view="dashboard" />} />
            <Route path="/finance/invoices" element={<FinancePage view="invoices" />} />
            <Route path="/finance/payments" element={<FinancePage view="payments" />} />
            <Route path="/finance/expenses" element={<FinancePage view="expenses" />} />
            <Route path="/finance/income" element={<FinancePage view="income" />} />
            <Route path="/finance/vendors" element={<FinancePage view="vendors" />} />
            <Route path="/finance/purchases" element={<FinancePage view="purchases" />} />
            <Route path="/finance/reports" element={<FinancePage view="reports" />} />

            {/* AI Assistant */}
            <Route path="/ai/dashboard" element={<AiAssistantPage mode="CRM Assistant" />} />
            <Route path="/ai/crm" element={<AiAssistantPage mode="CRM Assistant" />} />
            <Route path="/ai/hr" element={<AiAssistantPage mode="HR Assistant" />} />
            <Route path="/ai/analytics" element={<AiAssistantPage mode="Business Analytics" />} />
            <Route path="/ai/documents" element={<AiAssistantPage mode="Document Assistant" />} />
            <Route path="/ai/history" element={<AiAssistantPage mode="CRM Assistant" />} />

            {/* Administration */}
            <Route path="/admin/company" element={<AdminPage section="company" />} />
            <Route path="/admin/branches" element={<AdminPage section="branches" />} />
            <Route path="/admin/users" element={<AdminPage section="users" />} />
            <Route path="/admin/roles" element={<AdminPage section="roles" />} />
            <Route path="/admin/subscription" element={<AdminPage section="subscription" />} />
            <Route path="/admin/integrations" element={<AdminPage section="integrations" />} />
            <Route path="/admin/notifications" element={<AdminPage section="notifications" />} />
            <Route path="/admin/audit-logs" element={<AdminPage section="audit-logs" />} />
            <Route path="/admin/settings" element={<AdminPage section="settings" />} />

            <Route path="*" element={<Navigate to="/crm/dashboard" replace />} />
          </Routes>
        </AppShell>
      </BrowserRouter>
    </AppProvider>
  )
}
