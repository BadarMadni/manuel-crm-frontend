"use client"

import Modal from "@/components/ui/Modal"
import Button from "@/components/ui/Button"
import Input from "@/components/ui/Input"
import Select from "@/components/ui/Select"
import Textarea from "@/components/ui/Textarea"
import { Lead, LeadStatus } from "@/types"

const STATUS_OPTIONS = [
  { value: "NEW", label: "New" },
  { value: "CONTACTED", label: "Contacted" },
  { value: "PROPOSAL_SENT", label: "Proposal Sent" },
  { value: "WON", label: "Won" },
  { value: "LOST", label: "Lost" },
]
const SOURCE_OPTIONS = [
  { value: "Referral", label: "Referral" },
  { value: "Website", label: "Website" },
  { value: "Social Media", label: "Social Media" },
  { value: "Cold Outreach", label: "Cold Outreach" },
  { value: "Other", label: "Other" },
]

export interface LeadFormData {
  name: string; email: string; phone: string; company: string
  source: string; status: LeadStatus; notes: string
}

interface Props {
  open: boolean
  onClose: () => void
  onSave: () => void
  form: LeadFormData
  setForm: (f: LeadFormData) => void
  saving: boolean
  isEdit: boolean
}

export default function LeadForm({ open, onClose, onSave, form, setForm, saving, isEdit }: Props) {
  const set = (key: keyof LeadFormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [key]: e.target.value })

  return (
    <Modal open={open} onClose={onClose} title={isEdit ? "Edit Lead" : "Add New Lead"}>
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <Input label="Full Name" required value={form.name} onChange={set("name")} placeholder="John Doe" />
          </div>
          <Input label="Email" type="email" value={form.email} onChange={set("email")} placeholder="john@example.com" />
          <Input label="Phone" value={form.phone} onChange={set("phone")} placeholder="+1 234 567 890" />
          <Input label="Company" value={form.company} onChange={set("company")} placeholder="Company name" />
          <Select label="Source" value={form.source} onChange={(v) => setForm({ ...form, source: v })} options={SOURCE_OPTIONS} placeholder="Select source" />
          <div className="sm:col-span-2">
            <Select label="Status" value={form.status} onChange={(v) => setForm({ ...form, status: v as LeadStatus })} options={STATUS_OPTIONS} />
          </div>
          <div className="sm:col-span-2">
            <Textarea label="Notes" value={form.notes} onChange={set("notes")} placeholder="Additional notes..." />
          </div>
        </div>
        <div className="flex gap-3 pt-2">
          <Button variant="outline" className="flex-1" onClick={onClose}>Cancel</Button>
          <Button className="flex-1" onClick={onSave} loading={saving}>{isEdit ? "Update" : "Add Lead"}</Button>
        </div>
      </div>
    </Modal>
  )
}
