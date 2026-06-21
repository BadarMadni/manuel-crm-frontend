"use client"

import { useEffect, useState, useCallback } from "react"
import DashboardLayout from "@/components/layout/DashboardLayout"
import ConfirmDialog from "@/components/ui/ConfirmDialog"
import Button from "@/components/ui/Button"
import InvoiceForm, { InvoiceFormData, LineItem } from "@/components/modules/invoices/InvoiceForm"
import InvoiceTable from "@/components/modules/invoices/InvoiceTable"
import { api } from "@/lib/api"
import { Invoice, Client, Project, InvoiceStatus } from "@/types"
import { Plus } from "lucide-react"
import { formatCurrency, formatDate } from "@/lib/utils"

const EMPTY_FORM: InvoiceFormData = { clientId: "", projectId: "", status: "DRAFT", tax: "0", dueDate: "", notes: "" }
const EMPTY_ITEM: LineItem = { description: "", quantity: 1, unitPrice: 0 }
const STATUS_FILTERS = ["", "DRAFT", "SENT", "PAID"]

function printInvoice(inv: Invoice) {
  const win = window.open("", "_blank")
  if (!win) return
  win.document.write(`<html><head><title>${inv.invoiceNumber}</title><style>body{font-family:Arial,sans-serif;padding:40px;color:#1e293b}.title{font-size:32px;font-weight:bold;color:#6366f1}table{width:100%;border-collapse:collapse;margin:20px 0}th{background:#f8fafc;padding:12px;text-align:left;font-size:12px;text-transform:uppercase;color:#64748b}td{padding:12px;border-bottom:1px solid #f1f5f9;font-size:14px}.total{font-weight:bold;font-size:20px}</style></head><body><div style="display:flex;justify-content:space-between;margin-bottom:40px"><div><div class="title">INVOICE</div><div style="color:#64748b">${inv.invoiceNumber}</div></div><div style="text-align:right"><b style="font-size:18px">${inv.client?.name}</b><br/>${inv.client?.email || ""}${inv.dueDate ? `<br/>Due: ${formatDate(inv.dueDate)}` : ""}</div></div><table><thead><tr><th>Description</th><th>Qty</th><th>Unit Price</th><th>Total</th></tr></thead><tbody>${inv.items.map((it) => `<tr><td>${it.description}</td><td>${it.quantity}</td><td>${formatCurrency(it.unitPrice)}</td><td>${formatCurrency(it.total)}</td></tr>`).join("")}</tbody></table><div style="text-align:right"><div>Subtotal: ${formatCurrency(inv.subtotal)}</div>${inv.tax > 0 ? `<div>Tax: ${formatCurrency(inv.tax)}</div>` : ""}<div class="total" style="margin-top:8px">Total: ${formatCurrency(inv.total)}</div></div>${inv.notes ? `<div style="margin-top:40px;color:#94a3b8;font-size:12px">Notes: ${inv.notes}</div>` : ""}</body></html>`)
  win.document.close(); win.print()
}

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [clients, setClients] = useState<Client[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [filterStatus, setFilterStatus] = useState("")
  const [modalOpen, setModalOpen] = useState(false)
  const [editInvoice, setEditInvoice] = useState<Invoice | null>(null)
  const [form, setForm] = useState<InvoiceFormData>(EMPTY_FORM)
  const [items, setItems] = useState<LineItem[]>([{ ...EMPTY_ITEM }])
  const [saving, setSaving] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const params: Record<string, string> = {}
      if (filterStatus) params.status = filterStatus
      const [inv, c, p] = await Promise.all([api.invoices.list(params), api.clients.list(), api.projects.list()])
      setInvoices(inv as Invoice[]); setClients(c as Client[]); setProjects(p as Project[])
    } finally { setLoading(false) }
  }, [filterStatus])

  useEffect(() => { load() }, [load])

  const openAdd = () => { setEditInvoice(null); setForm(EMPTY_FORM); setItems([{ ...EMPTY_ITEM }]); setModalOpen(true) }
  const openEdit = (inv: Invoice) => {
    setEditInvoice(inv)
    setForm({ clientId: inv.clientId, projectId: inv.projectId || "", status: inv.status, tax: String(inv.tax > 0 ? Math.round((inv.tax / inv.subtotal) * 100) : 0), dueDate: inv.dueDate?.split("T")[0] || "", notes: inv.notes || "" })
    setItems(inv.items.map((it) => ({ description: it.description, quantity: it.quantity, unitPrice: it.unitPrice })))
    setModalOpen(true)
  }

  const handleSave = async () => {
    if (!form.clientId || items.length === 0) return
    setSaving(true)
    try {
      const payload = { ...form, items, tax: parseFloat(form.tax) || 0 }
      editInvoice ? await api.invoices.update(editInvoice.id, payload) : await api.invoices.create(payload)
      setModalOpen(false); load()
    } finally { setSaving(false) }
  }

  const handleDelete = async () => {
    setDeleting(true)
    try { await api.invoices.delete(deleteId!); setDeleteId(null); load() }
    finally { setDeleting(false) }
  }

  return (
    <DashboardLayout title="Invoices">
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex gap-2 flex-wrap">
            {STATUS_FILTERS.map((s) => (
              <button key={s} onClick={() => setFilterStatus(s)} className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${filterStatus === s ? "text-white shadow-sm" : "bg-white text-slate-500 border border-slate-200 hover:bg-slate-50"}`} style={filterStatus === s ? { background: "linear-gradient(135deg, #6366f1, #8b5cf6)" } : {}}>
                {s || "All"}
              </button>
            ))}
          </div>
          <Button icon={<Plus size={15} />} onClick={openAdd}>New Invoice</Button>
        </div>

        {loading ? (
          <div className="flex justify-center h-48 items-center">
            <div className="w-7 h-7 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <InvoiceTable invoices={invoices} onAdd={openAdd} onEdit={openEdit} onDelete={setDeleteId} onPrint={printInvoice} />
        )}
      </div>

      <InvoiceForm open={modalOpen} onClose={() => setModalOpen(false)} saving={saving} isEdit={!!editInvoice} form={form} setForm={setForm} items={items} setItems={setItems} clients={clients} projects={projects} onSave={handleSave} />
      <ConfirmDialog open={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} loading={deleting} message="Delete this invoice permanently?" />
    </DashboardLayout>
  )
}
