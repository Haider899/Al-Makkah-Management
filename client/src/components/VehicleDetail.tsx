import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Upload, Download, Trash2, FileText } from "lucide-react";
import { toast } from "sonner";

interface VehicleDetailProps {
  vehicleId: number;
  onBack: () => void;
}

export default function VehicleDetail({ vehicleId, onBack }: VehicleDetailProps) {
  const { user } = useAuth();
  const [uploading, setUploading] = useState(false);

  const { data: vehicle, isLoading } = trpc.vehicle.getById.useQuery({ id: vehicleId });
  const { data: documents = [], refetch: refetchDocs } = trpc.document.getByVehicle.useQuery({
    vehicleId,
  });

  const deleteDoc = trpc.document.delete.useMutation({
    onSuccess: () => {
      toast.success("Document deleted");
      refetchDocs();
    },
  });

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const buffer = await file.arrayBuffer();
      // Note: This is a placeholder - actual implementation would need proper file handling
      toast.info("Document upload feature coming soon");
    } catch (error) {
      toast.error("Failed to upload document");
    } finally {
      setUploading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="h-8 bg-secondary rounded animate-pulse" />
        <div className="h-64 bg-secondary rounded animate-pulse" />
      </div>
    );
  }

  if (!vehicle) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Vehicle not found</p>
        <Button onClick={onBack} className="mt-4">
          Go Back
        </Button>
      </div>
    );
  }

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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm" onClick={onBack} className="gap-2">
          <ArrowLeft size={16} />
          Back
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold">
            {vehicle.year} {vehicle.make} {vehicle.model}
          </h1>
          <p className="text-muted-foreground">Chassis: {vehicle.chassisNumber}</p>
        </div>
        <Badge className={getStatusColor(vehicle.status)}>{vehicle.status}</Badge>
      </div>

      {/* Main Details */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Vehicle Information */}
        <Card className="p-6 space-y-4">
          <h2 className="text-xl font-semibold">Vehicle Information</h2>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Year</p>
              <p className="font-medium">{vehicle.year}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Color</p>
              <p className="font-medium">{vehicle.color || "N/A"}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Body Type</p>
              <p className="font-medium">{vehicle.bodyType || "N/A"}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Mileage</p>
              <p className="font-medium">{vehicle.mileage?.toLocaleString() || "N/A"} km</p>
            </div>
            <div>
              <p className="text-muted-foreground">Engine Number</p>
              <p className="font-medium text-xs break-all">{vehicle.engineNumber || "N/A"}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Registration</p>
              <p className="font-medium">{vehicle.registrationNumber || "N/A"}</p>
            </div>
          </div>
        </Card>

        {/* Pricing Information */}
        <Card className="p-6 space-y-4">
          <h2 className="text-xl font-semibold">Pricing</h2>
          <div className="space-y-4 text-sm">
            <div className="flex justify-between items-center pb-3 border-b border-border">
              <p className="text-muted-foreground">Purchase Price</p>
              <p className="font-medium text-green-600">
                ${parseFloat(vehicle.purchasePrice).toFixed(2)}
              </p>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-border">
              <p className="text-muted-foreground">Sale Price</p>
              <p className="font-medium text-blue-600">
                {vehicle.salePrice ? `$${parseFloat(vehicle.salePrice).toFixed(2)}` : "N/A"}
              </p>
            </div>
            {vehicle.salePrice && (
              <div className="flex justify-between items-center pt-2 bg-secondary/50 p-3 rounded-lg">
                <p className="text-muted-foreground">Profit/Loss</p>
                <p
                  className={`font-bold ${
                    parseFloat(vehicle.salePrice) > parseFloat(vehicle.purchasePrice)
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  ${(parseFloat(vehicle.salePrice) - parseFloat(vehicle.purchasePrice)).toFixed(2)}
                </p>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Dates */}
      {(vehicle.purchaseDate || vehicle.saleDate) && (
        <Card className="p-6 space-y-4">
          <h2 className="text-xl font-semibold">Dates</h2>
          <div className="grid grid-cols-2 gap-4 text-sm">
            {vehicle.purchaseDate && (
              <div>
                <p className="text-muted-foreground">Purchase Date</p>
                <p className="font-medium">
                  {new Date(vehicle.purchaseDate).toLocaleDateString()}
                </p>
              </div>
            )}
            {vehicle.saleDate && (
              <div>
                <p className="text-muted-foreground">Sale Date</p>
                <p className="font-medium">
                  {new Date(vehicle.saleDate).toLocaleDateString()}
                </p>
              </div>
            )}
          </div>
        </Card>
      )}

      {/* Notes */}
      {vehicle.notes && (
        <Card className="p-6 space-y-4">
          <h2 className="text-xl font-semibold">Notes</h2>
          <p className="text-sm text-foreground whitespace-pre-wrap">{vehicle.notes}</p>
        </Card>
      )}

      {/* Documents */}
      <Card className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Documents</h2>
          {user?.role !== "staff" && (
            <label className="cursor-pointer">
              <input
                type="file"
                onChange={handleFileUpload}
                disabled={uploading}
                className="hidden"
              />
              <Button
                size="sm"
                className="gap-2"
                disabled={uploading}
              >
                <Upload size={16} />
                {uploading ? "Uploading..." : "Upload"}
              </Button>
            </label>
          )}
        </div>

        {documents.length === 0 ? (
          <p className="text-sm text-muted-foreground py-4">No documents uploaded</p>
        ) : (
          <div className="space-y-2">
            {documents.map((doc: any) => (
              <div
                key={doc.id}
                className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-secondary/50 transition-colors"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <FileText size={18} className="text-primary flex-shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-sm truncate">{doc.fileName}</p>
                    <p className="text-xs text-muted-foreground">
                      {doc.documentType.replace(/_/g, " ")} •{" "}
                      {(doc.fileSize / 1024).toFixed(2)} KB
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1"
                    onClick={() => window.open(doc.fileUrl, "_blank")}
                  >
                    <Download size={14} />
                  </Button>
                  {user?.role !== "staff" && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-destructive hover:text-destructive"
                      onClick={() => {
                        if (confirm("Delete this document?")) {
                          deleteDoc.mutate({ id: doc.id });
                        }
                      }}
                    >
                      <Trash2 size={14} />
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
