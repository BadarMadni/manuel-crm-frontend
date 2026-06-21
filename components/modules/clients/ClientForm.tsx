"use client"

import Modal from "@/components/ui/Modal"
import Button from "@/components/ui/Button"
import Input from "@/components/ui/Input"
import Textarea from "@/components/ui/Textarea"

export interface ClientFormData {
  name: string; email: string; phone: string; company: string
  address: string; country: string; notes: string
}

interface Props {
  open: boolean; onClose: () => void; onSave: () => void
  form: ClientFormData; setForm: (f: ClientFormData) => void
  saving: boolean; isEdit: boolean
}

export default function ClientForm({ open, onClose, onSave, form, setForm, saving, isEdit }: Props) {
  const set = (key: keyof ClientFormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [key]: e.target.value })

  return (
    <Modal open={open} onClose={onClose} title={isEdit ? "Edit Client" : "Add New Client"}>
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2"><Input label="Full Name" required value={form.name} onChange={set("name")} placeholder="John Doe" /></div>
          <Input label="Email" type="email" value={form.email} onChange={set("email")} placeholder="john@example.com" />
          <Input label="Phone" value={form.phone} onChange={set("phone")} placeholder="+1 234 567 890" />
          <Input label="Company" value={form.company} onChange={set("company")} placeholder="Company name" />
          <Input label="Country" value={form.country} onChange={set("country")} placeholder="USA" />
          <div className="sm:col-span-2"><Textarea label="Address" value={form.address} onChange={set("address")} placeholder="Street address..." rows={2} /></div>
          <div className="sm:col-span-2"><Textarea label="Notes" value={form.notes} onChange={set("notes")} placeholder="Additional notes..." /></div>
        </div>
        <div className="flex gap-3 pt-2">
          <Button variant="outline" className="flex-1" onClick={onClose}>Cancel</Button>
          <Button className="flex-1" onClick={onSave} loading={saving}>{isEdit ? "Update" : "Add Client"}</Button>
        </div>
      </div>
    </Modal>
  )
}
