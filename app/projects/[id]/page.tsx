"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import DashboardLayout from "@/components/layout/DashboardLayout"
import Modal from "@/components/ui/Modal"
import Button from "@/components/ui/Button"
import Input from "@/components/ui/Input"
import Select from "@/components/ui/Select"
import Textarea from "@/components/ui/Textarea"
import Badge from "@/components/ui/Badge"
import ConfirmDialog from "@/components/ui/ConfirmDialog"
import { api } from "@/lib/api"
import { formatCurrency, formatDate } from "@/lib/utils"
import { Project, Payment, PaymentType } from "@/types"
import StatCard from "@/components/ui/StatCard"
import {
  ArrowLeft, DollarSign, ArrowDownCircle, ArrowUpCircle,
  Plus, Trash2, Edit2, TrendingUp, ShieldCheck, Clock,
} from "lucide-react"

const PAYMENT_TYPE_OPTIONS = [
  { value: "RECEIVED", label: "Received (from Client)" },
  { value: "DEVELOPER_PAYMENT", label: "Developer Payment" },
]

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const [project, setProject] = useState<Project | null>(null)
  const [loading, setLoading] = useState(true)
  const [paymentModal, setPaymentModal] = useState(false)
  const [paymentForm, setPaymentForm] = useState({ type: "RECEIVED" as PaymentType, amount: "", date: new Date().toISOString().split("T")[0], note: "", developerId: "" })
  const [savingPayment, setSavingPayment] = useState(false)
  const [deletePaymentId, setDeletePaymentId] = useState<string | null>(null)
  const [deletingPayment, setDeletingPayment] = useState(false)

  const load = async () => {
    setLoading(true)
    try {
      const data = await api.projects.get(id) as Project
      setProject(data)
    } finally { setLoading(false) }
  }

  useEffect(() => { load() }, [id])

  const handleAddPayment = async () => {
    if (!paymentForm.amount) return
    setSavingPayment(true)
    try {
      await api.payments.create({ ...paymentForm, projectId: id, amount: parseFloat(paymentForm.amount) })
      setPaymentModal(false)
      setPaymentForm({ type: "RECEIVED", amount: "", date: new Date().toISOString().split("T")[0], note: "", developerId: "" })
      load()
    } finally { setSavingPayment(false) }
  }

  const handleDeletePayment = async () => {
    if (!deletePaymentId) return
    setDeletingPayment(true)
    try { await api.payments.delete(deletePaymentId); setDeletePaymentId(null); load() }
    finally { setDeletingPayment(false) }
  }

  if (loading) {
    return (
      <DashboardLayout title="Project Details">
        <div className="flex items-center justify-center h-64">
          <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
        </div>
      </DashboardLayout>
    )
  }

  if (!project) {
    return (
      <DashboardLayout title="Project Not Found">
        <div className="text-center py-20">
          <p className="text-slate-500">Project not found</p>
          <Button className="mt-4" onClick={() => router.push("/projects")}>Back to Projects</Button>
        </div>
      </DashboardLayout>
    )
  }

  const f = project.financials
  const payments = project.payments || []
  const received = payments.filter((p) => p.type === "RECEIVED")
  const devPayments = payments.filter((p) => p.type === "DEVELOPER_PAYMENT")

  return (
    <DashboardLayout title={project.title}>
      <div className="space-y-6">
        {/* Back + Header */}
        <div className="flex items-center gap-3">
          <Link href="/projects" className="p-2 rounded-xl hover:bg-slate-200 text-slate-500 transition-colors">
            <ArrowLeft size={18} />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-800">{project.title}</h1>
              <Badge status={project.status} />
            </div>
            <p className="text-sm text-slate-400">{project.client?.name}</p>
          </div>
        </div>

        {/* Financials */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <StatCard label="Total Value" value={formatCurrency(f?.totalValue || 0)} icon={DollarSign} gradient="linear-gradient(135deg,#4f46e5,#6366f1)" index={0} />
          <StatCard label="Received" value={formatCurrency(f?.totalReceived || 0)} icon={ArrowDownCircle} gradient="linear-gradient(135deg,#10b981,#059669)" index={1} />
          <StatCard label="Pending" value={formatCurrency(f?.totalPending || 0)} icon={Clock} gradient="linear-gradient(135deg,#f59e0b,#d97706)" index={2} />
          <StatCard label="Profit" value={formatCurrency(f?.profit || 0)} icon={TrendingUp} gradient="linear-gradient(135deg,#34d399,#10b981)" index={3} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Project Info */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <h2 className="text-sm font-semibold text-slate-700 mb-4">Project Info</h2>
            <div className="space-y-3 text-sm">
              {[
                { label: "Client", value: project.client?.name },
                { label: "Start Date", value: formatDate(project.startDate) },
                { label: "Deadline", value: formatDate(project.deadline) },
                { label: "Delivery Date", value: formatDate(project.deliveryDate) },
                { label: "Support Duration", value: project.supportDuration ? `${project.supportDuration} month(s)` : "None" },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between">
                  <span className="text-slate-400">{label}</span>
                  <span className="text-slate-700 font-medium text-right max-w-[60%]">{value || "—"}</span>
                </div>
              ))}
              {project.description && (
                <div className="pt-2 border-t border-slate-100">
                  <p className="text-slate-400 mb-1">Description</p>
                  <p className="text-slate-600 text-xs">{project.description}</p>
                </div>
              )}
            </div>

            {/* Support Period */}
            {project.supportPeriod && (
              <div className="mt-4 pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2 mb-2">
                  <ShieldCheck size={14} className="text-green-600" />
                  <span className="text-sm font-semibold text-slate-700">Support Period</span>
                </div>
                <div className="bg-green-50 rounded-xl p-3 text-sm">
                  <p className="text-green-700">{formatDate(project.supportPeriod.startDate)} — {formatDate(project.supportPeriod.endDate)}</p>
                </div>
              </div>
            )}

            {/* Developers */}
            {project.developers && project.developers.length > 0 && (
              <div className="mt-4 pt-4 border-t border-slate-100">
                <p className="text-sm font-semibold text-slate-700 mb-3">Developers</p>
                {project.developers.map((d) => (
                  <div key={d.id} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                    <div>
                      <p className="text-sm font-medium text-slate-700">{d.developer?.name}</p>
                      <p className="text-xs text-slate-400">Agreed: {formatCurrency(d.agreedAmount)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-slate-500">Paid: {formatCurrency(d.paidAmount)}</p>
                      <p className="text-xs text-orange-500">Due: {formatCurrency(d.agreedAmount - d.paidAmount)}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Payments */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-slate-700">Payment History</h2>
              <Button size="sm" icon={<Plus size={13} />} onClick={() => setPaymentModal(true)}>Add Payment</Button>
            </div>

            {payments.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-slate-400">
                <DollarSign size={28} className="mb-2 opacity-40" />
                <p className="text-sm">No payments recorded yet</p>
              </div>
            ) : (
              <div className="space-y-2">
                {payments.map((p) => (
                  <div key={p.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors">
                    <div className="flex items-center gap-3">
                      {p.type === "RECEIVED" ? (
                        <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
                          <ArrowDownCircle size={15} className="text-green-600" />
                        </div>
                      ) : (
                        <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center">
                          <ArrowUpCircle size={15} className="text-red-500" />
                        </div>
                      )}
                      <div>
                        <p className="text-sm font-semibold text-slate-700">{formatCurrency(p.amount)}</p>
                        <p className="text-xs text-slate-400">{formatDate(p.date)}{p.note ? ` · ${p.note}` : ""}</p>
                      </div>
                    </div>
                    <button onClick={() => setDeletePaymentId(p.id)} className="p-1.5 rounded-lg hover:bg-red-100 text-slate-400 hover:text-red-500 transition-colors">
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <Modal open={paymentModal} onClose={() => setPaymentModal(false)} title="Add Payment" size="sm">
        <div className="space-y-4">
          <Select label="Type" value={paymentForm.type} onChange={(v) => setPaymentForm({ ...paymentForm, type: v as PaymentType, developerId: "" })} options={PAYMENT_TYPE_OPTIONS} />
          {paymentForm.type === "DEVELOPER_PAYMENT" && project.developers && project.developers.length > 0 && (
            <Select
              label="Developer"
              value={paymentForm.developerId}
              onChange={(v) => setPaymentForm({ ...paymentForm, developerId: v })}
              options={project.developers.map((d) => ({ value: d.developerId, label: `${d.developer?.name} (Agreed: $${d.agreedAmount} · Paid: $${d.paidAmount})` }))}
              placeholder="Select developer"
            />
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input label="Amount (USD)" required type="number" min="0" step="0.01" value={paymentForm.amount} onChange={(e) => setPaymentForm({ ...paymentForm, amount: e.target.value })} placeholder="0.00" />
            <Input label="Date" required type="date" value={paymentForm.date} onChange={(e) => setPaymentForm({ ...paymentForm, date: e.target.value })} />
          </div>
          <Textarea label="Note" value={paymentForm.note} onChange={(e) => setPaymentForm({ ...paymentForm, note: e.target.value })} placeholder="Payment note..." rows={2} />
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={() => setPaymentModal(false)}>Cancel</Button>
            <Button className="flex-1" onClick={handleAddPayment} loading={savingPayment}>Add Payment</Button>
          </div>
        </div>
      </Modal>

      <ConfirmDialog open={!!deletePaymentId} onClose={() => setDeletePaymentId(null)} onConfirm={handleDeletePayment} loading={deletingPayment} message="Delete this payment record?" />
    </DashboardLayout>
  )
}
