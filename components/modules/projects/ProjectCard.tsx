"use client"

import Link from "next/link"
import Badge from "@/components/ui/Badge"
import { Project } from "@/types"
import { formatCurrency, formatDate } from "@/lib/utils"
import { ExternalLink, Edit2, Trash2, Users } from "lucide-react"

interface Props {
  project: Project
  index: number
  onEdit: (p: Project) => void
  onDelete: (id: string) => void
}

export default function ProjectCard({ project, index, onEdit, onDelete }: Props) {
  const totalReceived = project.payments?.filter((p) => p.type === "RECEIVED").reduce((sum, p) => sum + p.amount, 0) || 0
  const pct = project.totalValue > 0 ? Math.min(100, Math.round((totalReceived / project.totalValue) * 100)) : 0

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow animate-fade-in-up opacity-0" style={{ animationDelay: `${index * 0.05}s`, animationFillMode: "forwards" }}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0 mr-3">
          <div className="flex items-center gap-2 mb-1">
            <Badge status={project.status} />
            {project.supportPeriod && <span className="text-xs bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full font-medium">Support Active</span>}
          </div>
          <h3 className="text-slate-800 font-semibold text-base truncate">{project.title}</h3>
          <p className="text-sm text-slate-400 mt-0.5">{project.client?.name}</p>
        </div>
        <div className="flex gap-1 flex-shrink-0">
          <Link href={`/projects/${project.id}`} className="p-1.5 rounded-lg hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 transition-colors"><ExternalLink size={14} /></Link>
          <button onClick={() => onEdit(project)} className="p-1.5 rounded-lg hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 transition-colors"><Edit2 size={14} /></button>
          <button onClick={() => onDelete(project.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
        </div>
      </div>

      <div className="mb-3">
        <div className="flex justify-between text-xs text-slate-400 mb-1">
          <span>Received: {formatCurrency(totalReceived)}</span>
          <span>Total: {formatCurrency(project.totalValue)}</span>
        </div>
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: "linear-gradient(90deg, #6366f1, #8b5cf6)" }} />
        </div>
        <p className="text-right text-xs text-slate-400 mt-1">{pct}% paid</p>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-100">
        <span className="flex items-center gap-1"><Users size={11} />{project.developers?.map((d) => d.developer?.name).join(", ") || "No developer"}</span>
        <span>{formatDate(project.startDate)}</span>
      </div>
    </div>
  )
}
