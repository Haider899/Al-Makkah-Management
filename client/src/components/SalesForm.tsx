import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";

interface SalesFormProps {
  onClose: () => void;
  onSuccess: () => void;
}

export default function SalesForm({ onClose, onSuccess }: SalesFormProps) {
  const [formData, setFormData] = useState({
    vehicleId: "",
    buyerName: "",
    buyerPhone: "",
    buyerEmail: "",
    buyerAddress: "",
    saleDate: new Date().toISOString().split("T")[0],
    salePrice: "",
    paymentMethod: "cash" as const,
    notes: "",
  });

  const { data: vehicles = [] } = trpc.vehicle.list.useQuery();

  const createSale = trpc.sale.create.useMutation({
    onSuccess: () => {
      toast.success("Sale recorded successfully");
      onSuccess();
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to record sale");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.vehicleId || !formData.buyerName || !formData.salePrice) {
      toast.error("Please fill in all required fields");
      return;
    }

    createSale.mutate({
      vehicleId: parseInt(formData.vehicleId),
      buyerName: formData.buyerName,
      buyerPhone: formData.buyerPhone || undefined,
      buyerEmail: formData.buyerEmail || undefined,
      buyerAddress: formData.buyerAddress || undefined,
      saleDate: new Date(formData.saleDate),
      salePrice: formData.salePrice,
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
          <DialogTitle>Record Vehicle Sale</DialogTitle>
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
              {vehicles
                .filter((v: any) => v.status === "available")
                .map((v: any) => (
                  <option key={v.id} value={v.id}>
                    {v.year} {v.make} {v.model} - {v.chassisNumber}
                  </option>
                ))}
            </select>
          </div>

          {/* Buyer Information */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="form-label-elegant">Buyer Name *</label>
              <Input
                name="buyerName"
                value={formData.buyerName}
                onChange={handleChange}
                placeholder="Enter buyer name"
                required
              />
            </div>
            <div>
              <label className="form-label-elegant">Phone</label>
              <Input
                name="buyerPhone"
                value={formData.buyerPhone}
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
                name="buyerEmail"
                value={formData.buyerEmail}
                onChange={handleChange}
                placeholder="Enter email address"
              />
            </div>
            <div>
              <label className="form-label-elegant">Address</label>
              <Input
                name="buyerAddress"
                value={formData.buyerAddress}
                onChange={handleChange}
                placeholder="Enter address"
              />
            </div>
          </div>

          {/* Sale Details */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="form-label-elegant">Sale Date *</label>
              <Input
                type="date"
                name="saleDate"
                value={formData.saleDate}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label className="form-label-elegant">Sale Price *</label>
              <Input
                type="number"
                name="salePrice"
                value={formData.salePrice}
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
                <option value="installment">Installment</option>
                <option value="mixed">Mixed</option>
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
            <Button type="submit" disabled={createSale.isPending}>
              Record Sale
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
