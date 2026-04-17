import { useState, useMemo } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Eye, Trash2 } from "lucide-react";
import { toast } from "sonner";
import SalesForm from "@/components/SalesForm";

export default function Sales() {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [selectedSale, setSelectedSale] = useState<number | null>(null);

  const { data: sales = [], isLoading, refetch } = trpc.sale.list.useQuery();
  // Delete functionality will be added when delete procedure is available
  // const deleteSale = trpc.sale.delete.useMutation({
  //   onSuccess: () => {
  //     toast.success("Sale deleted successfully");
  //     refetch();
  //   },
  //   onError: (error: any) => {
  //     toast.error(error.message || "Failed to delete sale");
  //   },
  // });

  const filteredSales = useMemo(() => {
    return sales.filter((s: any) => {
      const searchLower = searchTerm.toLowerCase();
      return (
        s.buyerName?.toLowerCase().includes(searchLower) ||
        s.buyerPhone?.includes(searchTerm) ||
        s.vehicleId?.toString().includes(searchTerm)
      );
    });
  }, [sales, searchTerm]);

  const totalRevenue = sales.reduce((sum: number, s: any) => sum + parseFloat(s.salePrice), 0);
  const avgSalePrice = sales.length > 0 ? totalRevenue / sales.length : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Sales Transactions</h1>
          <p className="text-muted-foreground mt-1">Record and track all vehicle sales</p>
        </div>
        {user?.role !== "staff" && (
          <Button onClick={() => setShowForm(true)} className="gap-2">
            <Plus size={18} />
            Record Sale
          </Button>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="p-6 space-y-2">
          <p className="text-sm text-muted-foreground">Total Sales</p>
          <p className="text-3xl font-bold">{sales.length}</p>
        </Card>
        <Card className="p-6 space-y-2">
          <p className="text-sm text-muted-foreground">Total Revenue</p>
          <p className="text-3xl font-bold text-green-600">${totalRevenue.toFixed(2)}</p>
        </Card>
        <Card className="p-6 space-y-2">
          <p className="text-sm text-muted-foreground">Average Sale Price</p>
          <p className="text-3xl font-bold text-blue-600">${avgSalePrice.toFixed(2)}</p>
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

      {/* Sales Table */}
      {isLoading ? (
        <div className="space-y-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 bg-secondary rounded animate-pulse" />
          ))}
        </div>
      ) : filteredSales.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground mb-4">No sales recorded</p>
          {user?.role !== "staff" && (
            <Button onClick={() => setShowForm(true)} variant="outline">
              Record your first sale
            </Button>
          )}
        </Card>
      ) : (
        <div className="rounded-lg border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-secondary border-b border-border">
                  <th className="px-4 py-3 text-left text-sm font-semibold">Buyer</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Vehicle</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Sale Price</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Date</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Status</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredSales.map((sale: any) => (
                  <tr key={sale.id} className="border-b border-border hover:bg-secondary/50 transition-colors">
                    <td className="px-4 py-3 text-sm">
                      <div>
                        <p className="font-medium">{sale.buyerName}</p>
                        <p className="text-xs text-muted-foreground">{sale.buyerPhone}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <p className="font-medium">Vehicle ID: {sale.vehicleId}</p>
                    </td>
                    <td className="px-4 py-3 text-sm font-medium text-green-600">
                      ${parseFloat(sale.salePrice).toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      {new Date(sale.saleDate).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <Badge className="bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400">
                        Completed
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

      {/* Sales Form Modal */}
      {showForm && (
        <SalesForm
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
