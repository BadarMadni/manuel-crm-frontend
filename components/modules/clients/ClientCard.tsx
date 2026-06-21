"use client"

import Link from "next/link"
import { Client } from "@/types"
import { formatDate } from "@/lib/utils"
import { Building2, Mail, Phone, ExternalLink, Edit2, Trash2 } from "lucide-react"

interface Props {
  client: Client
  index: number
  onEdit: (c: Client) => void
  onDelete: (id: string) => void
}

export default function ClientCard({ client, index, onEdit, onDelete }: Props) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow animate-fade-in-up opacity-0" style={{ animationDelay: `${index * 0.05}s`, animationFillMode: "forwards" }}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold text-base" style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}>
            {client.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="text-slate-800 font-semibold text-sm">{client.name}</h3>
            {client.company && <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5"><Building2 size={11} />{client.company}</p>}
          </div>
        </div>
        <div className="flex gap-1">
          <Link href={`/clients/${client.id}`} className="p-1.5 rounded-lg hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 transition-colors">
            <ExternalLink size={14} />
          </Link>
          <button onClick={() => onEdit(client)} className="p-1.5 rounded-lg hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 transition-colors">
            <Edit2 size={14} />
          </button>
          <button onClick={() => onDelete(client.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors">
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <div className="space-y-1.5">
        {client.email && <div className="flex items-center gap-2 text-xs text-slate-500"><Mail size={12} className="text-slate-400 flex-shrink-0" /><span className="truncate">{client.email}</span></div>}
        {client.phone && <div className="flex items-center gap-2 text-xs text-slate-500"><Phone size={12} className="text-slate-400 flex-shrink-0" /><span>{client.phone}</span></div>}
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex gap-4 items-center">
        <div className="text-center">
          <p className="text-base font-bold text-slate-800">{client._count?.projects || 0}</p>
          <p className="text-xs text-slate-400">Projects</p>
        </div>
        <div className="text-center">
          <p className="text-base font-bold text-slate-800">{client._count?.invoices || 0}</p>
          <p className="text-xs text-slate-400">Invoices</p>
        </div>
        <p className="ml-auto text-xs text-slate-400">{formatDate(client.createdAt)}</p>
      </div>
    </div>
  )
}
