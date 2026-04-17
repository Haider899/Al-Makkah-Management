import { useMemo } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, DollarSign, Package, AlertCircle } from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

export default function Dashboard() {
  const { user } = useAuth();
  const { data: vehicles = [] } = trpc.vehicle.list.useQuery();
  const { data: sales = [] } = trpc.sale.list.useQuery();
  const { data: purchases = [] } = trpc.purchase.list.useQuery();
  const { data: expenses = [] } = trpc.expense.list.useQuery();
  // Dashboard financials query will be added later

  // Calculate key metrics
  const metrics = useMemo(() => {
    const totalRevenue = sales.reduce((sum: number, s: any) => sum + parseFloat(s.salePrice), 0);
    const totalExpenses = expenses.reduce((sum: number, e: any) => sum + parseFloat(e.amount), 0);
    const totalPurchasesCost = purchases.reduce((sum: number, p: any) => sum + parseFloat(p.purchasePrice), 0);
    const netProfit = totalRevenue - totalExpenses - totalPurchasesCost;

    const availableVehicles = vehicles.filter((v: any) => v.status === "available").length;
    const soldVehicles = vehicles.filter((v: any) => v.status === "sold").length;
    const reservedVehicles = vehicles.filter((v: any) => v.status === "reserved").length;

    return {
      totalRevenue,
      totalExpenses,
      totalPurchasesCost,
      netProfit,
      profitMargin: totalRevenue > 0 ? ((netProfit / totalRevenue) * 100).toFixed(2) : "0",
      availableVehicles,
      soldVehicles,
      reservedVehicles,
      totalVehicles: vehicles.length,
    };
  }, [vehicles, sales, purchases, expenses]);

  // Prepare chart data
  const statusChartData = [
    { name: "Available", value: metrics.availableVehicles, color: "#10b981" },
    { name: "Sold", value: metrics.soldVehicles, color: "#3b82f6" },
    { name: "Reserved", value: metrics.reservedVehicles, color: "#f59e0b" },
  ];

  const expenseChartData = useMemo(() => {
    const categories: Record<string, number> = {};
    expenses.forEach((e: any) => {
      categories[e.category] = (categories[e.category] || 0) + parseFloat(e.amount);
    });
    return Object.entries(categories).map(([name, value]) => ({
      name,
      value: parseFloat(value as any),
    }));
  }, [expenses]);

  const revenueChartData = useMemo(() => {
    // Group sales by month
    const monthlyData: Record<string, number> = {};
    sales.forEach((s: any) => {
      const date = new Date(s.saleDate);
      const month = date.toLocaleString("default", { month: "short", year: "numeric" });
      monthlyData[month] = (monthlyData[month] || 0) + parseFloat(s.salePrice);
    });
    return Object.entries(monthlyData).map(([month, revenue]) => ({
      month,
      revenue: parseFloat(revenue as any),
    }));
  }, [sales]);

  const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6"];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Financial overview and showroom analytics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Total Revenue */}
        <Card className="p-6 space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Total Revenue</p>
            <DollarSign className="text-green-600" size={20} />
          </div>
          <p className="text-3xl font-bold text-green-600">${metrics.totalRevenue.toFixed(2)}</p>
          <p className="text-xs text-muted-foreground">From {metrics.soldVehicles} sales</p>
        </Card>

        {/* Total Expenses */}
        <Card className="p-6 space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Total Expenses</p>
            <TrendingDown className="text-red-600" size={20} />
          </div>
          <p className="text-3xl font-bold text-red-600">${metrics.totalExpenses.toFixed(2)}</p>
          <p className="text-xs text-muted-foreground">{expenses.length} expense records</p>
        </Card>

        {/* Net Profit */}
        <Card className="p-6 space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Net Profit</p>
            <TrendingUp className={metrics.netProfit >= 0 ? "text-green-600" : "text-red-600"} size={20} />
          </div>
          <p className={`text-3xl font-bold ${metrics.netProfit >= 0 ? "text-green-600" : "text-red-600"}`}>
            ${metrics.netProfit.toFixed(2)}
          </p>
          <p className="text-xs text-muted-foreground">Profit Margin: {metrics.profitMargin}%</p>
        </Card>

        {/* Inventory */}
        <Card className="p-6 space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Total Inventory</p>
            <Package className="text-blue-600" size={20} />
          </div>
          <p className="text-3xl font-bold text-blue-600">{metrics.totalVehicles}</p>
          <div className="flex gap-2 text-xs">
            <Badge className="bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400">
              {metrics.availableVehicles} Available
            </Badge>
            <Badge className="bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400">
              {metrics.soldVehicles} Sold
            </Badge>
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Vehicle Status Distribution */}
        <Card className="p-6 space-y-4">
          <h2 className="text-lg font-semibold">Vehicle Status</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusChartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {statusChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Expense Breakdown */}
        {expenseChartData.length > 0 && (
          <Card className="p-6 space-y-4">
            <h2 className="text-lg font-semibold">Expenses by Category</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={expenseChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        )}
      </div>

      {/* Revenue Trend */}
      {revenueChartData.length > 0 && (
        <Card className="p-6 space-y-4">
          <h2 className="text-lg font-semibold">Monthly Revenue Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} dot={{ fill: "#10b981" }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      )}

      {/* Recent Transactions */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Sales */}
        <Card className="p-6 space-y-4">
          <h2 className="text-lg font-semibold">Recent Sales</h2>
          {sales.slice(0, 5).length === 0 ? (
            <p className="text-sm text-muted-foreground">No sales recorded yet</p>
          ) : (
            <div className="space-y-2">
              {sales.slice(0, 5).map((sale: any) => (
                <div key={sale.id} className="flex justify-between items-center p-2 rounded hover:bg-secondary/50">
                  <div>
                    <p className="text-sm font-medium">{sale.buyerName}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(sale.saleDate).toLocaleDateString()}
                    </p>
                  </div>
                  <p className="text-sm font-bold text-green-600">${parseFloat(sale.salePrice).toFixed(2)}</p>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Recent Expenses */}
        <Card className="p-6 space-y-4">
          <h2 className="text-lg font-semibold">Recent Expenses</h2>
          {expenses.slice(0, 5).length === 0 ? (
            <p className="text-sm text-muted-foreground">No expenses recorded yet</p>
          ) : (
            <div className="space-y-2">
              {expenses.slice(0, 5).map((expense: any) => (
                <div key={expense.id} className="flex justify-between items-center p-2 rounded hover:bg-secondary/50">
                  <div>
                    <p className="text-sm font-medium">{expense.description}</p>
                    <p className="text-xs text-muted-foreground">{expense.category}</p>
                  </div>
                  <p className="text-sm font-bold text-red-600">${parseFloat(expense.amount).toFixed(2)}</p>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
