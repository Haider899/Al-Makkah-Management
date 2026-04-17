import { useState, useMemo } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Eye, Trash2, Filter } from "lucide-react";
import { toast } from "sonner";
import ExpenseForm from "@/components/ExpenseForm";

const EXPENSE_CATEGORIES = [
  "Maintenance",
  "Repair",
  "Transport",
  "Customs",
  "Insurance",
  "Registration",
  "Cleaning",
  "Utilities",
  "Staff",
  "Marketing",
  "Other",
];

export default function Expenses() {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [showForm, setShowForm] = useState(false);

  const { data: expenses = [], isLoading, refetch } = trpc.expense.list.useQuery();

  const filteredExpenses = useMemo(() => {
    return expenses.filter((e: any) => {
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch =
        e.description?.toLowerCase().includes(searchLower) ||
        e.category?.toLowerCase().includes(searchLower);
      const matchesCategory = !selectedCategory || e.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [expenses, searchTerm, selectedCategory]);

  const totalExpenses = expenses.reduce((sum: number, e: any) => sum + parseFloat(e.amount), 0);
  const vehicleExpenses = expenses
    .filter((e: any) => e.vehicleId)
    .reduce((sum: number, e: any) => sum + parseFloat(e.amount), 0);
  const showroomExpenses = expenses
    .filter((e: any) => !e.vehicleId)
    .reduce((sum: number, e: any) => sum + parseFloat(e.amount), 0);

  const categoryBreakdown = useMemo(() => {
    const breakdown: Record<string, number> = {};
    expenses.forEach((e: any) => {
      breakdown[e.category] = (breakdown[e.category] || 0) + parseFloat(e.amount);
    });
    return breakdown;
  }, [expenses]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Expense Management</h1>
          <p className="text-muted-foreground mt-1">Track vehicle and showroom expenses</p>
        </div>
        {user?.role !== "staff" && (
          <Button onClick={() => setShowForm(true)} className="gap-2">
            <Plus size={18} />
            Record Expense
          </Button>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="p-6 space-y-2">
          <p className="text-sm text-muted-foreground">Total Expenses</p>
          <p className="text-3xl font-bold text-red-600">${totalExpenses.toFixed(2)}</p>
          <p className="text-xs text-muted-foreground">{expenses.length} records</p>
        </Card>
        <Card className="p-6 space-y-2">
          <p className="text-sm text-muted-foreground">Vehicle Expenses</p>
          <p className="text-3xl font-bold text-orange-600">${vehicleExpenses.toFixed(2)}</p>
          <p className="text-xs text-muted-foreground">
            {expenses.filter((e: any) => e.vehicleId).length} records
          </p>
        </Card>
        <Card className="p-6 space-y-2">
          <p className="text-sm text-muted-foreground">Showroom Expenses</p>
          <p className="text-3xl font-bold text-purple-600">${showroomExpenses.toFixed(2)}</p>
          <p className="text-xs text-muted-foreground">
            {expenses.filter((e: any) => !e.vehicleId).length} records
          </p>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <Input
            placeholder="Search by description or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="form-input-elegant min-w-[200px]"
        >
          <option value="">All Categories</option>
          {EXPENSE_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Category Breakdown */}
      {Object.keys(categoryBreakdown).length > 0 && (
        <Card className="p-6 space-y-4">
          <h2 className="text-lg font-semibold">Expense Breakdown by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {Object.entries(categoryBreakdown).map(([category, amount]) => (
              <div key={category} className="p-3 rounded-lg bg-secondary/50 border border-border">
                <p className="text-xs text-muted-foreground truncate">{category}</p>
                <p className="text-lg font-bold text-red-600">${(amount as number).toFixed(2)}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Expenses Table */}
      {isLoading ? (
        <div className="space-y-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 bg-secondary rounded animate-pulse" />
          ))}
        </div>
      ) : filteredExpenses.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground mb-4">No expenses recorded</p>
          {user?.role !== "staff" && (
            <Button onClick={() => setShowForm(true)} variant="outline">
              Record your first expense
            </Button>
          )}
        </Card>
      ) : (
        <div className="rounded-lg border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-secondary border-b border-border">
                  <th className="px-4 py-3 text-left text-sm font-semibold">Description</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Category</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Amount</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Type</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Date</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredExpenses.map((expense: any) => (
                  <tr key={expense.id} className="border-b border-border hover:bg-secondary/50 transition-colors">
                    <td className="px-4 py-3 text-sm">
                      <p className="font-medium">{expense.description}</p>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <Badge className="bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400">
                        {expense.category}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-sm font-bold text-red-600">
                      ${parseFloat(expense.amount).toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <Badge className={expense.vehicleId ? "bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400" : "bg-purple-50 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400"}>
                        {expense.vehicleId ? "Vehicle" : "Showroom"}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      {new Date(expense.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" size="sm" className="gap-1">
                          <Eye size={14} />
                        </Button>
                        {user?.role !== "staff" && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-destructive hover:text-destructive"
                            onClick={() => {
                              toast.info("Delete functionality coming soon");
                            }}
                          >
                            <Trash2 size={14} />
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Expense Form Modal */}
      {showForm && (
        <ExpenseForm
          onClose={() => setShowForm(false)}
          onSuccess={() => {
            setShowForm(false);
            refetch();
          }}
        />
      )}
    </div>
  );
}
