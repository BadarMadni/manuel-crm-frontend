"use client"

import { useEffect, useState, useCallback } from "react"
import DashboardLayout from "@/components/layout/DashboardLayout"
import ConfirmDialog from "@/components/ui/ConfirmDialog"
import Button from "@/components/ui/Button"
import StatCard from "@/components/ui/StatCard"
import PaymentForm, { PaymentFormData } from "@/components/modules/payments/PaymentForm"
import PaymentTable from "@/components/modules/payments/PaymentTable"
import { api } from "@/lib/api"
import { Payment, Project } from "@/types"
import { Plus, ArrowDownCircle, ArrowUpCircle, Wallet } from "lucide-react"
import { formatCurrency } from "@/lib/utils"

const EMPTY: PaymentFormData = { projectId: "", type: "RECEIVED", amount: "", date: new Date().toISOString().split("T")[0], note: "", developerId: "" }

export default function PaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editPayment, setEditPayment] = useState<Payment | null>(null)
  const [form, setForm] = useState<PaymentFormData>(EMPTY)
  const [saving, setSaving] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const [p, proj] = await Promise.all([api.payments.list(), api.projects.list()])
      setPayments(p as Payment[]); setProjects(proj as Project[])
    } finally { setLoading(false) }
  }, [])

  useEffect(() => { load() }, [load])

  const openAdd = () => { setEditPayment(null); setForm(EMPTY); setModalOpen(true) }
  const openEdit = (p: Payment) => {
    setEditPayment(p)
    setForm({ projectId: p.projectId, type: p.type, amount: String(p.amount), date: p.date.split("T")[0], note: p.note || "", developerId: p.developerId || "" })
    setModalOpen(true)
  }

  const handleSave = async () => {
    if (!form.projectId || !form.amount) return
    setSaving(true)
    try {
      editPayment ? await api.payments.update(editPayment.id, form) : await api.payments.create(form)
      setModalOpen(false); load()
    } finally { setSaving(false) }
  }

  const handleDelete = async () => {
    setDeleting(true)
    try { await api.payments.delete(deleteId!); setDeleteId(null); load() }
    finally { setDeleting(false) }
  }

  const totalReceived = payments.filter((p) => p.type === "RECEIVED").reduce((sum, p) => sum + p.amount, 0)
  const totalDevPaid = payments.filter((p) => p.type === "DEVELOPER_PAYMENT").reduce((sum, p) => sum + p.amount, 0)

  return (
    <DashboardLayout title="Payments">
      <div className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard label="Total Received" value={formatCurrency(totalReceived)} icon={ArrowDownCircle} gradient="linear-gradient(135deg,#10b981,#059669)" />
          <StatCard label="Dev Payments" value={formatCurrency(totalDevPaid)} icon={ArrowUpCircle} gradient="linear-gradient(135deg,#f43f5e,#e11d48)" />
          <StatCard label="Net Profit" value={formatCurrency(totalReceived - totalDevPaid)} icon={Wallet} gradient="linear-gradient(135deg,#6366f1,#8b5cf6)" />
        </div>

        <div className="flex justify-end">
          <Button icon={<Plus size={15} />} onClick={openAdd}>Add Payment</Button>
        </div>

        {loading ? (
          <div className="flex justify-center h-48 items-center">
            <div className="w-7 h-7 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <PaymentTable payments={payments} onAdd={openAdd} onEdit={openEdit} onDelete={setDeleteId} />
        )}
      </div>

      <PaymentForm open={modalOpen} onClose={() => setModalOpen(false)} onSave={handleSave} form={form} setForm={setForm} saving={saving} isEdit={!!editPayment} projects={projects} />
      <ConfirmDialog open={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} loading={deleting} message="Delete this payment record?" />
    </DashboardLayout>
  )
}
