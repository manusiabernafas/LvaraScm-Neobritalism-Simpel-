import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import {
  AuditLogEntry,
  KopSuratConfig,
  POItem,
  POStatus,
  PurchaseOrder,
  SpendCategory,
  Supplier,
  SupplierStatus,
  UserAccount,
  UserRole,
} from './types';
import {
  INITIAL_AUDIT_LOG,
  INITIAL_KOP_SURAT,
  INITIAL_PURCHASE_ORDERS,
  INITIAL_SUPPLIERS,
  INITIAL_USERS,
} from './seed-data';

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_PATH = path.join(DATA_DIR, 'lvarscm.db');

declare global {
  var __lvarScmSqliteDb: DatabaseSync | undefined;
}

function ensureSchemaAndSeed(db: DatabaseSync) {
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      pin TEXT NOT NULL,
      role TEXT NOT NULL,
      department TEXT NOT NULL,
      active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS suppliers (
      id TEXT PRIMARY KEY,
      code TEXT NOT NULL,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      contact_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      city TEXT NOT NULL,
      avg_lead_time_days REAL NOT NULL,
      sla_score INTEGER NOT NULL,
      on_time_rate REAL NOT NULL,
      total_spend INTEGER NOT NULL,
      status TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS purchase_orders (
      id TEXT PRIMARY KEY,
      po_number TEXT NOT NULL UNIQUE,
      supplier_id TEXT NOT NULL,
      supplier_name TEXT NOT NULL,
      category TEXT NOT NULL,
      items_json TEXT NOT NULL,
      total_amount INTEGER NOT NULL,
      eta TEXT NOT NULL,
      courier TEXT NOT NULL,
      tracking_code TEXT NOT NULL,
      status TEXT NOT NULL,
      approval_status TEXT NOT NULL,
      approved_by TEXT,
      created_by TEXT NOT NULL,
      created_at TEXT NOT NULL,
      notes TEXT,
      is_delayed INTEGER NOT NULL DEFAULT 0,
      delay_reason TEXT
    );

    CREATE TABLE IF NOT EXISTS kop_surat (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      logo_base64 TEXT NOT NULL DEFAULT '',
      company_name TEXT NOT NULL,
      tagline TEXT NOT NULL,
      address TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      website TEXT NOT NULL,
      npwp TEXT NOT NULL,
      city TEXT NOT NULL,
      signer_title TEXT NOT NULL,
      signer_name TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS audit_log (
      id TEXT PRIMARY KEY,
      timestamp TEXT NOT NULL,
      actor_name TEXT NOT NULL,
      actor_role TEXT NOT NULL,
      actor_email TEXT NOT NULL,
      action TEXT NOT NULL,
      target TEXT NOT NULL,
      detail TEXT NOT NULL
    );
  `);

  const countRow = db.prepare('SELECT COUNT(*) AS cnt FROM users').get() as { cnt: number };
  if (!countRow || Number(countRow.cnt) === 0) {
    seedAllTables(db);
  }
}

export function seedAllTables(db: DatabaseSync) {
  db.exec('BEGIN TRANSACTION');
  try {
    db.exec(`
      DELETE FROM purchase_orders;
      DELETE FROM suppliers;
      DELETE FROM users;
      DELETE FROM kop_surat;
      DELETE FROM audit_log;
    `);

    const insertUser = db.prepare(`
      INSERT INTO users (id, name, email, pin, role, department, active, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const u of INITIAL_USERS) {
      insertUser.run(
        u.id,
        u.name,
        u.email,
        u.pin,
        u.role,
        u.department,
        u.active ? 1 : 0,
        u.createdAt
      );
    }

    const insertSupplier = db.prepare(`
      INSERT INTO suppliers (
        id, code, name, category, contact_name, phone, email, city,
        avg_lead_time_days, sla_score, on_time_rate, total_spend, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const s of INITIAL_SUPPLIERS) {
      insertSupplier.run(
        s.id,
        s.code,
        s.name,
        s.category,
        s.contactName,
        s.phone,
        s.email,
        s.city,
        s.avgLeadTimeDays,
        s.slaScore,
        s.onTimeRate,
        s.totalSpend,
        s.status
      );
    }

    const insertPO = db.prepare(`
      INSERT INTO purchase_orders (
        id, po_number, supplier_id, supplier_name, category, items_json,
        total_amount, eta, courier, tracking_code, status, approval_status,
        approved_by, created_by, created_at, notes, is_delayed, delay_reason
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const po of INITIAL_PURCHASE_ORDERS) {
      insertPO.run(
        po.id,
        po.poNumber,
        po.supplierId,
        po.supplierName,
        po.category,
        JSON.stringify(po.items),
        po.totalAmount,
        po.eta,
        po.courier,
        po.trackingCode,
        po.status,
        po.approvalStatus,
        po.approvedBy ?? null,
        po.createdBy,
        po.createdAt,
        po.notes ?? null,
        po.isDelayed ? 1 : 0,
        po.delayReason ?? null
      );
    }

    const insertKop = db.prepare(`
      INSERT INTO kop_surat (
        id, logo_base64, company_name, tagline, address, phone, email,
        website, npwp, city, signer_title, signer_name
      ) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    insertKop.run(
      INITIAL_KOP_SURAT.logoBase64,
      INITIAL_KOP_SURAT.companyName,
      INITIAL_KOP_SURAT.tagline,
      INITIAL_KOP_SURAT.address,
      INITIAL_KOP_SURAT.phone,
      INITIAL_KOP_SURAT.email,
      INITIAL_KOP_SURAT.website,
      INITIAL_KOP_SURAT.npwp,
      INITIAL_KOP_SURAT.city,
      INITIAL_KOP_SURAT.signerTitle,
      INITIAL_KOP_SURAT.signerName
    );

    const insertAudit = db.prepare(`
      INSERT INTO audit_log (
        id, timestamp, actor_name, actor_role, actor_email, action, target, detail
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const log of INITIAL_AUDIT_LOG) {
      insertAudit.run(
        log.id,
        log.timestamp,
        log.actorName,
        log.actorRole,
        log.actorEmail,
        log.action,
        log.target,
        log.detail
      );
    }

    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}

export function getDb(): DatabaseSync {
  if (!global.__lvarScmSqliteDb) {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const db = new DatabaseSync(DB_PATH);
    ensureSchemaAndSeed(db);
    global.__lvarScmSqliteDb = db;
  }
  return global.__lvarScmSqliteDb;
}

export function readFullBootstrap() {
  const db = getDb();

  const userRows = db
    .prepare('SELECT * FROM users ORDER BY created_at ASC')
    .all() as Record<string, unknown>[];
  const users: UserAccount[] = userRows.map((r) => ({
    id: String(r.id),
    name: String(r.name),
    email: String(r.email),
    pin: String(r.pin),
    role: r.role as UserRole,
    department: String(r.department),
    active: Boolean(r.active),
    createdAt: String(r.created_at),
  }));

  const supRows = db
    .prepare('SELECT * FROM suppliers ORDER BY sla_score DESC, name ASC')
    .all() as Record<string, unknown>[];
  const suppliers: Supplier[] = supRows.map((r) => ({
    id: String(r.id),
    code: String(r.code),
    name: String(r.name),
    category: r.category as SpendCategory,
    contactName: String(r.contact_name),
    phone: String(r.phone),
    email: String(r.email),
    city: String(r.city),
    avgLeadTimeDays: Number(r.avg_lead_time_days),
    slaScore: Number(r.sla_score),
    onTimeRate: Number(r.on_time_rate),
    totalSpend: Number(r.total_spend),
    status: r.status as SupplierStatus,
  }));

  const poRows = db
    .prepare('SELECT * FROM purchase_orders ORDER BY created_at DESC')
    .all() as Record<string, unknown>[];
  const purchaseOrders: PurchaseOrder[] = poRows.map((r) => ({
    id: String(r.id),
    poNumber: String(r.po_number),
    supplierId: String(r.supplier_id),
    supplierName: String(r.supplier_name),
    category: r.category as SpendCategory,
    items: JSON.parse(String(r.items_json)) as POItem[],
    totalAmount: Number(r.total_amount),
    eta: String(r.eta),
    courier: String(r.courier),
    trackingCode: String(r.tracking_code),
    status: r.status as POStatus,
    approvalStatus: r.approval_status as PurchaseOrder['approvalStatus'],
    approvedBy: r.approved_by ? String(r.approved_by) : undefined,
    createdBy: String(r.created_by),
    createdAt: String(r.created_at),
    notes: r.notes ? String(r.notes) : undefined,
    isDelayed: Boolean(r.is_delayed),
    delayReason: r.delay_reason ? String(r.delay_reason) : undefined,
  }));

  const kopRow = db
    .prepare('SELECT * FROM kop_surat WHERE id = 1')
    .get() as Record<string, unknown> | undefined;
  const kopLaporan: KopSuratConfig = kopRow
    ? {
        logoBase64: String(kopRow.logo_base64 ?? ''),
        companyName: String(kopRow.company_name),
        tagline: String(kopRow.tagline),
        address: String(kopRow.address),
        phone: String(kopRow.phone),
        email: String(kopRow.email),
        website: String(kopRow.website),
        npwp: String(kopRow.npwp),
        city: String(kopRow.city),
        signerTitle: String(kopRow.signer_title),
        signerName: String(kopRow.signer_name),
      }
    : INITIAL_KOP_SURAT;

  const auditRows = db
    .prepare('SELECT * FROM audit_log ORDER BY timestamp DESC LIMIT 250')
    .all() as Record<string, unknown>[];
  const auditLog: AuditLogEntry[] = auditRows.map((r) => ({
    id: String(r.id),
    timestamp: String(r.timestamp),
    actorName: String(r.actor_name),
    actorRole: r.actor_role as UserRole,
    actorEmail: String(r.actor_email),
    action: String(r.action),
    target: String(r.target),
    detail: String(r.detail),
  }));

  return {
    users,
    suppliers,
    purchaseOrders,
    kopLaporan,
    auditLog,
    dbFile: 'data/lvarscm.db',
  };
}

export function insertAuditEntry(entry: AuditLogEntry) {
  const db = getDb();
  db.prepare(
    `INSERT INTO audit_log (id, timestamp, actor_name, actor_role, actor_email, action, target, detail)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    entry.id,
    entry.timestamp,
    entry.actorName,
    entry.actorRole,
    entry.actorEmail,
    entry.action,
    entry.target,
    entry.detail
  );
}
