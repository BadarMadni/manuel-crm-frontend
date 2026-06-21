"use client"

import { useEffect, useState, useCallback } from "react"
import DashboardLayout from "@/components/layout/DashboardLayout"
import ConfirmDialog from "@/components/ui/ConfirmDialog"
import Button from "@/components/ui/Button"
import EmptyState from "@/components/ui/EmptyState"
import DeveloperForm, { DeveloperFormData } from "@/components/modules/developers/DeveloperForm"
import DeveloperCard from "@/components/modules/developers/DeveloperCard"
import { api } from "@/lib/api"
import { Developer } from "@/types"
import { Plus, Search, Code2 } from "lucide-react"

const EMPTY: DeveloperFormData = { name: "", email: "", phone: "", skills: "", notes: "" }

export default function DevelopersPage() {
  const [developers, setDevelopers] = useState<Developer[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [modalOpen, setModalOpen] = useState(false)
  const [editDev, setEditDev] = useState<Developer | null>(null)
  const [form, setForm] = useState<DeveloperFormData>(EMPTY)
  const [saving, setSaving] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const params: Record<string, string> = {}
      if (search) params.search = search
      setDevelopers(await api.developers.list(params) as Developer[])
    } finally { setLoading(false) }
  }, [search])

  useEffect(() => { load() }, [load])

  const openAdd = () => { setEditDev(null); setForm(EMPTY); setModalOpen(true) }
  const openEdit = (d: Developer) => {
    setEditDev(d)
    setForm({ name: d.name, email: d.email || "", phone: d.phone || "", skills: d.skills || "", notes: d.notes || "" })
    setModalOpen(true)
  }

  const handleSave = async () => {
    if (!form.name.trim()) return
    setSaving(true)
    try {
      editDev ? await api.developers.update(editDev.id, form) : await api.developers.create(form)
      setModalOpen(false); load()
    } finally { setSaving(false) }
  }

  const handleDelete = async () => {
    setDeleting(true)
    try { await api.developers.delete(deleteId!); setDeleteId(null); load() }
    finally { setDeleting(false) }
  }

  return (
    <DashboardLayout title="Developers">
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search developers..." className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500" />
          </div>
          <Button icon={<Plus size={15} />} onClick={openAdd}>Add Developer</Button>
        </div>

        {loading ? (
          <div className="flex justify-center h-48 items-center">
            <div className="w-7 h-7 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : developers.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
            <EmptyState icon={Code2} title="No developers yet" description="Add developers to assign to projects" action={<Button icon={<Plus size={15} />} onClick={openAdd}>Add Developer</Button>} />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {developers.map((d, i) => <DeveloperCard key={d.id} developer={d} index={i} onEdit={openEdit} onDelete={setDeleteId} />)}
          </div>
        )}
      </div>

      <DeveloperForm open={modalOpen} onClose={() => setModalOpen(false)} onSave={handleSave} form={form} setForm={setForm} saving={saving} isEdit={!!editDev} />
      <ConfirmDialog open={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} loading={deleting} message="Delete this developer?" />
    </DashboardLayout>
  )
}
