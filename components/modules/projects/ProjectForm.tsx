"use client"

import Modal from "@/components/ui/Modal"
import Button from "@/components/ui/Button"
import Input from "@/components/ui/Input"
import Select from "@/components/ui/Select"
import Textarea from "@/components/ui/Textarea"
import { Client, Developer, ProjectStatus } from "@/types"
import { Plus, Trash2 } from "lucide-react"

const STATUS_OPTIONS = [
  { value: "ONGOING", label: "Ongoing" }, { value: "DELIVERED", label: "Delivered" },
  { value: "COMPLETED", label: "Completed" }, { value: "PAUSED", label: "Paused" },
  { value: "CANCELLED", label: "Cancelled" },
]
const SUPPORT_OPTIONS = [
  { value: "", label: "No Support" }, { value: "1", label: "1 Month" },
  { value: "2", label: "2 Months" }, { value: "3", label: "3 Months" }, { value: "6", label: "6 Months" },
]

export interface ProjectFormData {
  title: string; description: string; clientId: string; status: ProjectStatus
  startDate: string; deadline: string; deliveryDate: string; totalValue: string
  notes: string; supportDuration: string
}
export interface DevEntry { developerId: string; agreedAmount: string }

interface Props {
  open: boolean; onClose: () => void; onSave: () => void; isEdit: boolean; saving: boolean
  form: ProjectFormData; setForm: (f: ProjectFormData) => void
  devEntries: DevEntry[]; setDevEntries: (d: DevEntry[]) => void
  clients: Client[]; developers: Developer[]
}

export default function ProjectForm({ open, onClose, onSave, isEdit, saving, form, setForm, devEntries, setDevEntries, clients, developers }: Props) {
  const set = (key: keyof ProjectFormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [key]: e.target.value })
  const addDev = () => setDevEntries([...devEntries, { developerId: "", agreedAmount: "" }])
  const removeDev = (i: number) => setDevEntries(devEntries.filter((_, idx) => idx !== i))
  const updateDev = (i: number, field: keyof DevEntry, val: string) => { const d = [...devEntries]; d[i] = { ...d[i], [field]: val }; setDevEntries(d) }

  return (
    <Modal open={open} onClose={onClose} title={isEdit ? "Edit Project" : "New Project"} size="lg">
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2"><Input label="Project Title" required value={form.title} onChange={set("title")} placeholder="E-commerce website..." /></div>
          <Select label="Client" required value={form.clientId} onChange={(v) => setForm({ ...form, clientId: v })} options={clients.map((c) => ({ value: c.id, label: c.name }))} placeholder="Select client" />
          <Select label="Status" value={form.status} onChange={(v) => setForm({ ...form, status: v as ProjectStatus })} options={STATUS_OPTIONS} />
          <Input label="Total Value (USD)" type="number" min="0" value={form.totalValue} onChange={set("totalValue")} placeholder="0" />
          <Select label="Support Period" value={form.supportDuration} onChange={(v) => setForm({ ...form, supportDuration: v })} options={SUPPORT_OPTIONS} />
          <Input label="Start Date" type="date" value={form.startDate} onChange={set("startDate")} />
          <Input label="Deadline" type="date" value={form.deadline} onChange={set("deadline")} />
          <div className="sm:col-span-2"><Input label="Delivery Date" type="date" value={form.deliveryDate} onChange={set("deliveryDate")} /></div>
          <div className="sm:col-span-2"><Textarea label="Description" value={form.description} onChange={set("description")} placeholder="Project description..." /></div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-slate-700">Developers</label>
            <Button variant="ghost" size="sm" icon={<Plus size={13} />} onClick={addDev}>Add</Button>
          </div>
          {devEntries.map((entry, i) => (
            <div key={i} className="flex flex-col sm:flex-row gap-2 mb-2">
              <select value={entry.developerId} onChange={(e) => updateDev(i, "developerId", e.target.value)} className="flex-1 px-3 py-2 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20">
                <option value="">Select developer</option>
                {developers.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
              </select>
              <div className="flex gap-2">
                <input type="number" placeholder="Agreed $" value={entry.agreedAmount} onChange={(e) => updateDev(i, "agreedAmount", e.target.value)} className="flex-1 sm:w-28 px-3 py-2 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none" />
                <button onClick={() => removeDev(i)} className="p-2 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 flex-shrink-0"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3 pt-2">
          <Button variant="outline" className="flex-1" onClick={onClose}>Cancel</Button>
          <Button className="flex-1" onClick={onSave} loading={saving}>{isEdit ? "Update" : "Create Project"}</Button>
        </div>
      </div>
    </Modal>
  )
}
