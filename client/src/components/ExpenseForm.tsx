import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";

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

interface ExpenseFormProps {
  onClose: () => void;
  onSuccess: () => void;
}

export default function ExpenseForm({ onClose, onSuccess }: ExpenseFormProps) {
  const [formData, setFormData] = useState({
    vehicleId: "",
    category: "Maintenance",
    description: "",
    amount: "",
    notes: "",
  });

  const { data: vehicles = [] } = trpc.vehicle.list.useQuery();

  const createExpense = trpc.expense.create.useMutation({
    onSuccess: () => {
      toast.success("Expense recorded successfully");
      onSuccess();
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to record expense");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.category || !formData.description || !formData.amount) {
      toast.error("Please fill in all required fields");
      return;
    }

    createExpense.mutate({
      vehicleId: formData.vehicleId ? parseInt(formData.vehicleId) : undefined,
      category: formData.category,
      description: formData.description,
      amount: formData.amount,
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
          <DialogTitle>Record Expense</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Expense Type Selection */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="form-label-elegant">Expense Type</label>
              <div className="flex gap-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="expenseType"
                    value="vehicle"
                    defaultChecked
                    className="w-4 h-4"
                  />
                  <span className="text-sm">Vehicle</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="expenseType"
                    value="showroom"
                    className="w-4 h-4"
                  />
                  <span className="text-sm">Showroom</span>
                </label>
              </div>
            </div>

            {/* Vehicle Selection (conditional) */}
            <div>
              <label className="form-label-elegant">Vehicle (Optional)</label>
              <select
                name="vehicleId"
                value={formData.vehicleId}
                onChange={handleChange}
                className="form-input-elegant"
              >
                <option value="">Select a vehicle</option>
                {vehicles.map((v: any) => (
                  <option key={v.id} value={v.id}>
                    {v.year} {v.make} {v.model}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="form-label-elegant">Category *</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="form-input-elegant"
              required
            >
              {EXPENSE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="form-label-elegant">Description *</label>
            <Input
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter expense description"
              required
            />
          </div>

          {/* Amount */}
          <div>
            <label className="form-label-elegant">Amount *</label>
            <Input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              required
            />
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
            <Button type="submit" disabled={createExpense.isPending}>
              Record Expense
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
