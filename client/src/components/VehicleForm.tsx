import { useState, useEffect } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import { X } from "lucide-react";

interface VehicleFormProps {
  vehicleId?: number | null;
  onClose: () => void;
  onSuccess: () => void;
}

export default function VehicleForm({ vehicleId, onClose, onSuccess }: VehicleFormProps) {
  const [formData, setFormData] = useState<any>({
    chassisNumber: "",
    make: "",
    model: "",
    year: new Date().getFullYear(),
    color: "",
    bodyType: "",
    mileage: "",
    engineNumber: "",
    registrationNumber: "",
    purchasePrice: "",
    salePrice: "",
    status: "available",
    notes: "",
  });

  const { data: vehicle } = trpc.vehicle.getById.useQuery(
    { id: vehicleId! },
    { enabled: !!vehicleId }
  );

  const createVehicle = trpc.vehicle.create.useMutation({
    onSuccess: () => {
      toast.success("Vehicle added successfully");
      onSuccess();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to add vehicle");
    },
  });

  const updateVehicle = trpc.vehicle.update.useMutation({
    onSuccess: () => {
      toast.success("Vehicle updated successfully");
      onSuccess();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to update vehicle");
    },
  });

  useEffect(() => {
    if (vehicle) {
      setFormData({
        chassisNumber: vehicle.chassisNumber,
        make: vehicle.make,
        model: vehicle.model,
        year: vehicle.year,
        color: vehicle.color || "",
        bodyType: vehicle.bodyType || "",
        mileage: vehicle.mileage?.toString() || "",
        engineNumber: vehicle.engineNumber || "",
        registrationNumber: vehicle.registrationNumber || "",
        purchasePrice: vehicle.purchasePrice,
        salePrice: vehicle.salePrice || "",
        status: vehicle.status as any,
        notes: vehicle.notes || "",
      });
    }
  }, [vehicle]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.chassisNumber || !formData.make || !formData.model || !formData.purchasePrice) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (vehicleId) {
      updateVehicle.mutate({
        id: vehicleId,
        ...formData,
        mileage: formData.mileage ? parseInt(formData.mileage as any) : undefined,
      } as any);
    } else {
      createVehicle.mutate({
        ...formData,
        mileage: formData.mileage ? parseInt(formData.mileage as any) : undefined,
      } as any);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev: any) => ({
      ...prev,
      [name]: name === "year" || name === "mileage" ? (value ? parseInt(value) : "") : value,
    }));
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{vehicleId ? "Edit Vehicle" : "Add New Vehicle"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Row 1 */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="form-label-elegant">Chassis Number *</label>
              <Input
                name="chassisNumber"
                value={formData.chassisNumber}
                onChange={handleChange}
                placeholder="Enter chassis number"
                required
              />
            </div>
            <div>
              <label className="form-label-elegant">Year *</label>
              <Input
                type="number"
                name="year"
                value={formData.year}
                onChange={handleChange}
                min="1900"
                max={new Date().getFullYear() + 1}
                required
              />
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="form-label-elegant">Make *</label>
              <Input
                name="make"
                value={formData.make}
                onChange={handleChange}
                placeholder="e.g., Toyota"
                required
              />
            </div>
            <div>
              <label className="form-label-elegant">Model *</label>
              <Input
                name="model"
                value={formData.model}
                onChange={handleChange}
                placeholder="e.g., Camry"
                required
              />
            </div>
            <div>
              <label className="form-label-elegant">Color</label>
              <Input
                name="color"
                value={formData.color}
                onChange={handleChange}
                placeholder="e.g., Black"
              />
            </div>
          </div>

          {/* Row 3 */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="form-label-elegant">Body Type</label>
              <Input
                name="bodyType"
                value={formData.bodyType}
                onChange={handleChange}
                placeholder="e.g., Sedan"
              />
            </div>
            <div>
              <label className="form-label-elegant">Mileage (km)</label>
              <Input
                type="number"
                name="mileage"
                value={formData.mileage}
                onChange={handleChange}
                placeholder="0"
              />
            </div>
          </div>

          {/* Row 4 */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="form-label-elegant">Engine Number</label>
              <Input
                name="engineNumber"
                value={formData.engineNumber}
                onChange={handleChange}
                placeholder="Enter engine number"
              />
            </div>
            <div>
              <label className="form-label-elegant">Registration Number</label>
              <Input
                name="registrationNumber"
                value={formData.registrationNumber}
                onChange={handleChange}
                placeholder="Enter registration number"
              />
            </div>
          </div>

          {/* Row 5 */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="form-label-elegant">Purchase Price *</label>
              <Input
                type="number"
                name="purchasePrice"
                value={formData.purchasePrice}
                onChange={handleChange}
                placeholder="0.00"
                step="0.01"
                required
              />
            </div>
            <div>
              <label className="form-label-elegant">Sale Price</label>
              <Input
                type="number"
                name="salePrice"
                value={formData.salePrice}
                onChange={handleChange}
                placeholder="0.00"
                step="0.01"
              />
            </div>
            <div>
              <label className="form-label-elegant">Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="form-input-elegant"
              >
                <option value="available">Available</option>
                <option value="sold">Sold</option>
                <option value="reserved">Reserved</option>
                <option value="maintenance">Maintenance</option>
              </select>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="form-label-elegant">Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Add any additional notes..."
              rows={3}
              className="form-input-elegant"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 justify-end pt-4 border-t border-border">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={createVehicle.isPending || updateVehicle.isPending}
            >
              {vehicleId ? "Update Vehicle" : "Add Vehicle"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
