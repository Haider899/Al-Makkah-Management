import { useState, useMemo } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Eye, Trash2 } from "lucide-react";
import { toast } from "sonner";
import PurchaseForm from "@/components/PurchaseForm";

export default function Purchases() {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);

  const { data: purchases = [], isLoading, refetch } = trpc.purchase.list.useQuery();

  const filteredPurchases = useMemo(() => {
    return purchases.filter((p: any) => {
      const searchLower = searchTerm.toLowerCase();
      return (
        p.sellerName?.toLowerCase().includes(searchLower) ||
        p.sellerPhone?.includes(searchTerm) ||
        p.vehicleId?.toString().includes(searchTerm)
      );
    });
  }, [purchases, searchTerm]);

  const totalPurchaseCost = purchases.reduce((sum: number, p: any) => sum + parseFloat(p.purchasePrice), 0);
  const avgPurchasePrice = purchases.length > 0 ? totalPurchaseCost / purchases.length : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Purchase Transactions</h1>
          <p className="text-muted-foreground mt-1">Record and track all vehicle purchases</p>
        </div>
        {user?.role !== "staff" && (
          <Button onClick={() => setShowForm(true)} className="gap-2">
            <Plus size={18} />
            Record Purchase
          </Button>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="p-6 space-y-2">
          <p className="text-sm text-muted-foreground">Total Purchases</p>
          <p className="text-3xl font-bold">{purchases.length}</p>
        </Card>
        <Card className="p-6 space-y-2">
          <p className="text-sm text-muted-foreground">Total Purchase Cost</p>
          <p className="text-3xl font-bold text-orange-600">${totalPurchaseCost.toFixed(2)}</p>
        </Card>
        <Card className="p-6 space-y-2">
          <p className="text-sm text-muted-foreground">Average Purchase Price</p>
          <p className="text-3xl font-bold text-blue-600">${avgPurchasePrice.toFixed(2)}</p>
        </Card>
      </div>

      {/* Search */}
      <div className="flex-1 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
        <Input
          placeholder="Search by seller name or phone..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Purchases Table */}
      {isLoading ? (
        <div className="space-y-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 bg-secondary rounded animate-pulse" />
          ))}
        </div>
      ) : filteredPurchases.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground mb-4">No purchases recorded</p>
          {user?.role !== "staff" && (
            <Button onClick={() => setShowForm(true)} variant="outline">
              Record your first purchase
            </Button>
          )}
        </Card>
      ) : (
        <div className="rounded-lg border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-secondary border-b border-border">
                  <th className="px-4 py-3 text-left text-sm font-semibold">Seller</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Vehicle</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Purchase Price</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Date</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Payment Method</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPurchases.map((purchase: any) => (
                  <tr key={purchase.id} className="border-b border-border hover:bg-secondary/50 transition-colors">
                    <td className="px-4 py-3 text-sm">
                      <div>
                        <p className="font-medium">{purchase.sellerName}</p>
                        <p className="text-xs text-muted-foreground">{purchase.sellerPhone}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <p className="font-medium">Vehicle ID: {purchase.vehicleId}</p>
                    </td>
                    <td className="px-4 py-3 text-sm font-medium text-orange-600">
                      ${parseFloat(purchase.purchasePrice).toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      {new Date(purchase.purchaseDate).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <Badge className="bg-purple-50 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400">
                        {purchase.paymentMethod.replace(/_/g, " ")}
                      </Badge>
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

      {/* Purchase Form Modal */}
      {showForm && (
        <PurchaseForm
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
