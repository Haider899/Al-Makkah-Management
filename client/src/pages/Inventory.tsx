import { useState, useMemo } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Edit2, Trash2, FileText, Eye } from "lucide-react";
import { toast } from "sonner";
import VehicleForm from "@/components/VehicleForm";
import VehicleDetail from "@/components/VehicleDetail";

export default function Inventory() {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [showForm, setShowForm] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<number | null>(null);
  const [editingVehicle, setEditingVehicle] = useState<number | null>(null);

  const { data: vehicles = [], isLoading, refetch } = trpc.vehicle.list.useQuery();
  const deleteVehicle = trpc.vehicle.delete.useMutation({
    onSuccess: () => {
      toast.success("Vehicle deleted successfully");
      refetch();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to delete vehicle");
    },
  });

  const filteredVehicles = useMemo(() => {
    return vehicles.filter((v: any) => {
      const matchesSearch =
        v.chassisNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        v.make?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        v.model?.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus = statusFilter === "all" || v.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [vehicles, searchTerm, statusFilter]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available":
        return "bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400";
      case "sold":
        return "bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400";
      case "reserved":
        return "bg-yellow-50 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400";
      case "maintenance":
        return "bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400";
      default:
        return "bg-gray-50 text-gray-700";
    }
  };

  if (selectedVehicle) {
    return (
      <VehicleDetail vehicleId={selectedVehicle} onBack={() => setSelectedVehicle(null)} />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Vehicle Inventory</h1>
          <p className="text-muted-foreground mt-1">
            Manage your vehicle collection and track inventory
          </p>
        </div>
        {user?.role !== "staff" && (
          <Button
            onClick={() => {
              setEditingVehicle(null);
              setShowForm(true);
            }}
            className="gap-2"
          >
            <Plus size={18} />
            Add Vehicle
          </Button>
        )}
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <Input
            placeholder="Search by chassis, make, or model..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 rounded-lg border border-input bg-background text-foreground"
        >
          <option value="all">All Status</option>
          <option value="available">Available</option>
          <option value="sold">Sold</option>
          <option value="reserved">Reserved</option>
          <option value="maintenance">Maintenance</option>
        </select>
      </div>

      {/* Vehicles Grid */}
      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-64 bg-secondary rounded-lg animate-pulse" />
          ))}
        </div>
      ) : filteredVehicles.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground mb-4">No vehicles found</p>
          {user?.role !== "staff" && (
            <Button
              onClick={() => {
                setEditingVehicle(null);
                setShowForm(true);
              }}
              variant="outline"
            >
              Add your first vehicle
            </Button>
          )}
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredVehicles.map((vehicle: any) => (
            <Card key={vehicle.id} className="overflow-hidden hover:shadow-md transition-shadow">
              <div className="p-4 space-y-3">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-foreground">
                      {vehicle.year} {vehicle.make} {vehicle.model}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Chassis: {vehicle.chassisNumber}
                    </p>
                  </div>
                  <Badge className={getStatusColor(vehicle.status)}>
                    {vehicle.status}
                  </Badge>
                </div>

                {/* Details */}
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-muted-foreground">Color</p>
                    <p className="font-medium">{vehicle.color || "N/A"}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Mileage</p>
                    <p className="font-medium">{vehicle.mileage?.toLocaleString() || "N/A"} km</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Purchase Price</p>
                    <p className="font-medium text-green-600">
                      ${parseFloat(vehicle.purchasePrice).toFixed(2)}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Sale Price</p>
                    <p className="font-medium text-blue-600">
                      {vehicle.salePrice ? `$${parseFloat(vehicle.salePrice).toFixed(2)}` : "N/A"}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-2 border-t border-border">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 gap-1"
                    onClick={() => setSelectedVehicle(vehicle.id)}
                  >
                    <Eye size={16} />
                    View
                  </Button>
                  {user?.role !== "staff" && (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 gap-1"
                        onClick={() => {
                          setEditingVehicle(vehicle.id);
                          setShowForm(true);
                        }}
                      >
                        <Edit2 size={16} />
                        Edit
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-destructive hover:text-destructive"
                        onClick={() => {
                          if (confirm("Are you sure you want to delete this vehicle?")) {
                            deleteVehicle.mutate({ id: vehicle.id });
                          }
                        }}
                      >
                        <Trash2 size={16} />
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Vehicle Form Modal */}
      {showForm && (
        <VehicleForm
          vehicleId={editingVehicle}
          onClose={() => {
            setShowForm(false);
            setEditingVehicle(null);
          }}
          onSuccess={() => {
            setShowForm(false);
            setEditingVehicle(null);
            refetch();
          }}
        />
      )}
    </div>
  );
}
