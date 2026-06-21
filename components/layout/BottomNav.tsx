"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Users, FolderKanban, Wallet, FileText } from "lucide-react"
import { cn } from "@/lib/utils"

const items = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/leads", label: "Leads", icon: Users },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/payments", label: "Payments", icon: Wallet },
  { href: "/invoices", label: "Invoices", icon: FileText },
]

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden" style={{ background: "#0f1117", borderTop: "1px solid #1e2433" }}>
      <div className="flex items-center justify-around px-2 py-2 pb-safe">
        {items.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href
          return (
            <Link
              key={href}
              href={href}
              className="flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition-all"
              style={isActive ? { background: "rgba(99,102,241,0.15)" } : {}}
            >
              <Icon
                size={20}
                className={cn(isActive ? "text-indigo-400" : "text-slate-500")}
              />
              <span className={cn("text-[10px] font-medium", isActive ? "text-indigo-400" : "text-slate-500")}>
                {label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
