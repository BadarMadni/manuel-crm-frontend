"use client"

import Badge from "@/components/ui/Badge"
import EmptyState from "@/components/ui/EmptyState"
import Button from "@/components/ui/Button"
import { Invoice } from "@/types"
import { formatCurrency, formatDate } from "@/lib/utils"
import { FileText, Edit2, Trash2, Printer, Plus } from "lucide-react"

interface Props {
  invoices: Invoice[]
  onAdd: () => void
  onEdit: (inv: Invoice) => void
  onDelete: (id: string) => void
  onPrint: (inv: Invoice) => void
}

export default function InvoiceTable({ invoices, onAdd, onEdit, onDelete, onPrint }: Props) {
  if (invoices.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
        <EmptyState icon={FileText} title="No invoices yet" description="Create your first invoice for a client" action={<Button icon={<Plus size={15} />} onClick={onAdd}>New Invoice</Button>} />
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/50">
              {["Invoice #", "Client", "Project", "Status", "Total", "Due Date", "Actions"].map((h) => (
                <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {invoices.map((inv, i) => (
              <tr key={inv.id} className="table-row-hover border-b border-slate-50 last:border-0 animate-fade-in-up opacity-0" style={{ animationDelay: `${i * 0.03}s`, animationFillMode: "forwards" }}>
                <td className="px-5 py-3.5 text-sm font-mono font-semibold text-indigo-600">{inv.invoiceNumber}</td>
                <td className="px-5 py-3.5 text-sm font-medium text-slate-700">{inv.client?.name}</td>
                <td className="px-5 py-3.5 text-sm text-slate-500">{inv.project?.title || "—"}</td>
                <td className="px-5 py-3.5"><Badge status={inv.status} /></td>
                <td className="px-5 py-3.5 text-sm font-bold text-slate-800">{formatCurrency(inv.total)}</td>
                <td className="px-5 py-3.5 text-sm text-slate-400 whitespace-nowrap">{formatDate(inv.dueDate)}</td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-1">
                    <button onClick={() => onPrint(inv)} className="p-1.5 rounded-lg hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 transition-colors" title="Print / PDF"><Printer size={15} /></button>
                    <button onClick={() => onEdit(inv)} className="p-1.5 rounded-lg hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 transition-colors"><Edit2 size={15} /></button>
                    <button onClick={() => onDelete(inv.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors"><Trash2 size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
