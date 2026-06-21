"use client"

import Badge from "@/components/ui/Badge"
import EmptyState from "@/components/ui/EmptyState"
import Button from "@/components/ui/Button"
import { Lead } from "@/types"
import { formatDate } from "@/lib/utils"
import { Edit2, Trash2, ArrowRightCircle, Users, Plus } from "lucide-react"

interface Props {
  leads: Lead[]
  converting: string | null
  onAdd: () => void
  onEdit: (lead: Lead) => void
  onDelete: (id: string) => void
  onConvert: (id: string) => void
}

export default function LeadTable({ leads, converting, onAdd, onEdit, onDelete, onConvert }: Props) {
  if (leads.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
        <EmptyState icon={Users} title="No leads found" description="Add your first lead to get started" action={<Button icon={<Plus size={15} />} onClick={onAdd}>Add Lead</Button>} />
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/50">
              {["Name", "Company", "Email / Phone", "Source", "Status", "Date", "Actions"].map((h) => (
                <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {leads.map((lead, i) => (
              <tr key={lead.id} className="table-row-hover border-b border-slate-50 last:border-0 animate-fade-in-up opacity-0" style={{ animationDelay: `${i * 0.03}s`, animationFillMode: "forwards" }}>
                <td className="px-5 py-3.5">
                  <p className="text-sm font-semibold text-slate-800">{lead.name}</p>
                  {lead.clientId && <span className="text-xs text-green-600 font-medium">Converted</span>}
                </td>
                <td className="px-5 py-3.5 text-sm text-slate-500">{lead.company || "—"}</td>
                <td className="px-5 py-3.5">
                  <p className="text-sm text-slate-600">{lead.email || "—"}</p>
                  <p className="text-xs text-slate-400">{lead.phone || ""}</p>
                </td>
                <td className="px-5 py-3.5 text-sm text-slate-500">{lead.source || "—"}</td>
                <td className="px-5 py-3.5"><Badge status={lead.status} /></td>
                <td className="px-5 py-3.5 text-sm text-slate-400 whitespace-nowrap">{formatDate(lead.createdAt)}</td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-1">
                    {!lead.clientId && (
                      <button onClick={() => onConvert(lead.id)} disabled={converting === lead.id} title="Convert to Client" className="p-1.5 rounded-lg hover:bg-green-50 text-slate-400 hover:text-green-600 transition-colors">
                        <ArrowRightCircle size={15} />
                      </button>
                    )}
                    <button onClick={() => onEdit(lead)} className="p-1.5 rounded-lg hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 transition-colors">
                      <Edit2 size={15} />
                    </button>
                    <button onClick={() => onDelete(lead.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors">
                      <Trash2 size={15} />
                    </button>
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
