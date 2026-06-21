"use client"

import Modal from "@/components/ui/Modal"
import Button from "@/components/ui/Button"
import Input from "@/components/ui/Input"
import Select from "@/components/ui/Select"
import Textarea from "@/components/ui/Textarea"
import { Project, Developer, PaymentType } from "@/types"

const TYPE_OPTIONS = [
  { value: "RECEIVED", label: "Received (from Client)" },
  { value: "DEVELOPER_PAYMENT", label: "Developer Payment" },
]

export interface PaymentFormData {
  projectId: string
  type: PaymentType
  amount: string
  date: string
  note: string
  developerId?: string
}

interface Props {
  open: boolean
  onClose: () => void
  onSave: () => void
  form: PaymentFormData
  setForm: (f: PaymentFormData) => void
  saving: boolean
  isEdit: boolean
  projects: Project[]
  developers?: Developer[]
}

export default function PaymentForm({ open, onClose, onSave, form, setForm, saving, isEdit, projects, developers }: Props) {
  // Developers assigned to the selected project
  const selectedProject = projects.find((p) => p.id === form.projectId)
  const projectDevs = selectedProject?.developers?.map((d) => d.developer).filter(Boolean) ?? []
  const devOptions = (projectDevs.length > 0 ? projectDevs : (developers ?? [])).map((d) => ({
    value: d!.id,
    label: d!.name,
  }))

  return (
    <Modal open={open} onClose={onClose} title={isEdit ? "Edit Payment" : "Add Payment"} size="sm">
      <div className="space-y-4">
        <Select
          label="Project"
          required
          value={form.projectId}
          onChange={(v) => setForm({ ...form, projectId: v, developerId: "" })}
          options={projects.map((p) => ({ value: p.id, label: `${p.title} — ${p.client?.name ?? ""}` }))}
          placeholder="Select project"
        />
        <Select
          label="Payment Type"
          required
          value={form.type}
          onChange={(v) => setForm({ ...form, type: v as PaymentType, developerId: "" })}
          options={TYPE_OPTIONS}
        />
        {form.type === "DEVELOPER_PAYMENT" && devOptions.length > 0 && (
          <Select
            label="Developer"
            value={form.developerId ?? ""}
            onChange={(v) => setForm({ ...form, developerId: v })}
            options={devOptions}
            placeholder="Select developer"
          />
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Amount (USD)"
            required
            type="number"
            min="0"
            step="0.01"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            placeholder="0.00"
          />
          <Input
            label="Date"
            required
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
        </div>
        <Textarea
          label="Note"
          value={form.note}
          onChange={(e) => setForm({ ...form, note: e.target.value })}
          placeholder="Payment note..."
          rows={2}
        />
        <div className="flex gap-3 pt-2">
          <Button variant="outline" className="flex-1" onClick={onClose}>Cancel</Button>
          <Button className="flex-1" onClick={onSave} loading={saving}>{isEdit ? "Update" : "Add Payment"}</Button>
        </div>
      </div>
    </Modal>
  )
}
