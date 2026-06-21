"use client"

import { useEffect, useState, useCallback } from "react"
import DashboardLayout from "@/components/layout/DashboardLayout"
import ConfirmDialog from "@/components/ui/ConfirmDialog"
import Button from "@/components/ui/Button"
import EmptyState from "@/components/ui/EmptyState"
import ClientForm, { ClientFormData } from "@/components/modules/clients/ClientForm"
import ClientCard from "@/components/modules/clients/ClientCard"
import { api } from "@/lib/api"
import { Client } from "@/types"
import { Plus, Search, UserCircle } from "lucide-react"

const EMPTY: ClientFormData = { name: "", email: "", phone: "", company: "", address: "", country: "", notes: "" }

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [modalOpen, setModalOpen] = useState(false)
  const [editClient, setEditClient] = useState<Client | null>(null)
  const [form, setForm] = useState<ClientFormData>(EMPTY)
  const [saving, setSaving] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const params: Record<string, string> = {}
      if (search) params.search = search
      setClients(await api.clients.list(params) as Client[])
    } finally { setLoading(false) }
  }, [search])

  useEffect(() => { load() }, [load])

  const openAdd = () => { setEditClient(null); setForm(EMPTY); setModalOpen(true) }
  const openEdit = (c: Client) => {
    setEditClient(c)
    setForm({ name: c.name, email: c.email || "", phone: c.phone || "", company: c.company || "", address: c.address || "", country: c.country || "", notes: c.notes || "" })
    setModalOpen(true)
  }

  const handleSave = async () => {
    if (!form.name.trim()) return
    setSaving(true)
    try {
      editClient ? await api.clients.update(editClient.id, form) : await api.clients.create(form)
      setModalOpen(false); load()
    } finally { setSaving(false) }
  }

  const handleDelete = async () => {
    setDeleting(true)
    try { await api.clients.delete(deleteId!); setDeleteId(null); load() }
    finally { setDeleting(false) }
  }

  return (
    <DashboardLayout title="Clients">
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search clients..." className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500" />
          </div>
          <Button icon={<Plus size={15} />} onClick={openAdd}>Add Client</Button>
        </div>

        {loading ? (
          <div className="flex justify-center h-48 items-center">
            <div className="w-7 h-7 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : clients.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
            <EmptyState icon={UserCircle} title="No clients yet" description="Add your first client" action={<Button icon={<Plus size={15} />} onClick={openAdd}>Add Client</Button>} />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {clients.map((c, i) => <ClientCard key={c.id} client={c} index={i} onEdit={openEdit} onDelete={setDeleteId} />)}
          </div>
        )}
      </div>

      <ClientForm open={modalOpen} onClose={() => setModalOpen(false)} onSave={handleSave} form={form} setForm={setForm} saving={saving} isEdit={!!editClient} />
      <ConfirmDialog open={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} loading={deleting} message="Delete this client? Associated data may be affected." />
    </DashboardLayout>
  )
}
