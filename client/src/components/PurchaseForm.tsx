import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";

interface PurchaseFormProps {
  onClose: () => void;
  onSuccess: () => void;
}

export default function PurchaseForm({ onClose, onSuccess }: PurchaseFormProps) {
  const [formData, setFormData] = useState({
    vehicleId: "",
    sellerName: "",
    sellerPhone: "",
    sellerEmail: "",
    sellerAddress: "",
    purchaseDate: new Date().toISOString().split("T")[0],
    purchasePrice: "",
    paymentMethod: "cash" as const,
    notes: "",
  });

  const { data: vehicles = [] } = trpc.vehicle.list.useQuery();

  const createPurchase = trpc.purchase.create.useMutation({
    onSuccess: () => {
      toast.success("Purchase recorded successfully");
      onSuccess();
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to record purchase");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.vehicleId || !formData.sellerName || !formData.purchasePrice) {
      toast.error("Please fill in all required fields");
      return;
    }

    createPurchase.mutate({
      vehicleId: parseInt(formData.vehicleId),
      sellerName: formData.sellerName,
      sellerPhone: formData.sellerPhone || undefined,
      sellerEmail: formData.sellerEmail || undefined,
      sellerAddress: formData.sellerAddress || undefined,
      purchaseDate: new Date(formData.purchaseDate),
      purchasePrice: formData.purchasePrice,
      paymentMethod: formData.paymentMethod,
      notes: formData.notes || undefined,
    } as any);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Record Vehicle Purchase</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Vehicle Selection */}
          <div>
            <label className="form-label-elegant">Vehicle *</label>
            <select
              name="vehicleId"
              value={formData.vehicleId}
              onChange={handleChange}
              className="form-input-elegant"
              required
            >
              <option value="">Select a vehicle</option>
              {vehicles.map((v: any) => (
                <option key={v.id} value={v.id}>
                  {v.year} {v.make} {v.model} - {v.chassisNumber}
                </option>
              ))}
            </select>
          </div>

          {/* Seller Information */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="form-label-elegant">Seller Name *</label>
              <Input
                name="sellerName"
                value={formData.sellerName}
                onChange={handleChange}
                placeholder="Enter seller name"
                required
              />
            </div>
            <div>
              <label className="form-label-elegant">Phone</label>
              <Input
                name="sellerPhone"
                value={formData.sellerPhone}
                onChange={handleChange}
                placeholder="Enter phone number"
              />
            </div>
          </div>

          {/* Email and Address */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="form-label-elegant">Email</label>
              <Input
                type="email"
                name="sellerEmail"
                value={formData.sellerEmail}
                onChange={handleChange}
                placeholder="Enter email address"
              />
            </div>
            <div>
              <label className="form-label-elegant">Address</label>
              <Input
                name="sellerAddress"
                value={formData.sellerAddress}
                onChange={handleChange}
                placeholder="Enter address"
              />
            </div>
          </div>

          {/* Purchase Details */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="form-label-elegant">Purchase Date *</label>
              <Input
                type="date"
                name="purchaseDate"
                value={formData.purchaseDate}
                onChange={handleChange}
                required
              />
            </div>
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
              <label className="form-label-elegant">Payment Method *</label>
              <select
                name="paymentMethod"
                value={formData.paymentMethod}
                onChange={handleChange}
                className="form-input-elegant"
              >
                <option value="cash">Cash</option>
                <option value="bank_transfer">Bank Transfer</option>
                <option value="check">Check</option>
                <option value="other">Other</option>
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
            <Button type="submit" disabled={createPurchase.isPending}>
              Record Purchase
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
