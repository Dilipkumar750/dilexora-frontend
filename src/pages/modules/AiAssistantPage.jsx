import { useState } from 'react'
import { Send, Sparkles } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { formatCompactCurrency } from '../../utils/cn'
import { Button, Card, PageHeader } from '../../components/ui/Primitives'

export default function AiAssistantPage({ mode = 'CRM Assistant' }) {
  const { leads, employees, leaves, invoices, expenses, aiHistory, addAiEntry } = useApp()
  const [prompt, setPrompt] = useState('')
  const [activeMode, setActiveMode] = useState(mode)

  const generateGroundedSummary = (q) => {
    const dealSum = leads.reduce((s, l) => s + l.dealValue, 0)
    const converted = leads.filter((l) => l.stage === 'Converted').length
    const outstanding = invoices.reduce((s, i) => s + Math.max(0, i.amount - i.paid), 0)
    const expenseSum = expenses.reduce((s, e) => s + e.amount, 0)
    const pendingLeaves = leaves.filter((l) => l.status === 'Pending').length

    if (activeMode === 'HR Assistant' || /leave|hr|employee|payroll/i.test(q)) {
      return `Live HR Summary: ${employees.length} total employees are active across departments, with ${pendingLeaves} leave request(s) currently awaiting manager approval. Monthly gross payroll run-rate is ${formatCompactCurrency(employees.reduce((s, e) => s + e.salary, 0))}.`
    }
    if (activeMode === 'Business Analytics' || /revenue|expense|finance|invoice/i.test(q)) {
      return `Live Business Snapshot: Outstanding receivables stand at ${formatCompactCurrency(outstanding)} across open/overdue invoices. Recorded expenses total ${formatCompactCurrency(expenseSum)}, while total CRM pipeline opportunity value is ${formatCompactCurrency(dealSum)}.`
    }
    return `Live CRM Analysis: You currently have ${leads.length} leads worth ${formatCompactCurrency(dealSum)}, with ${converted} closed-won conversion(s) (${leads.length ? ((converted / leads.length) * 100).toFixed(1) : 0}% conversion rate). Focus immediate follow-ups on Negotiation-stage leads to accelerate collections.`
  }

  const handleSend = (e) => {
    e.preventDefault()
    if (!prompt.trim()) return
    addAiEntry({
      id: `AI-${Date.now()}`,
      mode: activeMode,
      prompt: prompt.trim(),
      response: generateGroundedSummary(prompt.trim()),
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    })
    setPrompt('')
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title={`AI Business Assistant · ${activeMode}`}
        subtitle="Workspace data assistant preview. Server-side Gemini API integration is queued for Phase 7; current responses summarize live workspace metrics locally."
      />

      <div className="flex flex-wrap gap-2">
        {['CRM Assistant', 'HR Assistant', 'Business Analytics', 'Document Assistant'].map((m) => (
          <button
            key={m}
            onClick={() => setActiveMode(m)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              activeMode === m
                ? 'bg-orange-600 text-white border-orange-600'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <Card className="lg:col-span-8 p-4 flex flex-col min-h-[420px]">
          <div className="flex-1 space-y-4 overflow-y-auto custom-scrollbar pr-1">
            {aiHistory.map((item) => (
              <div key={item.id} className="space-y-2">
                <div className="flex justify-end">
                  <div className="max-w-[80%] rounded-xl bg-slate-900 dark:bg-orange-500 text-white px-3.5 py-2.5 text-xs">
                    {item.prompt}
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="max-w-[85%] rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold text-orange-600 dark:text-orange-400 mb-1">
                      <Sparkles className="w-3 h-3" />
                      {item.mode} · {item.timestamp}
                    </div>
                    {item.response}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSend} className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex gap-2">
            <input
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={`Ask ${activeMode} about live pipeline, leaves, or revenue...`}
              className="flex-1 h-10 px-3.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-orange-500/30"
            />
            <Button type="submit" variant="primary">
              <Send className="w-3.5 h-3.5" />
              Send
            </Button>
          </form>
        </Card>

        <Card className="lg:col-span-4 p-4 space-y-3">
          <h3 className="text-sm font-semibold">Suggested Prompts</h3>
          <div className="space-y-2">
            {[
              'Summarize Q4 CRM pipeline and conversions',
              'Analyze pending HR leave approvals and payroll',
              'Give me an executive revenue and expense snapshot',
              'Highlight overdue accounts requiring follow-up',
            ].map((q) => (
              <button
                key={q}
                onClick={() => setPrompt(q)}
                className="w-full text-left p-2.5 rounded-lg text-xs border border-slate-200 dark:border-slate-700 hover:border-orange-400 transition-colors text-slate-700 dark:text-slate-200"
              >
                {q}
              </button>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
