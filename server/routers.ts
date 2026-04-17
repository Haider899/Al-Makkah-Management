import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import * as db from "./db";
import { storagePut, storageGet } from "./storage";
import { notifyOwner } from "./_core/notification";

// Helper to check admin access
const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "owner" && ctx.user.role !== "admin") {
    throw new TRPCError({ code: "FORBIDDEN" });
  }
  return next({ ctx });
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // ============= VEHICLE PROCEDURES =============
  vehicle: router({
    list: protectedProcedure.query(async () => {
      return await db.getAllVehicles();
    }),

    getById: protectedProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const vehicle = await db.getVehicleById(input.id);
        if (!vehicle) throw new TRPCError({ code: "NOT_FOUND" });
        return vehicle;
      }),

    searchByChassis: protectedProcedure
      .input(z.object({ chassisNumber: z.string() }))
      .query(async ({ input }) => {
        return await db.searchVehiclesByChassis(input.chassisNumber);
      }),

    getByStatus: protectedProcedure
      .input(z.object({ status: z.string() }))
      .query(async ({ input }) => {
        return await db.getVehiclesByStatus(input.status);
      }),

    create: adminProcedure
      .input(
        z.object({
          chassisNumber: z.string(),
          make: z.string(),
          model: z.string(),
          year: z.number(),
          color: z.string().optional(),
          bodyType: z.string().optional(),
          mileage: z.number().optional(),
          engineNumber: z.string().optional(),
          registrationNumber: z.string().optional(),
          purchasePrice: z.string(),
          salePrice: z.string().optional(),
          status: z.enum(["available", "sold", "reserved", "maintenance"]).default("available"),
          purchaseDate: z.date().optional(),
          notes: z.string().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        try {
          const result = await db.createVehicle({
            ...input,
            recordedBy: ctx.user.id,
          });
          return { success: true, id: (result as any).insertId || 0 };
        } catch (error: any) {
          if (error.message.includes("Duplicate entry")) {
            throw new TRPCError({
              code: "BAD_REQUEST",
              message: "Chassis number already exists",
            });
          }
          throw error;
        }
      }),

    update: adminProcedure
      .input(
        z.object({
          id: z.number(),
          chassisNumber: z.string().optional(),
          make: z.string().optional(),
          model: z.string().optional(),
          year: z.number().optional(),
          color: z.string().optional(),
          bodyType: z.string().optional(),
          mileage: z.number().optional(),
          engineNumber: z.string().optional(),
          registrationNumber: z.string().optional(),
          purchasePrice: z.string().optional(),
          salePrice: z.string().optional(),
          status: z.enum(["available", "sold", "reserved", "maintenance"]).optional(),
          notes: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        await db.updateVehicle(id, data);
        return { success: true };
      }),

    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await db.deleteVehicle(input.id);
        return { success: true };
      }),
  }),

  // ============= DOCUMENT PROCEDURES =============
  document: router({
    getByVehicle: protectedProcedure
      .input(z.object({ vehicleId: z.number() }))
      .query(async ({ input }) => {
        return await db.getVehicleDocuments(input.vehicleId);
      }),

    upload: adminProcedure
      .input(
        z.object({
          vehicleId: z.number(),
          documentType: z.enum([
            "registration",
            "insurance",
            "purchase_invoice",
            "inspection",
            "maintenance",
            "other",
          ]),
          fileName: z.string(),
          fileBuffer: z.instanceof(Buffer),
          mimeType: z.string(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        try {
          const fileKey = `vehicles/${input.vehicleId}/documents/${Date.now()}-${input.fileName}`;
          const { url } = await storagePut(fileKey, input.fileBuffer, input.mimeType);

          const result = await db.createVehicleDocument({
            vehicleId: input.vehicleId,
            documentType: input.documentType,
            fileName: input.fileName,
            fileUrl: url,
            fileKey,
            mimeType: input.mimeType,
            fileSize: input.fileBuffer.length,
            uploadedBy: ctx.user.id,
          });

          return { success: true, id: (result as any).insertId || 0, url };
        } catch (error) {
          console.error("Document upload error:", error);
          throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
        }
      }),

    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await db.deleteVehicleDocument(input.id);
        return { success: true };
      }),

    getDownloadUrl: protectedProcedure
      .input(z.object({ fileKey: z.string() }))
      .query(async ({ input }) => {
        const { url } = await storageGet(input.fileKey);
        return { url };
      }),
  }),

  // ============= SALES PROCEDURES =============
  sale: router({
    list: protectedProcedure.query(async () => {
      return await db.getAllSales();
    }),

    getById: protectedProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return await db.getSaleById(input.id);
      }),

    getByVehicle: protectedProcedure
      .input(z.object({ vehicleId: z.number() }))
      .query(async ({ input }) => {
        return await db.getSalesByVehicle(input.vehicleId);
      }),

    create: adminProcedure
      .input(
        z.object({
          vehicleId: z.number(),
          buyerName: z.string(),
          buyerPhone: z.string().optional(),
          buyerEmail: z.string().optional(),
          buyerAddress: z.string().optional(),
          saleDate: z.date(),
          salePrice: z.string(),
          paymentMethod: z.enum(["cash", "bank_transfer", "check", "installment", "mixed"]),
          notes: z.string().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        try {
          const result = await db.createSale({
            ...input,
            recordedBy: ctx.user.id,
          });

          // Update vehicle status
          await db.updateVehicle(input.vehicleId, {
            status: "sold",
            saleDate: input.saleDate,
            salePrice: input.salePrice,
          });

          // Notify owner of new sale
          await notifyOwner({
            title: "New Vehicle Sale",
            content: `Vehicle sold for ${input.salePrice} to ${input.buyerName}`,
          });

          return { success: true, id: (result as any).insertId || 0 };
        } catch (error) {
          throw error;
        }
      }),

    update: adminProcedure
      .input(
        z.object({
          id: z.number(),
          buyerName: z.string().optional(),
          buyerPhone: z.string().optional(),
          buyerEmail: z.string().optional(),
          buyerAddress: z.string().optional(),
          salePrice: z.string().optional(),
          paymentMethod: z.enum(["cash", "bank_transfer", "check", "installment", "mixed"]).optional(),
          notes: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        await db.updateSale(id, data);
        return { success: true };
      }),
  }),

  // ============= PURCHASE PROCEDURES =============
  purchase: router({
    list: protectedProcedure.query(async () => {
      return await db.getAllPurchases();
    }),

    getById: protectedProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return await db.getPurchaseById(input.id);
      }),

    getByVehicle: protectedProcedure
      .input(z.object({ vehicleId: z.number() }))
      .query(async ({ input }) => {
        return await db.getPurchasesByVehicle(input.vehicleId);
      }),

    create: adminProcedure
      .input(
        z.object({
          vehicleId: z.number(),
          sellerName: z.string(),
          sellerPhone: z.string().optional(),
          sellerEmail: z.string().optional(),
          sellerAddress: z.string().optional(),
          purchaseDate: z.date(),
          purchasePrice: z.string(),
          paymentMethod: z.enum(["cash", "bank_transfer", "check", "other"]),
          notes: z.string().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const result = await db.createPurchase({
          ...input,
          recordedBy: ctx.user.id,
        });
        return { success: true, id: (result as any).insertId || 0 };
      }),
  }),

  // ============= EXPENSE PROCEDURES =============
  expense: router({
    list: protectedProcedure.query(async () => {
      return await db.getAllExpenses();
    }),

    getByVehicle: protectedProcedure
      .input(z.object({ vehicleId: z.number() }))
      .query(async ({ input }) => {
        return await db.getExpensesByVehicle(input.vehicleId);
      }),

    getShowroom: protectedProcedure.query(async () => {
      return await db.getShowroomExpenses();
    }),

    create: adminProcedure
      .input(
        z.object({
          vehicleId: z.number().optional(),
          category: z.enum([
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
          ]),
          description: z.string(),
          amount: z.string(),
          expenseDate: z.date(),
          paymentMethod: z.enum(["cash", "bank_transfer", "check", "credit_card", "other"]),
          notes: z.string().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const result = await db.createExpense({
          ...input,
          recordedBy: ctx.user.id,
        });

        // Notify owner if large expense
        const amount = parseFloat(input.amount);
        if (amount > 5000) {
          await notifyOwner({
            title: "Large Expense Recorded",
            content: `${input.category}: ${input.description} - Amount: ${input.amount}`,
          });
        }

        return { success: true, id: (result as any).insertId || 0 };
      }),

    update: adminProcedure
      .input(
        z.object({
          id: z.number(),
          category: z.string().optional(),
          description: z.string().optional(),
          amount: z.string().optional(),
          notes: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        await db.updateExpense(id, data);
        return { success: true };
      }),

    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await db.deleteExpense(input.id);
        return { success: true };
      }),
  }),

  // ============= INSTALLMENT PLAN PROCEDURES =============
  installmentPlan: router({
    list: protectedProcedure.query(async () => {
      return await db.getAllInstallmentPlans();
    }),

    getById: protectedProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return await db.getInstallmentPlanById(input.id);
      }),

    getBySale: protectedProcedure
      .input(z.object({ saleId: z.number() }))
      .query(async ({ input }) => {
        return await db.getInstallmentPlansBySale(input.saleId);
      }),

    create: adminProcedure
      .input(
        z.object({
          saleId: z.number(),
          vehicleId: z.number(),
          totalAmount: z.string(),
          numberOfInstallments: z.number(),
          startDate: z.date(),
          frequency: z.enum(["weekly", "biweekly", "monthly", "quarterly"]).default("monthly"),
          notes: z.string().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const totalAmount = parseFloat(input.totalAmount);
        const installmentAmount = (totalAmount / input.numberOfInstallments).toFixed(2);

        const result = await db.createInstallmentPlan({
          ...input,
          installmentAmount,
        });

        const planId = (result as any).insertId || 0;

        // Create individual payment records
        let currentDate = new Date(input.startDate);
        for (let i = 1; i <= input.numberOfInstallments; i++) {
          await db.createInstallmentPayment({
            planId,
            installmentNumber: i,
            dueDate: currentDate,
            amount: installmentAmount,
            status: "pending",
          });

          // Calculate next due date based on frequency
          currentDate = new Date(currentDate);
          if (input.frequency === "weekly") {
            currentDate.setDate(currentDate.getDate() + 7);
          } else if (input.frequency === "biweekly") {
            currentDate.setDate(currentDate.getDate() + 14);
          } else if (input.frequency === "monthly") {
            currentDate.setMonth(currentDate.getMonth() + 1);
          } else if (input.frequency === "quarterly") {
            currentDate.setMonth(currentDate.getMonth() + 3);
          }
        }

        return { success: true, id: planId };
      }),

    update: adminProcedure
      .input(
        z.object({
          id: z.number(),
          status: z.enum(["active", "completed", "defaulted"]).optional(),
          notes: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        await db.updateInstallmentPlan(id, data);
        return { success: true };
      }),
  }),

  // ============= INSTALLMENT PAYMENT PROCEDURES =============
  installmentPayment: router({
    getByPlan: protectedProcedure
      .input(z.object({ planId: z.number() }))
      .query(async ({ input }) => {
        return await db.getInstallmentPaymentsByPlan(input.planId);
      }),

    getDue: protectedProcedure.query(async () => {
      return await db.getDuePayments();
    }),

    getOverdue: protectedProcedure.query(async () => {
      return await db.getOverduePayments();
    }),

    markAsPaid: adminProcedure
      .input(
        z.object({
          id: z.number(),
          paidAmount: z.string(),
          paymentDate: z.date(),
          paymentMethod: z.enum(["cash", "bank_transfer", "check", "credit_card", "other"]),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const paidAmount = parseFloat(input.paidAmount);
        const payment = await db.getInstallmentPaymentsByPlan(0); // Get payment details

        const status = paidAmount > 0 ? "paid" : "partial";

        await db.updateInstallmentPayment(input.id, {
          paidAmount: input.paidAmount,
          paymentDate: input.paymentDate,
          paymentMethod: input.paymentMethod,
          status,
        });

        // Notify owner of payment
        await notifyOwner({
          title: "Installment Payment Received",
          content: `Payment of ${input.paidAmount} received on ${input.paymentDate}`,
        });

        return { success: true };
      }),
  }),

  // ============= FINANCIAL PROCEDURES =============
  financial: router({
    getDashboard: protectedProcedure
      .input(
        z.object({
          startDate: z.date().optional(),
          endDate: z.date().optional(),
        })
      )
      .query(async ({ input }) => {
        const totalRevenue = await db.getTotalRevenue(input.startDate, input.endDate);
        const totalExpenses = await db.getTotalExpenses(input.startDate, input.endDate);
        const vehicleCount = await db.getVehicleCount();
        const soldCount = await db.getSoldVehicleCount();

        return {
          totalRevenue,
          totalExpenses,
          netProfit: totalRevenue - totalExpenses,
          vehicleCount,
          soldCount,
          availableCount: vehicleCount - soldCount,
        };
      }),

    getTotalRevenue: protectedProcedure
      .input(
        z.object({
          startDate: z.date().optional(),
          endDate: z.date().optional(),
        })
      )
      .query(async ({ input }) => {
        return await db.getTotalRevenue(input.startDate, input.endDate);
      }),

    getTotalExpenses: protectedProcedure
      .input(
        z.object({
          startDate: z.date().optional(),
          endDate: z.date().optional(),
        })
      )
      .query(async ({ input }) => {
        return await db.getTotalExpenses(input.startDate, input.endDate);
      }),
  }),
});

export type AppRouter = typeof appRouter;
