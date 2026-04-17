import {
  int,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  varchar,
  decimal,
  boolean,
  datetime,
  longtext,
} from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow with role-based access control.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["owner", "admin", "staff"]).default("staff").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Vehicle inventory table - core asset management
 */
export const vehicles = mysqlTable("vehicles", {
  id: int("id").autoincrement().primaryKey(),
  chassisNumber: varchar("chassisNumber", { length: 100 }).notNull().unique(),
  make: varchar("make", { length: 100 }).notNull(),
  model: varchar("model", { length: 100 }).notNull(),
  year: int("year").notNull(),
  color: varchar("color", { length: 50 }),
  bodyType: varchar("bodyType", { length: 50 }),
  mileage: int("mileage"),
  engineNumber: varchar("engineNumber", { length: 100 }),
  registrationNumber: varchar("registrationNumber", { length: 100 }),
  purchasePrice: decimal("purchasePrice", { precision: 12, scale: 2 }).notNull(),
  salePrice: decimal("salePrice", { precision: 12, scale: 2 }),
  status: mysqlEnum("status", ["available", "sold", "reserved", "maintenance"]).default("available").notNull(),
  purchaseDate: datetime("purchaseDate"),
  saleDate: datetime("saleDate"),
  notes: longtext("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Vehicle = typeof vehicles.$inferSelect;
export type InsertVehicle = typeof vehicles.$inferInsert;

/**
 * Vehicle documents - registration, insurance, invoices, etc.
 */
export const vehicleDocuments = mysqlTable("vehicleDocuments", {
  id: int("id").autoincrement().primaryKey(),
  vehicleId: int("vehicleId").notNull(),
  documentType: mysqlEnum("documentType", [
    "registration",
    "insurance",
    "purchase_invoice",
    "inspection",
    "maintenance",
    "other",
  ]).notNull(),
  fileName: varchar("fileName", { length: 255 }).notNull(),
  fileUrl: text("fileUrl").notNull(),
  fileKey: varchar("fileKey", { length: 500 }).notNull(),
  mimeType: varchar("mimeType", { length: 100 }),
  fileSize: int("fileSize"),
  uploadedBy: int("uploadedBy"),
  uploadedAt: timestamp("uploadedAt").defaultNow(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type VehicleDocument = typeof vehicleDocuments.$inferSelect;
export type InsertVehicleDocument = typeof vehicleDocuments.$inferInsert;

/**
 * Sales transactions - vehicle sales records
 */
export const sales = mysqlTable("sales", {
  id: int("id").autoincrement().primaryKey(),
  vehicleId: int("vehicleId").notNull(),
  buyerName: varchar("buyerName", { length: 255 }).notNull(),
  buyerPhone: varchar("buyerPhone", { length: 20 }),
  buyerEmail: varchar("buyerEmail", { length: 320 }),
  buyerAddress: text("buyerAddress"),
  saleDate: datetime("saleDate").notNull(),
  salePrice: decimal("salePrice", { precision: 12, scale: 2 }).notNull(),
  paymentMethod: mysqlEnum("paymentMethod", ["cash", "bank_transfer", "check", "installment", "mixed"]).notNull(),
  notes: longtext("notes"),
  recordedBy: int("recordedBy"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Sale = typeof sales.$inferSelect;
export type InsertSale = typeof sales.$inferInsert;

/**
 * Purchase transactions - vehicle purchase records
 */
export const purchases = mysqlTable("purchases", {
  id: int("id").autoincrement().primaryKey(),
  vehicleId: int("vehicleId").notNull(),
  sellerName: varchar("sellerName", { length: 255 }).notNull(),
  sellerPhone: varchar("sellerPhone", { length: 20 }),
  sellerEmail: varchar("sellerEmail", { length: 320 }),
  sellerAddress: text("sellerAddress"),
  purchaseDate: datetime("purchaseDate").notNull(),
  purchasePrice: decimal("purchasePrice", { precision: 12, scale: 2 }).notNull(),
  paymentMethod: mysqlEnum("paymentMethod", ["cash", "bank_transfer", "check", "other"]).notNull(),
  notes: longtext("notes"),
  recordedBy: int("recordedBy"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Purchase = typeof purchases.$inferSelect;
export type InsertPurchase = typeof purchases.$inferInsert;

/**
 * Expenses - vehicle-specific and showroom-level expenses
 */
export const expenses = mysqlTable("expenses", {
  id: int("id").autoincrement().primaryKey(),
  vehicleId: int("vehicleId"),
  category: mysqlEnum("category", [
    "repair",
    "maintenance",
    "transport",
    "customs",
    "insurance",
    "registration",
    "cleaning",
    "parts",
    "labor",
    "utilities",
    "rent",
    "staff",
    "marketing",
    "other",
  ]).notNull(),
  description: varchar("description", { length: 255 }).notNull(),
  amount: decimal("amount", { precision: 12, scale: 2 }).notNull(),
  expenseDate: datetime("expenseDate").notNull(),
  paymentMethod: mysqlEnum("paymentMethod", ["cash", "bank_transfer", "check", "credit_card", "other"]).notNull(),
  notes: longtext("notes"),
  recordedBy: int("recordedBy"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Expense = typeof expenses.$inferSelect;
export type InsertExpense = typeof expenses.$inferInsert;

/**
 * Installment plans - payment schedules for sold vehicles
 */
export const installmentPlans = mysqlTable("installmentPlans", {
  id: int("id").autoincrement().primaryKey(),
  saleId: int("saleId").notNull(),
  vehicleId: int("vehicleId").notNull(),
  totalAmount: decimal("totalAmount", { precision: 12, scale: 2 }).notNull(),
  numberOfInstallments: int("numberOfInstallments").notNull(),
  installmentAmount: decimal("installmentAmount", { precision: 12, scale: 2 }).notNull(),
  startDate: datetime("startDate").notNull(),
  frequency: mysqlEnum("frequency", ["weekly", "biweekly", "monthly", "quarterly"]).default("monthly").notNull(),
  status: mysqlEnum("status", ["active", "completed", "defaulted"]).default("active").notNull(),
  notes: longtext("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type InstallmentPlan = typeof installmentPlans.$inferSelect;
export type InsertInstallmentPlan = typeof installmentPlans.$inferInsert;

/**
 * Installment payments - individual payment records
 */
export const installmentPayments = mysqlTable("installmentPayments", {
  id: int("id").autoincrement().primaryKey(),
  planId: int("planId").notNull(),
  installmentNumber: int("installmentNumber").notNull(),
  dueDate: datetime("dueDate").notNull(),
  amount: decimal("amount", { precision: 12, scale: 2 }).notNull(),
  paidAmount: decimal("paidAmount", { precision: 12, scale: 2 }).default("0"),
  paymentDate: datetime("paymentDate"),
  paymentMethod: mysqlEnum("paymentMethod", ["cash", "bank_transfer", "check", "credit_card", "other"]),
  status: mysqlEnum("status", ["pending", "paid", "overdue", "partial"]).default("pending").notNull(),
  notes: longtext("notes"),
  recordedBy: int("recordedBy"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type InstallmentPayment = typeof installmentPayments.$inferSelect;
export type InsertInstallmentPayment = typeof installmentPayments.$inferInsert;

/**
 * Notification log - track sent notifications
 */
export const notificationLogs = mysqlTable("notificationLogs", {
  id: int("id").autoincrement().primaryKey(),
  type: mysqlEnum("type", [
    "installment_due",
    "installment_overdue",
    "new_sale",
    "large_expense",
    "vehicle_sold",
    "payment_received",
  ]).notNull(),
  relatedEntityType: mysqlEnum("relatedEntityType", ["sale", "installment_plan", "installment_payment", "expense"]),
  relatedEntityId: varchar("relatedEntityId", { length: 100 }),
  title: varchar("title", { length: 255 }).notNull(),
  content: longtext("content"),
  sentToOwner: boolean("sentToOwner").default(false),
  sentAt: timestamp("sentAt").defaultNow(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type NotificationLog = typeof notificationLogs.$inferSelect;
export type InsertNotificationLog = typeof notificationLogs.$inferInsert;
