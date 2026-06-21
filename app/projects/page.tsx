"use client"

import { useEffect, useState, useCallback } from "react"
import DashboardLayout from "@/components/layout/DashboardLayout"
import ConfirmDialog from "@/components/ui/ConfirmDialog"
import Button from "@/components/ui/Button"
import EmptyState from "@/components/ui/EmptyState"
import ProjectForm, { ProjectFormData, DevEntry } from "@/components/modules/projects/ProjectForm"
import ProjectCard from "@/components/modules/projects/ProjectCard"
import { api } from "@/lib/api"
import { Project, Client, Developer, ProjectStatus } from "@/types"
import { Plus, Search, FolderKanban } from "lucide-react"

const EMPTY: ProjectFormData = { title: "", description: "", clientId: "", status: "ONGOING", startDate: "", deadline: "", deliveryDate: "", totalValue: "", notes: "", supportDuration: "" }
const STATUS_OPTS = ["ONGOING", "DELIVERED", "COMPLETED", "PAUSED", "CANCELLED"]

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [clients, setClients] = useState<Client[]>([])
  const [developers, setDevelopers] = useState<Developer[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [filterStatus, setFilterStatus] = useState("")
  const [modalOpen, setModalOpen] = useState(false)
  const [editProject, setEditProject] = useState<Project | null>(null)
  const [form, setForm] = useState<ProjectFormData>(EMPTY)
  const [devEntries, setDevEntries] = useState<DevEntry[]>([])
  const [saving, setSaving] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const params: Record<string, string> = {}
      if (search) params.search = search
      if (filterStatus) params.status = filterStatus
      const [p, c, d] = await Promise.all([api.projects.list(params), api.clients.list(), api.developers.list()])
      setProjects(p as Project[]); setClients(c as Client[]); setDevelopers(d as Developer[])
    } finally { setLoading(false) }
  }, [search, filterStatus])

  useEffect(() => { load() }, [load])

  const openAdd = () => { setEditProject(null); setForm(EMPTY); setDevEntries([]); setModalOpen(true) }
  const openEdit = (p: Project) => {
    setEditProject(p)
    setForm({ title: p.title, description: p.description || "", clientId: p.clientId, status: p.status, startDate: p.startDate?.split("T")[0] || "", deadline: p.deadline?.split("T")[0] || "", deliveryDate: p.deliveryDate?.split("T")[0] || "", totalValue: String(p.totalValue), notes: p.notes || "", supportDuration: p.supportDuration ? String(p.supportDuration) : "" })
    setDevEntries(p.developers?.map((d) => ({ developerId: d.developerId, agreedAmount: String(d.agreedAmount) })) || [])
    setModalOpen(true)
  }

  const handleSave = async () => {
    if (!form.title.trim() || !form.clientId) return
    setSaving(true)
    try {
      const payload = { ...form, totalValue: parseFloat(form.totalValue) || 0, supportDuration: form.supportDuration ? parseInt(form.supportDuration) : null, developerIds: devEntries.filter((d) => d.developerId).map((d) => ({ developerId: d.developerId, agreedAmount: parseFloat(d.agreedAmount) || 0 })) }
      editProject ? await api.projects.update(editProject.id, payload) : await api.projects.create(payload)
      setModalOpen(false); load()
    } finally { setSaving(false) }
  }

  const handleDelete = async () => {
    setDeleting(true)
    try { await api.projects.delete(deleteId!); setDeleteId(null); load() }
    finally { setDeleting(false) }
  }

  return (
    <DashboardLayout title="Projects">
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search projects..." className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500" />
          </div>
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-3 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none">
            <option value="">All Status</option>
            {STATUS_OPTS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <Button icon={<Plus size={15} />} onClick={openAdd}>Add Project</Button>
        </div>

        {loading ? (
          <div className="flex justify-center h-48 items-center">
            <div className="w-7 h-7 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : projects.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
            <EmptyState icon={FolderKanban} title="No projects yet" description="Create your first project" action={<Button icon={<Plus size={15} />} onClick={openAdd}>Add Project</Button>} />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} onEdit={openEdit} onDelete={setDeleteId} />)}
          </div>
        )}
      </div>

      <ProjectForm open={modalOpen} onClose={() => setModalOpen(false)} onSave={handleSave} isEdit={!!editProject} saving={saving} form={form} setForm={setForm} devEntries={devEntries} setDevEntries={setDevEntries} clients={clients} developers={developers} />
      <ConfirmDialog open={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} loading={deleting} message="Delete this project and all its data?" />
    </DashboardLayout>
  )
}
