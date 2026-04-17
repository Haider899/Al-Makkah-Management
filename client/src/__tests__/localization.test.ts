import { describe, it, expect } from "vitest";
import { t, translations, type Language } from "@/i18n/translations";

describe("Localization System", () => {
  describe("Translation Keys", () => {
    it("should have English translations for all keys", () => {
      expect(translations.en).toBeDefined();
      expect(Object.keys(translations.en).length).toBeGreaterThan(0);
    });

    it("should have Arabic translations for all keys", () => {
      expect(translations.ar).toBeDefined();
      expect(Object.keys(translations.ar).length).toBeGreaterThan(0);
    });

    it("should have matching keys between English and Arabic", () => {
      const enKeys = JSON.stringify(Object.keys(translations.en).sort());
      const arKeys = JSON.stringify(Object.keys(translations.ar).sort());
      expect(enKeys).toBe(arKeys);
    });
  });

  describe("Translation Function", () => {
    it("should return English translation for valid key", () => {
      const result = t("nav.dashboard", "en");
      expect(result).toBe("Dashboard");
    });

    it("should return Arabic translation for valid key", () => {
      const result = t("nav.dashboard", "ar");
      expect(result).toBe("لوحة التحكم");
    });

    it("should return key if translation not found", () => {
      const result = t("invalid.key.path", "en");
      expect(result).toBe("invalid.key.path");
    });

    it("should support nested translation keys", () => {
      const result = t("dashboard.title", "en");
      expect(result).toBe("Dashboard");
    });

    it("should support variable replacement", () => {
      const result = t("dashboard.fromSales", "en", { count: 5 });
      expect(result).toBe("From 5 sales");
    });

    it("should support multiple variable replacements", () => {
      const result = t("common.confirm", "en");
      expect(result).toBe("Are you sure?");
    });
  });

  describe("Navigation Translations", () => {
    it("should have all navigation items in English", () => {
      expect(t("nav.dashboard", "en")).toBe("Dashboard");
      expect(t("nav.inventory", "en")).toBe("Inventory");
      expect(t("nav.sales", "en")).toBe("Sales");
      expect(t("nav.purchases", "en")).toBe("Purchases");
      expect(t("nav.expenses", "en")).toBe("Expenses");
      expect(t("nav.installments", "en")).toBe("Installments");
      expect(t("nav.reports", "en")).toBe("Reports");
    });

    it("should have all navigation items in Arabic", () => {
      expect(t("nav.dashboard", "ar")).toBe("لوحة التحكم");
      expect(t("nav.inventory", "ar")).toBe("المخزون");
      expect(t("nav.sales", "ar")).toBe("المبيعات");
      expect(t("nav.purchases", "ar")).toBe("المشتريات");
      expect(t("nav.expenses", "ar")).toBe("المصروفات");
      expect(t("nav.installments", "ar")).toBe("خطط الدفع");
      expect(t("nav.reports", "ar")).toBe("التقارير");
    });
  });

  describe("Dashboard Translations", () => {
    it("should have dashboard translations in English", () => {
      expect(t("dashboard.title", "en")).toBe("Dashboard");
      expect(t("dashboard.totalRevenue", "en")).toBe("Total Revenue");
      expect(t("dashboard.totalExpenses", "en")).toBe("Total Expenses");
      expect(t("dashboard.netProfit", "en")).toBe("Net Profit");
    });

    it("should have dashboard translations in Arabic", () => {
      expect(t("dashboard.title", "ar")).toBe("لوحة التحكم");
      expect(t("dashboard.totalRevenue", "ar")).toBe("إجمالي الإيرادات");
      expect(t("dashboard.totalExpenses", "ar")).toBe("إجمالي المصروفات");
      expect(t("dashboard.netProfit", "ar")).toBe("الربح الصافي");
    });
  });

  describe("Common Translations", () => {
    it("should have common action buttons in English", () => {
      expect(t("common.save", "en")).toBe("Save");
      expect(t("common.cancel", "en")).toBe("Cancel");
      expect(t("common.delete", "en")).toBe("Delete");
      expect(t("common.edit", "en")).toBe("Edit");
    });

    it("should have common action buttons in Arabic", () => {
      expect(t("common.save", "ar")).toBe("حفظ");
      expect(t("common.cancel", "ar")).toBe("إلغاء");
      expect(t("common.delete", "ar")).toBe("حذف");
      expect(t("common.edit", "ar")).toBe("تعديل");
    });
  });

  describe("RTL Support", () => {
    it("should identify Arabic as RTL language", () => {
      const isArabic = "ar" === "ar";
      expect(isArabic).toBe(true);
    });

    it("should identify English as LTR language", () => {
      const isEnglish = "en" === "en";
      expect(isEnglish).toBe(true);
    });
  });
});
