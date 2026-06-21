"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import DashboardLayout from "@/components/layout/DashboardLayout"
import Badge from "@/components/ui/Badge"
import Button from "@/components/ui/Button"
import { api } from "@/lib/api"
import { formatCurrency, formatDate } from "@/lib/utils"
import { Client } from "@/types"
import { ArrowLeft, Mail, Phone, Building2, MapPin, FolderKanban, FileText } from "lucide-react"

export default function ClientDetailPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const [client, setClient] = useState<Client | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.clients.get(id).then((d: any) => { setClient(d); setLoading(false) }).catch(() => setLoading(false))
  }, [id])

  if (loading) return (
    <DashboardLayout title="Client Details">
      <div className="flex justify-center h-64 items-center">
        <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    </DashboardLayout>
  )

  if (!client) return (
    <DashboardLayout title="Not Found">
      <div className="text-center py-20">
        <p className="text-slate-500">Client not found</p>
        <Button className="mt-4" onClick={() => router.push("/clients")}>Back to Clients</Button>
      </div>
    </DashboardLayout>
  )

  return (
    <DashboardLayout title={client.name}>
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <Link href="/clients" className="p-2 rounded-xl hover:bg-slate-200 text-slate-500 transition-colors"><ArrowLeft size={18} /></Link>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-xl" style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}>
              {client.name.charAt(0)}
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">{client.name}</h1>
              {client.company && <p className="text-sm text-slate-400 flex items-center gap-1"><Building2 size={12} />{client.company}</p>}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Contact Info */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <h2 className="text-sm font-semibold text-slate-700 mb-4">Contact Information</h2>
            <div className="space-y-3">
              {client.email && <div className="flex items-center gap-3 text-sm"><Mail size={15} className="text-slate-400" /><span className="text-slate-600">{client.email}</span></div>}
              {client.phone && <div className="flex items-center gap-3 text-sm"><Phone size={15} className="text-slate-400" /><span className="text-slate-600">{client.phone}</span></div>}
              {client.address && <div className="flex items-start gap-3 text-sm"><MapPin size={15} className="text-slate-400 mt-0.5" /><span className="text-slate-600">{client.address}</span></div>}
              {client.country && <div className="flex items-center gap-3 text-sm"><span className="text-slate-400 text-xs font-medium uppercase">Country</span><span className="text-slate-600">{client.country}</span></div>}
              <div className="flex items-center gap-3 text-sm"><span className="text-slate-400 text-xs font-medium uppercase">Member Since</span><span className="text-slate-600">{formatDate(client.createdAt)}</span></div>
            </div>
            {client.notes && <div className="mt-4 pt-4 border-t border-slate-100"><p className="text-xs text-slate-400 mb-1">Notes</p><p className="text-sm text-slate-600">{client.notes}</p></div>}
          </div>

          {/* Projects */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 mb-4">
              <FolderKanban size={16} className="text-indigo-500" />
              <h2 className="text-sm font-semibold text-slate-700">Projects ({client.projects?.length || 0})</h2>
            </div>
            {client.projects && client.projects.length > 0 ? (
              <div className="space-y-3">
                {client.projects.map((project) => {
                  const totalReceived = project.payments?.filter((p) => p.type === "RECEIVED").reduce((sum, p) => sum + p.amount, 0) || 0
                  return (
                    <Link key={project.id} href={`/projects/${project.id}`} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors">
                      <div>
                        <div className="flex items-center gap-2 mb-0.5"><Badge status={project.status} /><p className="text-sm font-medium text-slate-700">{project.title}</p></div>
                        <p className="text-xs text-slate-400">{formatDate(project.startDate)} · {formatCurrency(totalReceived)} received</p>
                      </div>
                      <p className="text-sm font-bold text-slate-700">{formatCurrency(project.totalValue)}</p>
                    </Link>
                  )
                })}
              </div>
            ) : (
              <p className="text-sm text-slate-400 text-center py-8">No projects yet</p>
            )}
          </div>
        </div>

        {/* Invoices */}
        {client.invoices && client.invoices.length > 0 && (
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 mb-4">
              <FileText size={16} className="text-indigo-500" />
              <h2 className="text-sm font-semibold text-slate-700">Invoices ({client.invoices.length})</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {client.invoices.map((inv) => (
                <div key={inv.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50">
                  <div>
                    <p className="text-sm font-mono font-semibold text-indigo-600">{inv.invoiceNumber}</p>
                    <p className="text-xs text-slate-400">{formatDate(inv.createdAt)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-slate-800">{formatCurrency(inv.total)}</p>
                    <Badge status={inv.status} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
