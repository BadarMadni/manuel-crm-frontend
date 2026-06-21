"use client"

import { useEffect, useState, useCallback } from "react"
import DashboardLayout from "@/components/layout/DashboardLayout"
import ConfirmDialog from "@/components/ui/ConfirmDialog"
import Button from "@/components/ui/Button"
import LeadForm, { LeadFormData } from "@/components/modules/leads/LeadForm"
import LeadTable from "@/components/modules/leads/LeadTable"
import { api } from "@/lib/api"
import { Lead } from "@/types"
import { Plus, Search } from "lucide-react"

const EMPTY: LeadFormData = { name: "", email: "", phone: "", company: "", source: "", status: "NEW", notes: "" }
const STATUS_OPTIONS = ["", "NEW", "CONTACTED", "PROPOSAL_SENT", "WON", "LOST"]

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [filterStatus, setFilterStatus] = useState("")
  const [modalOpen, setModalOpen] = useState(false)
  const [editLead, setEditLead] = useState<Lead | null>(null)
  const [form, setForm] = useState<LeadFormData>(EMPTY)
  const [saving, setSaving] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [converting, setConverting] = useState<string | null>(null)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const params: Record<string, string> = {}
      if (search) params.search = search
      if (filterStatus) params.status = filterStatus
      setLeads(await api.leads.list(params) as Lead[])
    } finally { setLoading(false) }
  }, [search, filterStatus])

  useEffect(() => { load() }, [load])

  const openAdd = () => { setEditLead(null); setForm(EMPTY); setModalOpen(true) }
  const openEdit = (lead: Lead) => {
    setEditLead(lead)
    setForm({ name: lead.name, email: lead.email || "", phone: lead.phone || "", company: lead.company || "", source: lead.source || "", status: lead.status, notes: lead.notes || "" })
    setModalOpen(true)
  }

  const handleSave = async () => {
    if (!form.name.trim()) return
    setSaving(true)
    try {
      editLead ? await api.leads.update(editLead.id, form) : await api.leads.create(form)
      setModalOpen(false); load()
    } finally { setSaving(false) }
  }

  const handleDelete = async () => {
    setDeleting(true)
    try { await api.leads.delete(deleteId!); setDeleteId(null); load() }
    finally { setDeleting(false) }
  }

  const handleConvert = async (id: string) => {
    setConverting(id)
    try { await api.leads.convert(id); load() }
    finally { setConverting(null) }
  }

  return (
    <DashboardLayout title="Leads">
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search leads..." className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500" />
          </div>
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-3 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none">
            <option value="">All Status</option>
            {STATUS_OPTIONS.slice(1).map((s) => <option key={s} value={s}>{s.replace("_", " ")}</option>)}
          </select>
          <Button icon={<Plus size={15} />} onClick={openAdd}>Add Lead</Button>
        </div>

        {loading ? (
          <div className="flex justify-center h-48 items-center">
            <div className="w-7 h-7 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <LeadTable leads={leads} converting={converting} onAdd={openAdd} onEdit={openEdit} onDelete={setDeleteId} onConvert={handleConvert} />
        )}
      </div>

      <LeadForm open={modalOpen} onClose={() => setModalOpen(false)} onSave={handleSave} form={form} setForm={setForm} saving={saving} isEdit={!!editLead} />
      <ConfirmDialog open={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} loading={deleting} message="Delete this lead? This action cannot be undone." />
    </DashboardLayout>
  )
}
