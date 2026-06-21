"use client"

import EmptyState from "@/components/ui/EmptyState"
import Button from "@/components/ui/Button"
import { Payment } from "@/types"
import { formatCurrency, formatDate } from "@/lib/utils"
import { Wallet, ArrowDownCircle, ArrowUpCircle, Edit2, Trash2, Plus } from "lucide-react"

interface Props {
  payments: Payment[]
  onAdd: () => void
  onEdit: (p: Payment) => void
  onDelete: (id: string) => void
}

export default function PaymentTable({ payments, onAdd, onEdit, onDelete }: Props) {
  if (payments.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
        <EmptyState icon={Wallet} title="No payments yet" description="Record your first payment" action={<Button icon={<Plus size={15} />} onClick={onAdd}>Add Payment</Button>} />
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/50">
              {["Type", "Project", "Client", "Amount", "Date", "Note", "Actions"].map((h) => (
                <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {payments.map((p, i) => (
              <tr key={p.id} className="table-row-hover border-b border-slate-50 last:border-0 animate-fade-in-up opacity-0" style={{ animationDelay: `${i * 0.03}s`, animationFillMode: "forwards" }}>
                <td className="px-5 py-3.5">
                  {p.type === "RECEIVED"
                    ? <span className="flex items-center gap-1.5 text-sm font-medium text-green-600"><ArrowDownCircle size={14} />Received</span>
                    : <span className="flex items-center gap-1.5 text-sm font-medium text-red-500"><ArrowUpCircle size={14} />Dev Payment</span>
                  }
                </td>
                <td className="px-5 py-3.5 text-sm font-medium text-slate-700">{(p.project as any)?.title || "—"}</td>
                <td className="px-5 py-3.5 text-sm text-slate-500">{(p.project as any)?.client?.name || "—"}</td>
                <td className="px-5 py-3.5 text-sm font-bold text-slate-800">{formatCurrency(p.amount)}</td>
                <td className="px-5 py-3.5 text-sm text-slate-400 whitespace-nowrap">{formatDate(p.date)}</td>
                <td className="px-5 py-3.5 text-sm text-slate-500 max-w-xs truncate">{p.note || "—"}</td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-1">
                    <button onClick={() => onEdit(p)} className="p-1.5 rounded-lg hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 transition-colors"><Edit2 size={15} /></button>
                    <button onClick={() => onDelete(p.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors"><Trash2 size={15} /></button>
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
