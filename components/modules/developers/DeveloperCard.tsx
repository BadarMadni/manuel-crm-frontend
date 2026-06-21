"use client"

import { Developer } from "@/types"
import { Edit2, Trash2, Mail, Phone, Layers } from "lucide-react"

interface Props {
  developer: Developer
  index: number
  onEdit: (d: Developer) => void
  onDelete: (id: string) => void
}

const GRADIENTS = [
  "linear-gradient(135deg, #6366f1, #8b5cf6)",
  "linear-gradient(135deg, #06b6d4, #6366f1)",
  "linear-gradient(135deg, #10b981, #06b6d4)",
  "linear-gradient(135deg, #f59e0b, #ef4444)",
  "linear-gradient(135deg, #8b5cf6, #ec4899)",
]

export default function DeveloperCard({ developer: dev, index, onEdit, onDelete }: Props) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow animate-fade-in-up opacity-0" style={{ animationDelay: `${index * 0.05}s`, animationFillMode: "forwards" }}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg" style={{ background: GRADIENTS[index % GRADIENTS.length] }}>
            {dev.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="text-slate-800 font-semibold text-sm">{dev.name}</h3>
            <div className="flex items-center gap-1 text-xs text-slate-400 mt-0.5">
              <Layers size={11} /><span>{dev._count?.projects || 0} projects</span>
            </div>
          </div>
        </div>
        <div className="flex gap-1">
          <button onClick={() => onEdit(dev)} className="p-1.5 rounded-lg hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 transition-colors"><Edit2 size={14} /></button>
          <button onClick={() => onDelete(dev.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
        </div>
      </div>

      <div className="space-y-1.5">
        {dev.email && <div className="flex items-center gap-2 text-xs text-slate-500"><Mail size={12} className="text-slate-400" /><span className="truncate">{dev.email}</span></div>}
        {dev.phone && <div className="flex items-center gap-2 text-xs text-slate-500"><Phone size={12} className="text-slate-400" /><span>{dev.phone}</span></div>}
      </div>

      {dev.skills && (
        <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
          {dev.skills.split(",").map((s) => s.trim()).filter(Boolean).map((skill) => (
            <span key={skill} className="px-2 py-0.5 bg-indigo-50 text-indigo-600 text-xs rounded-full font-medium">{skill}</span>
          ))}
        </div>
      )}
    </div>
  )
}
