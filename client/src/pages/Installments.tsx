import { useState, useMemo } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Eye, AlertCircle, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
// import InstallmentForm from "@/components/InstallmentForm";
// Placeholder - InstallmentForm will be created next

export default function Installments() {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);

  const { data: plans = [], isLoading, refetch } = trpc.installmentPlan.list.useQuery();
  const { data: duePayments = [] } = trpc.installmentPayment.getDue.useQuery();
  const { data: overduePayments = [] } = trpc.installmentPayment.getOverdue.useQuery();
  const payments = [...duePayments, ...overduePayments];

  const filteredPlans = useMemo(() => {
    return plans.filter((p: any) => {
      const searchLower = searchTerm.toLowerCase();
      return (
        p.buyerName?.toLowerCase().includes(searchLower) ||
        p.buyerPhone?.includes(searchTerm) ||
        p.saleId?.toString().includes(searchTerm)
      );
    });
  }, [plans, searchTerm]);

  const planStats = useMemo(() => {
    const totalPlans = plans.length;
    const activePlans = plans.filter((p: any) => p.status === "active").length;
    const completedPlans = plans.filter((p: any) => p.status === "completed").length;
    const totalAmount = plans.reduce((sum: number, p: any) => sum + parseFloat(p.totalAmount), 0);
    const paidAmount = payments.reduce((sum: number, pay: any) => sum + parseFloat(pay.amountPaid), 0);
    const pendingAmount = totalAmount - paidAmount;

    return { totalPlans, activePlans, completedPlans, totalAmount, paidAmount, pendingAmount };
  }, [plans, payments]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400";
      case "completed":
        return "bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400";
      case "overdue":
        return "bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400";
      default:
        return "bg-gray-50 text-gray-700";
    }
  };

  const getPlanProgress = (plan: any) => {
    const planPayments = payments.filter((p: any) => p.installmentPlanId === plan.id);
    const paidAmount = planPayments.reduce((sum: number, p: any) => sum + parseFloat(p.amountPaid), 0);
    const totalAmount = parseFloat(plan.totalAmount);
    return totalAmount > 0 ? (paidAmount / totalAmount) * 100 : 0;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Installment Plans</h1>
          <p className="text-muted-foreground mt-1">Manage payment schedules for sold vehicles</p>
        </div>
        {user?.role !== "staff" && (
          <Button onClick={() => setShowForm(true)} className="gap-2">
            <Plus size={18} />
            Create Plan
          </Button>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="p-6 space-y-2">
          <p className="text-sm text-muted-foreground">Total Plans</p>
          <p className="text-3xl font-bold">{planStats.totalPlans}</p>
          <p className="text-xs text-muted-foreground">
            {planStats.activePlans} active, {planStats.completedPlans} completed
          </p>
        </Card>
        <Card className="p-6 space-y-2">
          <p className="text-sm text-muted-foreground">Total Amount</p>
          <p className="text-3xl font-bold text-blue-600">${planStats.totalAmount.toFixed(2)}</p>
        </Card>
        <Card className="p-6 space-y-2">
          <p className="text-sm text-muted-foreground">Amount Paid</p>
          <p className="text-3xl font-bold text-green-600">${planStats.paidAmount.toFixed(2)}</p>
        </Card>
        <Card className="p-6 space-y-2">
          <p className="text-sm text-muted-foreground">Pending Amount</p>
          <p className="text-3xl font-bold text-orange-600">${planStats.pendingAmount.toFixed(2)}</p>
        </Card>
      </div>

      {/* Search */}
      <div className="flex-1 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
        <Input
          placeholder="Search by buyer name or phone..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Installment Plans */}
      {isLoading ? (
        <div className="space-y-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-20 bg-secondary rounded animate-pulse" />
          ))}
        </div>
      ) : filteredPlans.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground mb-4">No installment plans created</p>
          {user?.role !== "staff" && (
            <Button onClick={() => setShowForm(true)} variant="outline">
              Create your first plan
            </Button>
          )}
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredPlans.map((plan: any) => {
            const progress = getPlanProgress(plan);
            const planPayments = payments.filter((p: any) => p.installmentPlanId === plan.id);
            const nextPaymentDue = planPayments
              .filter((p: any) => !p.paymentDate)
              .sort((a: any, b: any) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())[0];

            return (
              <Card key={plan.id} className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold">{plan.buyerName}</h3>
                      <Badge className={getStatusColor(plan.status)}>{plan.status}</Badge>
                      {nextPaymentDue && (
                        <Badge className="bg-yellow-50 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400 gap-1">
                          <AlertCircle size={14} />
                          Payment Due
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Sale ID: {plan.saleId} • {planPayments.length} payments
                    </p>
                  </div>
                  <Button variant="outline" size="sm" className="gap-1">
                    <Eye size={14} />
                    View
                  </Button>
                </div>

                {/* Payment Details */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                  <div>
                    <p className="text-muted-foreground">Total Amount</p>
                    <p className="font-bold text-lg">${parseFloat(plan.totalAmount).toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Monthly Payment</p>
                    <p className="font-bold text-lg">${parseFloat(plan.monthlyPayment).toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Start Date</p>
                    <p className="font-medium">{new Date(plan.startDate).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Number of Months</p>
                    <p className="font-bold text-lg">{plan.numberOfMonths}</p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Payment Progress</span>
                    <span className="font-medium">{progress.toFixed(0)}%</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-blue-600 h-full transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                {/* Next Payment Due */}
                {nextPaymentDue && (
                  <div className="p-3 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-900">
                    <p className="text-sm font-medium text-yellow-900 dark:text-yellow-200">
                      Next Payment Due: {new Date(nextPaymentDue.dueDate).toLocaleDateString()} •{" "}
                      ${parseFloat(nextPaymentDue.amount).toFixed(2)}
                    </p>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}

      {/* Installment Form Modal - Coming Soon */}
      {/* {showForm && (
        <InstallmentForm
          onClose={() => setShowForm(false)}
          onSuccess={() => {
            setShowForm(false);
            refetch();
          }}
        />
      )} */}
    </div>
  );
}
