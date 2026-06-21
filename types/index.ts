export type LeadStatus = "NEW" | "CONTACTED" | "PROPOSAL_SENT" | "WON" | "LOST"
export type ProjectStatus = "ONGOING" | "DELIVERED" | "COMPLETED" | "PAUSED" | "CANCELLED"
export type InvoiceStatus = "DRAFT" | "SENT" | "PAID"
export type PaymentType = "RECEIVED" | "DEVELOPER_PAYMENT"

export interface Lead {
  id: string
  name: string
  email?: string
  phone?: string
  company?: string
  source?: string
  status: LeadStatus
  notes?: string
  convertedAt?: string
  clientId?: string
  client?: Client
  createdAt: string
  updatedAt: string
}

export interface Client {
  id: string
  name: string
  email?: string
  phone?: string
  company?: string
  address?: string
  country?: string
  notes?: string
  projects?: Project[]
  invoices?: Invoice[]
  leads?: Lead[]
  _count?: { projects: number; invoices: number }
  createdAt: string
  updatedAt: string
}

export interface Developer {
  id: string
  name: string
  email?: string
  phone?: string
  skills?: string
  notes?: string
  _count?: { projects: number }
  createdAt: string
  updatedAt: string
}

export interface ProjectDeveloper {
  id: string
  developerId: string
  developer: Developer
  agreedAmount: number
  paidAmount: number
  notes?: string
}

export interface Payment {
  id: string
  projectId: string
  developerId?: string
  type: PaymentType
  amount: number
  date: string
  note?: string
  project?: Project
  createdAt: string
}

export interface SupportPeriod {
  id: string
  projectId: string
  project?: Project
  startDate: string
  endDate: string
  isActive: boolean
  notes?: string
  computedIsActive?: boolean
  daysRemaining?: number
}

export interface Project {
  id: string
  title: string
  description?: string
  clientId: string
  client: Client
  developers: ProjectDeveloper[]
  status: ProjectStatus
  startDate?: string
  deadline?: string
  deliveryDate?: string
  totalValue: number
  notes?: string
  supportDuration?: number
  supportPeriod?: SupportPeriod
  payments?: Payment[]
  invoices?: Invoice[]
  financials?: {
    totalValue: number
    totalReceived: number
    totalPending: number
    totalDevAgreed: number
    totalDevPaid: number
    totalDevPending: number
    profit: number
  }
  createdAt: string
  updatedAt: string
}

export interface InvoiceItem {
  id: string
  description: string
  quantity: number
  unitPrice: number
  total: number
}

export interface Invoice {
  id: string
  invoiceNumber: string
  clientId: string
  client: Client
  projectId?: string
  project?: Project
  status: InvoiceStatus
  items: InvoiceItem[]
  subtotal: number
  tax: number
  total: number
  dueDate?: string
  notes?: string
  createdAt: string
  updatedAt: string
}

export interface DashboardData {
  stats: {
    totalLeads: number
    totalClients: number
    totalDevelopers: number
    totalProjects: number
    totalValue: number
    totalReceived: number
    totalPending: number
    totalDevPaid: number
    totalProfit: number
  }
  projectsByStatus: Record<ProjectStatus, number>
  activeSupportPeriods: SupportPeriod[]
  recentProjects: Project[]
}
