import { eq, and, desc, like, gte, lte, between, sum, count, isNull } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser,
  users,
  vehicles,
  sales,
  purchases,
  expenses,
  installmentPlans,
  installmentPayments,
  vehicleDocuments,
  notificationLogs,
  type Vehicle,
  type Sale,
  type Purchase,
  type Expense,
  type InstallmentPlan,
  type InstallmentPayment,
  type VehicleDocument,
} from "../drizzle/schema";
import { ENV } from "./_core/env";

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = "owner";
      updateSet.role = "owner";
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db
    .select()
    .from(users)
    .where(eq(users.openId, openId))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ============= VEHICLE QUERIES =============

export async function getAllVehicles() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(vehicles).orderBy(desc(vehicles.createdAt));
}

export async function getVehicleById(id: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(vehicles).where(eq(vehicles.id, id)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function searchVehiclesByChassis(chassisNumber: string) {
  const db = await getDb();
  if (!db) return [];
  return await db
    .select()
    .from(vehicles)
    .where(like(vehicles.chassisNumber, `%${chassisNumber}%`))
    .orderBy(desc(vehicles.createdAt));
}

export async function getVehiclesByStatus(status: string) {
  const db = await getDb();
  if (!db) return [];
  return await db
    .select()
    .from(vehicles)
    .where(eq(vehicles.status, status as any))
    .orderBy(desc(vehicles.createdAt));
}

export async function createVehicle(data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(vehicles).values(data);
  return result;
}

export async function updateVehicle(id: number, data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(vehicles).set(data).where(eq(vehicles.id, id));
}

export async function deleteVehicle(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(vehicles).where(eq(vehicles.id, id));
}

// ============= DOCUMENT QUERIES =============

export async function getVehicleDocuments(vehicleId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db
    .select()
    .from(vehicleDocuments)
    .where(eq(vehicleDocuments.vehicleId, vehicleId))
    .orderBy(desc(vehicleDocuments.createdAt));
}

export async function createVehicleDocument(data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(vehicleDocuments).values(data);
}

export async function deleteVehicleDocument(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(vehicleDocuments).where(eq(vehicleDocuments.id, id));
}

// ============= SALES QUERIES =============

export async function getAllSales() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(sales).orderBy(desc(sales.createdAt));
}

export async function getSaleById(id: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(sales).where(eq(sales.id, id)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function getSalesByVehicle(vehicleId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(sales).where(eq(sales.vehicleId, vehicleId));
}

export async function createSale(data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(sales).values(data);
}

export async function updateSale(id: number, data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(sales).set(data).where(eq(sales.id, id));
}

// ============= PURCHASE QUERIES =============

export async function getAllPurchases() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(purchases).orderBy(desc(purchases.createdAt));
}

export async function getPurchaseById(id: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(purchases).where(eq(purchases.id, id)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function getPurchasesByVehicle(vehicleId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(purchases).where(eq(purchases.vehicleId, vehicleId));
}

export async function createPurchase(data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(purchases).values(data);
}

// ============= EXPENSE QUERIES =============

export async function getAllExpenses() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(expenses).orderBy(desc(expenses.createdAt));
}

export async function getExpensesByVehicle(vehicleId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db
    .select()
    .from(expenses)
    .where(eq(expenses.vehicleId, vehicleId))
    .orderBy(desc(expenses.createdAt));
}

export async function getShowroomExpenses() {
  const db = await getDb();
  if (!db) return [];
  return await db
    .select()
    .from(expenses)
    .where(isNull(expenses.vehicleId))
    .orderBy(desc(expenses.createdAt));
}

export async function createExpense(data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(expenses).values(data);
}

export async function updateExpense(id: number, data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(expenses).set(data).where(eq(expenses.id, id));
}

// ============= INSTALLMENT PLAN QUERIES =============

export async function getAllInstallmentPlans() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(installmentPlans).orderBy(desc(installmentPlans.createdAt));
}

export async function getInstallmentPlanById(id: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db
    .select()
    .from(installmentPlans)
    .where(eq(installmentPlans.id, id))
    .limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function getInstallmentPlansBySale(saleId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(installmentPlans).where(eq(installmentPlans.saleId, saleId));
}

export async function createInstallmentPlan(data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(installmentPlans).values(data);
}

export async function updateInstallmentPlan(id: number, data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(installmentPlans).set(data).where(eq(installmentPlans.id, id));
}

// ============= INSTALLMENT PAYMENT QUERIES =============

export async function getInstallmentPaymentsByPlan(planId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db
    .select()
    .from(installmentPayments)
    .where(eq(installmentPayments.planId, planId))
    .orderBy(installmentPayments.installmentNumber);
}

export async function getOverduePayments() {
  const db = await getDb();
  if (!db) return [];
  const now = new Date();
  return await db
    .select()
    .from(installmentPayments)
    .where(and(eq(installmentPayments.status, "overdue" as any), lte(installmentPayments.dueDate, now)));
}

export async function getDuePayments() {
  const db = await getDb();
  if (!db) return [];
  const now = new Date();
  const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  return await db
    .select()
    .from(installmentPayments)
    .where(
      and(
        eq(installmentPayments.status, "pending" as any),
        between(installmentPayments.dueDate, now, tomorrow)
      )
    );
}

export async function createInstallmentPayment(data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(installmentPayments).values(data);
}

export async function updateInstallmentPayment(id: number, data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(installmentPayments).set(data).where(eq(installmentPayments.id, id));
}

// ============= FINANCIAL QUERIES =============

export async function getTotalRevenue(startDate?: Date, endDate?: Date) {
  const db = await getDb();
  if (!db) return 0;

  let query = db.select({ total: sum(sales.salePrice) }).from(sales);

  if (startDate && endDate) {
    query = query.where(between(sales.saleDate, startDate, endDate)) as any;
  }

  const result = await query;
  return result[0]?.total ? parseFloat(result[0].total.toString()) : 0;
}

export async function getTotalExpenses(startDate?: Date, endDate?: Date) {
  const db = await getDb();
  if (!db) return 0;

  let query = db.select({ total: sum(expenses.amount) }).from(expenses);

  if (startDate && endDate) {
    query = query.where(between(expenses.expenseDate, startDate, endDate)) as any;
  }

  const result = await query;
  return result[0]?.total ? parseFloat(result[0].total.toString()) : 0;
}

export async function getVehicleCount() {
  const db = await getDb();
  if (!db) return 0;
  const result = await db.select({ count: count() }).from(vehicles);
  return result[0]?.count || 0;
}

export async function getSoldVehicleCount() {
  const db = await getDb();
  if (!db) return 0;
  const result = await db
    .select({ count: count() })
    .from(vehicles)
    .where(eq(vehicles.status, "sold"));
  return result[0]?.count || 0;
}

// ============= NOTIFICATION QUERIES =============

export async function createNotificationLog(data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(notificationLogs).values(data);
}

export async function getNotificationLogs(limit: number = 50) {
  const db = await getDb();
  if (!db) return [];
  return await db
    .select()
    .from(notificationLogs)
    .orderBy(desc(notificationLogs.createdAt))
    .limit(limit);
}

export async function deleteSale(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(sales).where(eq(sales.id, id));
}

export async function updatePurchase(id: number, data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(purchases).set(data).where(eq(purchases.id, id));
}

export async function deletePurchase(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(purchases).where(eq(purchases.id, id));
}

export async function deleteExpense(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(expenses).where(eq(expenses.id, id));
}
