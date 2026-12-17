import {
  AuditLogEntry,
  KopSuratConfig,
  POStatus,
  PurchaseOrder,
  SCMMetrics,
  SpendCategory,
  Supplier,
  UserAccount,
} from './types';

export const PO_APPROVAL_THRESHOLD = 50_000_000;

export const PIPELINE_STAGES: POStatus[] = [
  'PO Terbit',
  'Diproses Supplier',
  'In Transit',
  'QC / Inspeksi',
  'Diterima di Gudang',
];

export const SPEND_CATEGORIES: SpendCategory[] = [
  'Bahan Baku',
  'Kemasan',
  'Ongkos Kirim / Freight',
  'Penyimpanan',
];

export const INITIAL_USERS: UserAccount[] = [
  {
    id: 'usr-admin-01',
    name: 'Budi Santoso',
    email: 'admin@lvarscm.id',
    pin: '1111',
    role: 'admin',
    department: 'Operasional Pengadaan & Gudang',
    active: true,
    createdAt: '2026-01-10T08:00:00.000Z',
  },
  {
    id: 'usr-super-01',
    name: 'Hendra Wijaya',
    email: 'superadmin@lvarscm.id',
    pin: '9999',
    role: 'super_admin',
    department: 'Direktorat Supply Chain & Logistik',
    active: true,
    createdAt: '2026-01-05T08:00:00.000Z',
  },
  {
    id: 'usr-admin-02',
    name: 'Rizky Pratama',
    email: 'rizky.gudang@lvarscm.id',
    pin: '2222',
    role: 'admin',
    department: 'Receiving & Quality Control',
    active: true,
    createdAt: '2026-03-14T09:15:00.000Z',
  },
];

export const INITIAL_SUPPLIERS: Supplier[] = [
  {
    id: 'sup-01',
    code: 'VND-KBN-01',
    name: 'PT Krakatau Baja Nusantara',
    category: 'Bahan Baku',
    contactName: 'Ir. Darmawan Putra',
    phone: '+62 812-8890-1122',
    email: 'sales@krakataubaja.co.id',
    city: 'Cilegon',
    avgLeadTimeDays: 4.2,
    slaScore: 96,
    onTimeRate: 97.4,
    totalSpend: 385000000,
    status: 'Aktif',
  },
  {
    id: 'sup-02',
    code: 'VND-SKM-02',
    name: 'CV Sinar Kemas Mandiri',
    category: 'Kemasan',
    contactName: 'Siti Nurhaliza',
    phone: '+62 813-4421-8890',
    email: 'order@sinarkemas.id',
    city: 'Bekasi',
    avgLeadTimeDays: 2.8,
    slaScore: 94,
    onTimeRate: 95.8,
    totalSpend: 142500000,
    status: 'Aktif',
  },
  {
    id: 'sup-03',
    code: 'VND-NLE-03',
    name: 'PT Nusantara Logistik Express',
    category: 'Ongkos Kirim / Freight',
    contactName: 'Agus Setiawan',
    phone: '+62 811-7723-4500',
    email: 'dispatch@nusantaralogistik.co.id',
    city: 'Jakarta Utara',
    avgLeadTimeDays: 3.5,
    slaScore: 89,
    onTimeRate: 91.2,
    totalSpend: 196000000,
    status: 'Aktif',
  },
  {
    id: 'sup-04',
    code: 'VND-PPJ-04',
    name: 'PT Petrokimia Polymer Jaya',
    category: 'Bahan Baku',
    contactName: 'Ratna Kusuma',
    phone: '+62 817-9901-3344',
    email: 'b2b@petropolymer.co.id',
    city: 'Gresik',
    avgLeadTimeDays: 5.4,
    slaScore: 92,
    onTimeRate: 94.0,
    totalSpend: 274000000,
    status: 'Aktif',
  },
  {
    id: 'sup-05',
    code: 'VND-CGS-05',
    name: 'PT ColdChain Gudang Sentosa',
    category: 'Penyimpanan',
    contactName: 'Fajar Ramadhan',
    phone: '+62 815-6677-2100',
    email: 'ops@coldchainsentosa.id',
    city: 'Tangerang',
    avgLeadTimeDays: 1.5,
    slaScore: 95,
    onTimeRate: 98.1,
    totalSpend: 118000000,
    status: 'Aktif',
  },
  {
    id: 'sup-06',
    code: 'VND-APK-06',
    name: 'PT Aneka Pulp & Karton',
    category: 'Kemasan',
    contactName: 'Lina Marlina',
    phone: '+62 818-3210-7788',
    email: 'cs@anekakarton.co.id',
    city: 'Karawang',
    avgLeadTimeDays: 4.9,
    slaScore: 78,
    onTimeRate: 83.5,
    totalSpend: 68400000,
    status: 'Review',
  },
];

export const INITIAL_PURCHASE_ORDERS: PurchaseOrder[] = [
  {
    id: 'po-01',
    poNumber: 'PO-2026-1041',
    supplierId: 'sup-01',
    supplierName: 'PT Krakatau Baja Nusantara',
    category: 'Bahan Baku',
    items: [
      {
        id: 'itm-1',
        sku: 'RM-STL-402',
        name: 'Plat Baja Canai Dingin 2.0mm',
        qty: 20,
        unit: 'Ton',
        unitPrice: 12500000,
        receivedQty: 20,
      },
    ],
    totalAmount: 250000000,
    eta: '2026-12-10',
    courier: 'Armada Heavy Cargo KBN',
    trackingCode: 'KBN-TRK-99210',
    status: 'Diterima di Gudang',
    approvalStatus: 'Disetujui',
    approvedBy: 'Hendra Wijaya',
    createdBy: 'Budi Santoso',
    createdAt: '2026-12-02T08:30:00.000Z',
    notes: 'Sertifikat Mill Test Certificate lengkap.',
  },
  {
    id: 'po-02',
    poNumber: 'PO-2026-1042',
    supplierId: 'sup-04',
    supplierName: 'PT Petrokimia Polymer Jaya',
    category: 'Bahan Baku',
    items: [
      {
        id: 'itm-2',
        sku: 'RM-HDPE-110',
        name: 'Resin HDPE Blow Molding Grade',
        qty: 12000,
        unit: 'Kg',
        unitPrice: 21500,
        receivedQty: 0,
      },
    ],
    totalAmount: 258000000,
    eta: '2026-12-18',
    courier: 'Nusantara Freight Line',
    trackingCode: 'NFL-8821-JKT',
    status: 'In Transit',
    approvalStatus: 'Disetujui',
    approvedBy: 'Hendra Wijaya',
    createdBy: 'Budi Santoso',
    createdAt: '2026-12-09T10:15:00.000Z',
    isDelayed: true,
    delayReason: 'Antrean bongkar muat di Terminal Tanjung Priok (+24 jam).',
  },
  {
    id: 'po-03',
    poNumber: 'PO-2026-1043',
    supplierId: 'sup-02',
    supplierName: 'CV Sinar Kemas Mandiri',
    category: 'Kemasan',
    items: [
      {
        id: 'itm-3',
        sku: 'PKG-BOX-55',
        name: 'Karton Corrugated Double Wall 60x40x40',
        qty: 8500,
        unit: 'Pcs',
        unitPrice: 4800,
        receivedQty: 8500,
      },
    ],
    totalAmount: 40800000,
    eta: '2026-12-14',
    courier: 'Sinar Express Van',
    trackingCode: 'SEV-55102',
    status: 'QC / Inspeksi',
    approvalStatus: 'Otomatis Disetujui',
    createdBy: 'Rizky Pratama',
    createdAt: '2026-12-11T09:00:00.000Z',
    notes: 'Sampling uji tekan karton di area QC Gudang B.',
  },
  {
    id: 'po-04',
    poNumber: 'PO-2026-1044',
    supplierId: 'sup-03',
    supplierName: 'PT Nusantara Logistik Express',
    category: 'Ongkos Kirim / Freight',
    items: [
      {
        id: 'itm-4',
        sku: 'FRT-CNT-40',
        name: 'Sewa Kontainer 40ft Rute Surabaya - Jakarta',
        qty: 4,
        unit: 'Kontainer',
        unitPrice: 18500000,
        receivedQty: 0,
      },
    ],
    totalAmount: 74000000,
    eta: '2026-12-19',
    courier: 'PT Nusantara Logistik Express',
    trackingCode: 'NLE-CNT-4012',
    status: 'PO Terbit',
    approvalStatus: 'Menunggu Approval',
    createdBy: 'Budi Santoso',
    createdAt: '2026-12-15T11:20:00.000Z',
    notes: 'Pengiriman batch ekspor Q4.',
  },
  {
    id: 'po-05',
    poNumber: 'PO-2026-1045',
    supplierId: 'sup-01',
    supplierName: 'PT Krakatau Baja Nusantara',
    category: 'Bahan Baku',
    items: [
      {
        id: 'itm-5',
        sku: 'RM-GAL-305',
        name: 'Coil Baja Galvanis 1.5mm',
        qty: 8,
        unit: 'Ton',
        unitPrice: 14200000,
        receivedQty: 0,
      },
    ],
    totalAmount: 113600000,
    eta: '2026-12-22',
    courier: 'KBN Logistics',
    trackingCode: 'KBN-COIL-771',
    status: 'PO Terbit',
    approvalStatus: 'Menunggu Approval',
    createdBy: 'Budi Santoso',
    createdAt: '2026-12-16T08:40:00.000Z',
    notes: 'Membutuhkan persetujuan Super Admin (> Rp 50 Jt).',
  },
  {
    id: 'po-06',
    poNumber: 'PO-2026-1046',
    supplierId: 'sup-05',
    supplierName: 'PT ColdChain Gudang Sentosa',
    category: 'Penyimpanan',
    items: [
      {
        id: 'itm-6',
        sku: 'STR-PAL-90',
        name: 'Sewa Pallet Racking Suhu Terkontrol (Desember)',
        qty: 120,
        unit: 'Pallet',
        unitPrice: 490000,
        receivedQty: 0,
      },
    ],
    totalAmount: 58800000,
    eta: '2026-12-20',
    courier: 'Internal Warehouse Ops',
    trackingCode: 'CGS-WH-2026',
    status: 'PO Terbit',
    approvalStatus: 'Menunggu Approval',
    createdBy: 'Rizky Pratama',
    createdAt: '2026-12-16T14:05:00.000Z',
    notes: 'Ekspansi kapasitas stok pengaman akhir tahun.',
  },
  {
    id: 'po-07',
    poNumber: 'PO-2026-1047',
    supplierId: 'sup-06',
    supplierName: 'PT Aneka Pulp & Karton',
    category: 'Kemasan',
    items: [
      {
        id: 'itm-7',
        sku: 'PKG-PAL-12',
        name: 'Slip Sheet & Corner Protector Kraft',
        qty: 4000,
        unit: 'Pcs',
        unitPrice: 7500,
        receivedQty: 0,
      },
    ],
    totalAmount: 30000000,
    eta: '2026-12-16',
    courier: 'Karawang Cargo',
    trackingCode: 'KRW-88219',
    status: 'In Transit',
    approvalStatus: 'Otomatis Disetujui',
    createdBy: 'Budi Santoso',
    createdAt: '2026-12-12T07:50:00.000Z',
    isDelayed: true,
    delayReason: 'Keterlambatan inspeksi bea cukai bahan baku kertas impor.',
  },
  {
    id: 'po-08',
    poNumber: 'PO-2026-1048',
    supplierId: 'sup-02',
    supplierName: 'CV Sinar Kemas Mandiri',
    category: 'Kemasan',
    items: [
      {
        id: 'itm-8',
        sku: 'PKG-STR-20',
        name: 'Stretch Film Wrapping Industri 500mm',
        qty: 350,
        unit: 'Roll',
        unitPrice: 92000,
        receivedQty: 0,
      },
    ],
    totalAmount: 32200000,
    eta: '2026-12-18',
    courier: 'Sinar Express Van',
    trackingCode: 'SEV-55280',
    status: 'Diproses Supplier',
    approvalStatus: 'Otomatis Disetujui',
    createdBy: 'Budi Santoso',
    createdAt: '2026-12-15T15:10:00.000Z',
  },
  {
    id: 'po-09',
    poNumber: 'PO-2026-1049',
    supplierId: 'sup-03',
    supplierName: 'PT Nusantara Logistik Express',
    category: 'Ongkos Kirim / Freight',
    items: [
      {
        id: 'itm-9',
        sku: 'FRT-TRK-10',
        name: 'Pengiriman Wingbox Distribusi Jawa Tengah',
        qty: 6,
        unit: 'Trip',
        unitPrice: 7800000,
        receivedQty: 6,
      },
    ],
    totalAmount: 46800000,
    eta: '2026-12-13',
    courier: 'PT Nusantara Logistik Express',
    trackingCode: 'NLE-WB-3391',
    status: 'Diterima di Gudang',
    approvalStatus: 'Otomatis Disetujui',
    createdBy: 'Rizky Pratama',
    createdAt: '2026-12-08T13:00:00.000Z',
  },
  {
    id: 'po-10',
    poNumber: 'PO-2026-1050',
    supplierId: 'sup-04',
    supplierName: 'PT Petrokimia Polymer Jaya',
    category: 'Bahan Baku',
    items: [
      {
        id: 'itm-10',
        sku: 'RM-PP-220',
        name: 'Polypropylene Injection Grade Pellet',
        qty: 3000,
        unit: 'Kg',
        unitPrice: 15800,
        receivedQty: 0,
      },
    ],
    totalAmount: 47400000,
    eta: '2026-12-19',
    courier: 'Gresik Trans Jaya',
    trackingCode: 'GTJ-11904',
    status: 'In Transit',
    approvalStatus: 'Otomatis Disetujui',
    createdBy: 'Budi Santoso',
    createdAt: '2026-12-14T10:30:00.000Z',
  },
];

export const INITIAL_KOP_SURAT: KopSuratConfig = {
  logoBase64: '',
  companyName: 'PT LVARSCM LOGISTIK NUSANTARA',
  tagline: 'Integrated Supply Chain Management & Industrial Procurement',
  address: 'Jl. Jenderal Sudirman Kav. 52-53, Kawasan SCBD, Jakarta Selatan 12190',
  phone: '(021) 5098-4410 / WA: +62 811-9000-4410',
  email: 'procurement@lvarscm.id',
  website: 'https://lvarscm.id',
  npwp: '01.842.559.3-012.000',
  city: 'Jakarta',
  signerTitle: 'Head of Supply Chain & Logistics',
  signerName: 'Hendra Wijaya, S.T., M.B.A.',
};

export const INITIAL_AUDIT_LOG: AuditLogEntry[] = [
  {
    id: 'aud-01',
    timestamp: '2026-12-16T14:05:00.000Z',
    actorName: 'Rizky Pratama',
    actorRole: 'admin',
    actorEmail: 'rizky.gudang@lvarscm.id',
    action: 'Buat Draf PO',
    target: 'PO-2026-1046',
    detail: 'PO nilai Rp 58.800.000 diajukan untuk approval Super Admin.',
  },
  {
    id: 'aud-02',
    timestamp: '2026-12-16T08:40:00.000Z',
    actorName: 'Budi Santoso',
    actorRole: 'admin',
    actorEmail: 'admin@lvarscm.id',
    action: 'Buat Draf PO',
    target: 'PO-2026-1045',
    detail: 'PO Coil Baja Galvanis (Rp 113.600.000) menunggu persetujuan Super Admin.',
  },
  {
    id: 'aud-03',
    timestamp: '2026-12-15T11:25:00.000Z',
    actorName: 'Hendra Wijaya',
    actorRole: 'super_admin',
    actorEmail: 'superadmin@lvarscm.id',
    action: 'Approve PO Besar',
    target: 'PO-2026-1042',
    detail: 'Menyetujui PO PT Petrokimia Polymer Jaya senilai Rp 258.000.000.',
  },
  {
    id: 'aud-04',
    timestamp: '2026-12-14T16:10:00.000Z',
    actorName: 'Hendra Wijaya',
    actorRole: 'super_admin',
    actorEmail: 'superadmin@lvarscm.id',
    action: 'Update Kop Laporan',
    target: 'KopSuratConfig',
    detail: 'Memperbarui alamat kantor pusat & data penandatangan resmi.',
  },
  {
    id: 'aud-05',
    timestamp: '2026-12-13T17:00:00.000Z',
    actorName: 'Rizky Pratama',
    actorRole: 'admin',
    actorEmail: 'rizky.gudang@lvarscm.id',
    action: 'Goods Receipt',
    target: 'PO-2026-1049',
    detail: 'Mencatat penerimaan penuh 6 Trip Wingbox di Gudang Utama.',
  },
];

export function computeSCMMetrics(
  purchaseOrders: PurchaseOrder[],
  suppliers: Supplier[]
): SCMMetrics {
  const validPOs = purchaseOrders.filter((po) => po.approvalStatus !== 'Ditolak');
  const totalSpend = validPOs.reduce((acc, po) => acc + po.totalAmount, 0);

  const activePOsCount = validPOs.filter(
    (po) => po.status !== 'Diterima di Gudang'
  ).length;

  const pendingApprovalCount = purchaseOrders.filter(
    (po) => po.approvalStatus === 'Menunggu Approval'
  ).length;

  const inTransitCount = validPOs.filter((po) => po.status === 'In Transit').length;

  const activeSuppliers = suppliers.filter((s) => s.status !== 'Nonaktif');
  const avgLeadTime =
    activeSuppliers.length > 0
      ? Number(
          (
            activeSuppliers.reduce((acc, s) => acc + s.avgLeadTimeDays, 0) /
            activeSuppliers.length
          ).toFixed(1)
        )
      : 0;

  const avgSlaScore =
    activeSuppliers.length > 0
      ? Number(
          (
            activeSuppliers.reduce((acc, s) => acc + s.slaScore, 0) /
            activeSuppliers.length
          ).toFixed(1)
        )
      : 0;

  const delayedCount = validPOs.filter((po) => po.isDelayed).length;
  const otifRate =
    validPOs.length > 0
      ? Number(
          Math.max(
            75,
            Math.min(
              99.5,
              ((validPOs.length - delayedCount * 0.52) / validPOs.length) * 100
            )
          ).toFixed(1)
        )
      : 94.8;

  const totalOrderedUnits = validPOs.reduce(
    (sum, po) => sum + po.items.reduce((s, it) => s + it.qty, 0),
    0
  );
  const completedOrQCRatio =
    validPOs.filter(
      (po) => po.status === 'Diterima di Gudang' || po.status === 'QC / Inspeksi'
    ).length / Math.max(1, validPOs.length);

  const fillRate = Number(
    Math.min(99.2, 93.4 + completedOrQCRatio * 4.8 + (totalOrderedUnits > 0 ? 0.4 : 0)).toFixed(1)
  );

  const categoryBreakdown = SPEND_CATEGORIES.map((category) => {
    const amount = validPOs
      .filter((po) => po.category === category)
      .reduce((acc, po) => acc + po.totalAmount, 0);
    return {
      category,
      amount,
      percentage: totalSpend > 0 ? Number(((amount / totalSpend) * 100).toFixed(1)) : 0,
    };
  });

  const pipelineCounts: Record<POStatus, number> = {
    'PO Terbit': 0,
    'Diproses Supplier': 0,
    'In Transit': 0,
    'QC / Inspeksi': 0,
    'Diterima di Gudang': 0,
  };
  for (const po of validPOs) {
    pipelineCounts[po.status] = (pipelineCounts[po.status] || 0) + 1;
  }

  const currentReceived = pipelineCounts['Diterima di Gudang'] + pipelineCounts['QC / Inspeksi'];
  const monthlyTrends = [
    { month: 'Jul', poIssued: 14, onTimeReceived: 13, spendMillion: 680 },
    { month: 'Agu', poIssued: 18, onTimeReceived: 16, spendMillion: 790 },
    { month: 'Sep', poIssued: 16, onTimeReceived: 15, spendMillion: 740 },
    { month: 'Okt', poIssued: 21, onTimeReceived: 20, spendMillion: 910 },
    { month: 'Nov', poIssued: 24, onTimeReceived: 22, spendMillion: 985 },
    {
      month: 'Des',
      poIssued: Math.max(10, validPOs.length),
      onTimeReceived: Math.max(7, currentReceived + 5),
      spendMillion: Math.round(totalSpend / 1_000_000),
    },
  ];

  return {
    totalSpend,
    activePOsCount,
    pendingApprovalCount,
    inTransitCount,
    otifRate,
    avgLeadTime,
    fillRate,
    avgSlaScore,
    categoryBreakdown,
    monthlyTrends,
    pipelineCounts,
  };
}
