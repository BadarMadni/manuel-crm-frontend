"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useRouter } from "next/navigation"
import {
  LayoutDashboard,
  Users,
  UserCircle,
  Code2,
  FolderKanban,
  Wallet,
  ShieldCheck,
  FileText,
  ChevronRight,
  Zap,
  X,
  LogOut,
} from "lucide-react"

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/leads", label: "Leads", icon: Users },
  { href: "/clients", label: "Clients", icon: UserCircle },
  { href: "/developers", label: "Developers", icon: Code2 },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/payments", label: "Payments", icon: Wallet },
  { href: "/support", label: "Support Periods", icon: ShieldCheck },
  { href: "/invoices", label: "Invoices", icon: FileText },
]

interface SidebarProps {
  open: boolean
  onClose: () => void
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname()
  const router = useRouter()

  const handleLogout = () => {
    document.cookie = "crm-auth=; path=/; max-age=0"
    router.push("/login")
    router.refresh()
  }

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          "fixed top-0 left-0 h-full z-50 flex flex-col transition-transform duration-300",
          "w-64",
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
        style={{ background: "#0f1117", borderRight: "1px solid #1e2433" }}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: "1px solid #1e2433" }}>
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
            >
              <Zap size={18} className="text-white" />
            </div>
            <div>
              <p className="text-white font-bold text-sm leading-tight">Manuel CRM</p>
              <p className="text-xs" style={{ color: "#64748b" }}>Business Manager</p>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden text-slate-400 hover:text-white">
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto sidebar-scroll">
          <p className="px-3 mb-2 text-xs font-semibold uppercase tracking-widest" style={{ color: "#475569" }}>
            Main Menu
          </p>
          <ul className="space-y-0.5">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group",
                      isActive
                        ? "text-white"
                        : "text-slate-400 hover:text-white hover:bg-white/5"
                    )}
                    style={
                      isActive
                        ? { background: "linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.15))", color: "white" }
                        : {}
                    }
                  >
                    <div
                      className={cn(
                        "w-8 h-8 rounded-lg flex items-center justify-center transition-all",
                        isActive ? "bg-indigo-500/20" : "group-hover:bg-white/5"
                      )}
                    >
                      <Icon
                        size={17}
                        className={isActive ? "text-indigo-400" : "text-slate-500 group-hover:text-slate-300"}
                      />
                    </div>
                    <span className="flex-1">{item.label}</span>
                    {isActive && <ChevronRight size={14} className="text-indigo-400" />}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Bottom profile */}
        <div className="px-4 py-4" style={{ borderTop: "1px solid #1e2433" }}>
          <div className="flex items-center gap-3 px-2 py-2 rounded-lg">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
              style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
            >
              M
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-xs font-semibold">Manuel</p>
              <p className="text-xs" style={{ color: "#475569" }}>Administrator</p>
            </div>
            <button
              onClick={handleLogout}
              title="Logout"
              className="p-1.5 rounded-lg hover:bg-red-500/20 text-slate-500 hover:text-red-400 transition-colors flex-shrink-0"
            >
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
