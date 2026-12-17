export type UserRole = 'admin' | 'super_admin';

export type AppTab =
  | 'dashboard'
  | 'analitik'
  | 'po'
  | 'vendor'
  | 'kop'
  | 'admin';

export type POStatus =
  | 'PO Terbit'
  | 'Diproses Supplier'
  | 'In Transit'
  | 'QC / Inspeksi'
  | 'Diterima di Gudang';

export type ApprovalStatus =
  | 'Menunggu Approval'
  | 'Disetujui'
  | 'Ditolak'
  | 'Otomatis Disetujui';

export type SpendCategory =
  | 'Bahan Baku'
  | 'Kemasan'
  | 'Ongkos Kirim / Freight'
  | 'Penyimpanan';

export type SupplierStatus = 'Aktif' | 'Review' | 'Nonaktif';

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  pin: string;
  role: UserRole;
  department: string;
  active: boolean;
  createdAt: string;
}

export interface POItem {
  id: string;
  sku: string;
  name: string;
  qty: number;
  unit: string;
  unitPrice: number;
  receivedQty: number;
}

export interface PurchaseOrder {
  id: string;
  poNumber: string;
  supplierId: string;
  supplierName: string;
  category: SpendCategory;
  items: POItem[];
  totalAmount: number;
  eta: string;
  courier: string;
  trackingCode: string;
  status: POStatus;
  approvalStatus: ApprovalStatus;
  approvedBy?: string;
  createdBy: string;
  createdAt: string;
  notes?: string;
  isDelayed?: boolean;
  delayReason?: string;
}

export interface Supplier {
  id: string;
  code: string;
  name: string;
  category: SpendCategory;
  contactName: string;
  phone: string;
  email: string;
  city: string;
  avgLeadTimeDays: number;
  slaScore: number;
  onTimeRate: number;
  totalSpend: number;
  status: SupplierStatus;
}

export interface KopSuratConfig {
  logoBase64: string;
  companyName: string;
  tagline: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  npwp: string;
  city: string;
  signerTitle: string;
  signerName: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actorName: string;
  actorRole: UserRole;
  actorEmail: string;
  action: string;
  target: string;
  detail: string;
}

export interface SCMMetrics {
  totalSpend: number;
  activePOsCount: number;
  pendingApprovalCount: number;
  inTransitCount: number;
  otifRate: number;
  avgLeadTime: number;
  fillRate: number;
  avgSlaScore: number;
  categoryBreakdown: {
    category: SpendCategory;
    amount: number;
    percentage: number;
  }[];
  monthlyTrends: {
    month: string;
    poIssued: number;
    onTimeReceived: number;
    spendMillion: number;
  }[];
  pipelineCounts: Record<POStatus, number>;
}
