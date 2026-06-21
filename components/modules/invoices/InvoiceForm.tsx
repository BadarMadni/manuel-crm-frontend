"use client"

import { useState } from "react"
import Modal from "@/components/ui/Modal"
import Button from "@/components/ui/Button"
import Input from "@/components/ui/Input"
import Select from "@/components/ui/Select"
import Textarea from "@/components/ui/Textarea"
import { Client, Project, InvoiceStatus } from "@/types"
import { formatCurrency } from "@/lib/utils"
import { Plus, Trash2 } from "lucide-react"

const STATUS_OPTIONS = [
  { value: "DRAFT", label: "Draft" },
  { value: "SENT", label: "Sent" },
  { value: "PAID", label: "Paid" },
]

export interface InvoiceFormData {
  clientId: string; projectId: string; status: InvoiceStatus; tax: string; dueDate: string; notes: string
}
export interface LineItem { description: string; quantity: number; unitPrice: number }

interface Props {
  open: boolean; onClose: () => void; saving: boolean; isEdit: boolean
  form: InvoiceFormData; setForm: (f: InvoiceFormData) => void
  items: LineItem[]; setItems: (items: LineItem[]) => void
  clients: Client[]; projects: Project[]
  onSave: () => void
}

export default function InvoiceForm({ open, onClose, saving, isEdit, form, setForm, items, setItems, clients, projects, onSave }: Props) {
  const clientProjects = projects.filter((p) => p.clientId === form.clientId)
  const subtotal = items.reduce((sum, it) => sum + it.quantity * it.unitPrice, 0)
  const taxAmt = (subtotal * (parseFloat(form.tax) || 0)) / 100
  const total = subtotal + taxAmt

  const addItem = () => setItems([...items, { description: "", quantity: 1, unitPrice: 0 }])
  const removeItem = (i: number) => setItems(items.filter((_, idx) => idx !== i))
  const updateItem = (i: number, field: keyof LineItem, val: string | number) => {
    const updated = [...items]; updated[i] = { ...updated[i], [field]: val }; setItems(updated)
  }

  return (
    <Modal open={open} onClose={onClose} title={isEdit ? "Edit Invoice" : "New Invoice"} size="lg">
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select label="Client" required value={form.clientId} onChange={(v) => setForm({ ...form, clientId: v, projectId: "" })} options={clients.map((c) => ({ value: c.id, label: c.name }))} placeholder="Select client" />
          <Select label="Project (Optional)" value={form.projectId} onChange={(v) => setForm({ ...form, projectId: v })} options={clientProjects.map((p) => ({ value: p.id, label: p.title }))} placeholder="Select project" />
          <Select label="Status" value={form.status} onChange={(v) => setForm({ ...form, status: v as InvoiceStatus })} options={STATUS_OPTIONS} />
          <Input label="Due Date" type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-slate-700">Line Items</label>
            <Button variant="ghost" size="sm" icon={<Plus size={13} />} onClick={addItem}>Add Item</Button>
          </div>
          {items.map((item, i) => (
            <div key={i} className="mb-3 p-3 sm:p-0 bg-slate-50 sm:bg-transparent rounded-xl sm:rounded-none space-y-2 sm:space-y-0 sm:flex sm:gap-2 sm:items-center">
              <input value={item.description} onChange={(e) => updateItem(i, "description", e.target.value)} placeholder="Description" className="w-full sm:flex-1 px-3 py-2 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
              <div className="flex gap-2 items-center">
                <input type="number" min="1" value={item.quantity} onChange={(e) => updateItem(i, "quantity", parseFloat(e.target.value) || 1)} className="w-16 px-2 py-2 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none text-center" placeholder="Qty" />
                <input type="number" min="0" step="0.01" value={item.unitPrice} onChange={(e) => updateItem(i, "unitPrice", parseFloat(e.target.value) || 0)} className="flex-1 sm:w-24 px-2 py-2 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none" placeholder="Price" />
                <span className="text-sm font-semibold text-slate-700 w-16 text-right shrink-0">{formatCurrency(item.quantity * item.unitPrice)}</span>
                {items.length > 1 && <button onClick={() => removeItem(i)} className="p-2 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 shrink-0"><Trash2 size={14} /></button>}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-slate-50 rounded-xl p-4 space-y-2">
          <div className="flex justify-between text-sm text-slate-600"><span>Subtotal</span><span className="font-medium">{formatCurrency(subtotal)}</span></div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-600">Tax</span>
              <input type="number" min="0" max="100" value={form.tax} onChange={(e) => setForm({ ...form, tax: e.target.value })} className="w-16 px-2 py-1 text-sm rounded-lg border border-slate-200 bg-white focus:outline-none text-center" />
              <span className="text-sm text-slate-500">%</span>
            </div>
            <span className="text-sm font-medium text-slate-700">{formatCurrency(taxAmt)}</span>
          </div>
          <div className="flex justify-between text-base font-bold text-slate-800 pt-1 border-t border-slate-200"><span>Total</span><span>{formatCurrency(total)}</span></div>
        </div>

        <Textarea label="Notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Payment terms, notes..." rows={2} />
        <div className="flex gap-3 pt-2">
          <Button variant="outline" className="flex-1" onClick={onClose}>Cancel</Button>
          <Button className="flex-1" onClick={onSave} loading={saving}>{isEdit ? "Update" : "Create Invoice"}</Button>
        </div>
      </div>
    </Modal>
  )
}
