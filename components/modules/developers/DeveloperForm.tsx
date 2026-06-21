"use client"

import Modal from "@/components/ui/Modal"
import Button from "@/components/ui/Button"
import Input from "@/components/ui/Input"
import Textarea from "@/components/ui/Textarea"

export interface DeveloperFormData {
  name: string; email: string; phone: string; skills: string; notes: string
}

interface Props {
  open: boolean; onClose: () => void; onSave: () => void
  form: DeveloperFormData; setForm: (f: DeveloperFormData) => void
  saving: boolean; isEdit: boolean
}

export default function DeveloperForm({ open, onClose, onSave, form, setForm, saving, isEdit }: Props) {
  const set = (key: keyof DeveloperFormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [key]: e.target.value })

  return (
    <Modal open={open} onClose={onClose} title={isEdit ? "Edit Developer" : "Add New Developer"}>
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2"><Input label="Full Name" required value={form.name} onChange={set("name")} placeholder="John Doe" /></div>
          <Input label="Email" type="email" value={form.email} onChange={set("email")} placeholder="dev@example.com" />
          <Input label="Phone" value={form.phone} onChange={set("phone")} placeholder="+1 234 567 890" />
          <div className="sm:col-span-2"><Input label="Skills (comma separated)" value={form.skills} onChange={set("skills")} placeholder="React, Node.js, Python..." /></div>
          <div className="sm:col-span-2"><Textarea label="Notes" value={form.notes} onChange={set("notes")} placeholder="Additional notes..." /></div>
        </div>
        <div className="flex gap-3 pt-2">
          <Button variant="outline" className="flex-1" onClick={onClose}>Cancel</Button>
          <Button className="flex-1" onClick={onSave} loading={saving}>{isEdit ? "Update" : "Add Developer"}</Button>
        </div>
      </div>
    </Modal>
  )
}
