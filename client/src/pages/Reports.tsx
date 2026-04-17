import { useState, useMemo } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Download, FileText, BarChart3, TrendingUp } from "lucide-react";
import { toast } from "sonner";

export default function Reports() {
  const { user } = useAuth();
  const [selectedReport, setSelectedReport] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState({ start: "", end: "" });

  const { data: vehicles = [] } = trpc.vehicle.list.useQuery();
  const { data: sales = [] } = trpc.sale.list.useQuery();
  const { data: purchases = [] } = trpc.purchase.list.useQuery();
  const { data: expenses = [] } = trpc.expense.list.useQuery();

  // Filter data by date range
  const filteredData = useMemo(() => {
    const startDate = dateRange.start ? new Date(dateRange.start) : null;
    const endDate = dateRange.end ? new Date(dateRange.end) : null;

    const filterByDate = (items: any[]) => {
      return items.filter((item: any) => {
        const itemDate = new Date(item.saleDate || item.purchaseDate || item.createdAt);
        if (startDate && itemDate < startDate) return false;
        if (endDate && itemDate > endDate) return false;
        return true;
      });
    };

    return {
      sales: filterByDate(sales),
      purchases: filterByDate(purchases),
      expenses: filterByDate(expenses),
    };
  }, [sales, purchases, expenses, dateRange]);

  // Generate reports
  const generateSalesReport = () => {
    const totalRevenue = filteredData.sales.reduce((sum: number, s: any) => sum + parseFloat(s.salePrice), 0);
    const avgPrice = filteredData.sales.length > 0 ? totalRevenue / filteredData.sales.length : 0;

    const report = `
=== SALES REPORT ===
Generated: ${new Date().toLocaleString()}
Date Range: ${dateRange.start || "All"} to ${dateRange.end || "All"}

SUMMARY:
- Total Sales: ${filteredData.sales.length}
- Total Revenue: $${totalRevenue.toFixed(2)}
- Average Sale Price: $${avgPrice.toFixed(2)}

SALES DETAILS:
${filteredData.sales
  .map(
    (s: any) =>
      `- ${new Date(s.saleDate).toLocaleDateString()}: ${s.buyerName} - $${parseFloat(s.salePrice).toFixed(2)}`
  )
  .join("\n")}
    `;

    downloadReport(report, "sales-report.txt");
  };

  const generateExpenseReport = () => {
    const totalExpenses = filteredData.expenses.reduce((sum: number, e: any) => sum + parseFloat(e.amount), 0);

    const categoryBreakdown: Record<string, number> = {};
    filteredData.expenses.forEach((e: any) => {
      categoryBreakdown[e.category] = (categoryBreakdown[e.category] || 0) + parseFloat(e.amount);
    });

    const report = `
=== EXPENSE REPORT ===
Generated: ${new Date().toLocaleString()}
Date Range: ${dateRange.start || "All"} to ${dateRange.end || "All"}

SUMMARY:
- Total Expenses: ${filteredData.expenses.length}
- Total Amount: $${totalExpenses.toFixed(2)}

BREAKDOWN BY CATEGORY:
${Object.entries(categoryBreakdown)
  .map(([category, amount]) => `- ${category}: $${(amount as number).toFixed(2)}`)
  .join("\n")}

EXPENSE DETAILS:
${filteredData.expenses
  .map(
    (e: any) =>
      `- ${new Date(e.createdAt).toLocaleDateString()}: ${e.description} (${e.category}) - $${parseFloat(e.amount).toFixed(2)}`
  )
  .join("\n")}
    `;

    downloadReport(report, "expense-report.txt");
  };

  const generateFinancialReport = () => {
    const totalRevenue = filteredData.sales.reduce((sum: number, s: any) => sum + parseFloat(s.salePrice), 0);
    const totalExpenses = filteredData.expenses.reduce((sum: number, e: any) => sum + parseFloat(e.amount), 0);
    const totalPurchases = filteredData.purchases.reduce((sum: number, p: any) => sum + parseFloat(p.purchasePrice), 0);
    const netProfit = totalRevenue - totalExpenses - totalPurchases;
    const profitMargin = totalRevenue > 0 ? ((netProfit / totalRevenue) * 100).toFixed(2) : "0";

    const report = `
=== FINANCIAL REPORT ===
Generated: ${new Date().toLocaleString()}
Date Range: ${dateRange.start || "All"} to ${dateRange.end || "All"}

REVENUE:
- Total Sales: ${filteredData.sales.length}
- Total Revenue: $${totalRevenue.toFixed(2)}

EXPENSES:
- Total Expenses: ${filteredData.expenses.length}
- Total Amount: $${totalExpenses.toFixed(2)}

PURCHASES:
- Total Purchases: ${filteredData.purchases.length}
- Total Cost: $${totalPurchases.toFixed(2)}

PROFIT & LOSS:
- Gross Revenue: $${totalRevenue.toFixed(2)}
- Total Costs: $${(totalExpenses + totalPurchases).toFixed(2)}
- Net Profit: $${netProfit.toFixed(2)}
- Profit Margin: ${profitMargin}%
    `;

    downloadReport(report, "financial-report.txt");
  };

  const generateInventoryReport = () => {
    const statusBreakdown: Record<string, number> = {};
    vehicles.forEach((v: any) => {
      statusBreakdown[v.status] = (statusBreakdown[v.status] || 0) + 1;
    });

    const totalValue = vehicles.reduce((sum: number, v: any) => sum + parseFloat(v.purchasePrice), 0);

    const report = `
=== INVENTORY REPORT ===
Generated: ${new Date().toLocaleString()}

INVENTORY SUMMARY:
- Total Vehicles: ${vehicles.length}
- Total Inventory Value: $${totalValue.toFixed(2)}

VEHICLE STATUS:
${Object.entries(statusBreakdown)
  .map(([status, count]) => `- ${status}: ${count}`)
  .join("\n")}

VEHICLE DETAILS:
${vehicles
  .map(
    (v: any) =>
      `- ${v.year} ${v.make} ${v.model} (${v.chassisNumber}): $${parseFloat(v.purchasePrice).toFixed(2)} - Status: ${v.status}`
  )
  .join("\n")}
    `;

    downloadReport(report, "inventory-report.txt");
  };

  const downloadReport = (content: string, filename: string) => {
    const element = document.createElement("a");
    element.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(content));
    element.setAttribute("download", filename);
    element.style.display = "none";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    toast.success(`${filename} downloaded`);
  };

  const reports = [
    {
      id: "sales",
      title: "Sales Report",
      description: "Detailed sales transactions and revenue summary",
      icon: TrendingUp,
      action: generateSalesReport,
      color: "text-green-600",
    },
    {
      id: "expenses",
      title: "Expense Report",
      description: "Expense breakdown by category",
      icon: BarChart3,
      action: generateExpenseReport,
      color: "text-red-600",
    },
    {
      id: "financial",
      title: "Financial Report",
      description: "Comprehensive profit and loss statement",
      icon: FileText,
      action: generateFinancialReport,
      color: "text-blue-600",
    },
    {
      id: "inventory",
      title: "Inventory Report",
      description: "Current vehicle inventory and status",
      icon: FileText,
      action: generateInventoryReport,
      color: "text-purple-600",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Reports</h1>
        <p className="text-muted-foreground mt-1">Generate printable reports and export data</p>
      </div>

      {/* Date Range Filter */}
      <Card className="p-6 space-y-4">
        <h2 className="text-lg font-semibold">Report Filters</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="form-label-elegant">Start Date</label>
            <input
              type="date"
              value={dateRange.start}
              onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
              className="form-input-elegant"
            />
          </div>
          <div>
            <label className="form-label-elegant">End Date</label>
            <input
              type="date"
              value={dateRange.end}
              onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
              className="form-input-elegant"
            />
          </div>
          <div className="flex items-end">
            <Button
              variant="outline"
              onClick={() => setDateRange({ start: "", end: "" })}
              className="w-full"
            >
              Clear Filters
            </Button>
          </div>
        </div>
      </Card>

      {/* Available Reports */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Available Reports</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {reports.map((report) => {
            const Icon = report.icon;
            return (
              <Card key={report.id} className="p-6 space-y-4 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    <Icon className={`${report.color} flex-shrink-0 mt-1`} size={24} />
                    <div>
                      <h3 className="text-lg font-semibold">{report.title}</h3>
                      <p className="text-sm text-muted-foreground">{report.description}</p>
                    </div>
                  </div>
                </div>

                {/* Report Stats */}
                <div className="grid grid-cols-2 gap-2 text-sm">
                  {report.id === "sales" && (
                    <>
                      <div className="p-2 rounded bg-secondary/50">
                        <p className="text-muted-foreground">Sales</p>
                        <p className="font-bold">{filteredData.sales.length}</p>
                      </div>
                      <div className="p-2 rounded bg-secondary/50">
                        <p className="text-muted-foreground">Revenue</p>
                        <p className="font-bold text-green-600">
                          ${filteredData.sales.reduce((sum: number, s: any) => sum + parseFloat(s.salePrice), 0).toFixed(2)}
                        </p>
                      </div>
                    </>
                  )}
                  {report.id === "expenses" && (
                    <>
                      <div className="p-2 rounded bg-secondary/50">
                        <p className="text-muted-foreground">Expenses</p>
                        <p className="font-bold">{filteredData.expenses.length}</p>
                      </div>
                      <div className="p-2 rounded bg-secondary/50">
                        <p className="text-muted-foreground">Total</p>
                        <p className="font-bold text-red-600">
                          ${filteredData.expenses.reduce((sum: number, e: any) => sum + parseFloat(e.amount), 0).toFixed(2)}
                        </p>
                      </div>
                    </>
                  )}
                  {report.id === "financial" && (
                    <>
                      <div className="p-2 rounded bg-secondary/50">
                        <p className="text-muted-foreground">Revenue</p>
                        <p className="font-bold text-green-600">
                          ${filteredData.sales.reduce((sum: number, s: any) => sum + parseFloat(s.salePrice), 0).toFixed(2)}
                        </p>
                      </div>
                      <div className="p-2 rounded bg-secondary/50">
                        <p className="text-muted-foreground">Expenses</p>
                        <p className="font-bold text-red-600">
                          ${(filteredData.expenses.reduce((sum: number, e: any) => sum + parseFloat(e.amount), 0) + filteredData.purchases.reduce((sum: number, p: any) => sum + parseFloat(p.purchasePrice), 0)).toFixed(2)}
                        </p>
                      </div>
                    </>
                  )}
                  {report.id === "inventory" && (
                    <>
                      <div className="p-2 rounded bg-secondary/50">
                        <p className="text-muted-foreground">Vehicles</p>
                        <p className="font-bold">{vehicles.length}</p>
                      </div>
                      <div className="p-2 rounded bg-secondary/50">
                        <p className="text-muted-foreground">Value</p>
                        <p className="font-bold text-blue-600">
                          ${vehicles.reduce((sum: number, v: any) => sum + parseFloat(v.purchasePrice), 0).toFixed(2)}
                        </p>
                      </div>
                    </>
                  )}
                </div>

                {/* Download Button */}
                <Button
                  onClick={report.action}
                  className="w-full gap-2"
                  disabled={user?.role === "staff"}
                >
                  <Download size={16} />
                  Download Report
                </Button>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Export Options */}
      <Card className="p-6 space-y-4 bg-secondary/50">
        <h2 className="text-lg font-semibold">Export Options</h2>
        <p className="text-sm text-muted-foreground">
          Reports are generated as text files. For PDF exports, use your browser's print function and select "Save as PDF".
        </p>
        <div className="flex gap-3">
          <Button variant="outline" disabled>
            Export as Excel (Coming Soon)
          </Button>
          <Button variant="outline" disabled>
            Export as PDF (Coming Soon)
          </Button>
        </div>
      </Card>
    </div>
  );
}
