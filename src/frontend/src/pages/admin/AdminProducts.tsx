import { Edit2, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import {
  INITIAL_PRODUCTS,
  type Product,
  getProducts,
  saveProducts,
} from "../../data/products";

const EMPTY_PRODUCT: Omit<Product, "id"> = {
  name: "",
  category: "Flour",
  description: "",
  imageUrl: "",
  packetVariants: [{ label: "500g Pack", weightGrams: 500, priceINR: 100 }],
  bulkVariants: [{ minKg: 10, pricePerKgINR: 50 }],
  stockKg: 100,
  isActive: true,
};

const CATEGORIES = ["Papad", "Sewai", "Masala", "Flour", "Turmeric"];

export function AdminProducts() {
  const [products, setProducts] = useState(() => getProducts());
  const [showModal, setShowModal] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [form, setForm] = useState<Omit<Product, "id">>(EMPTY_PRODUCT);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const openAdd = () => {
    setEditProduct(null);
    setForm(EMPTY_PRODUCT);
    setShowModal(true);
  };

  const openEdit = (p: Product) => {
    setEditProduct(p);
    setForm({ ...p });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name.trim()) return;
    let updated: Product[];
    if (editProduct) {
      updated = products.map((p) =>
        p.id === editProduct.id ? { ...form, id: editProduct.id } : p,
      );
    } else {
      updated = [...products, { ...form, id: `product-${Date.now()}` }];
    }
    saveProducts(updated);
    setProducts(updated);
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    const updated = products.filter((p) => p.id !== id);
    saveProducts(updated);
    setProducts(updated);
    setDeleteConfirm(null);
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-[oklch(0.22_0.05_38)]">
          Products
        </h1>
        <Button
          data-ocid="products.add_button"
          className="bg-[oklch(0.62_0.2_50)] text-white border-0"
          onClick={openAdd}
        >
          <Plus className="w-4 h-4 mr-1" /> Add Product
        </Button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-[oklch(0.9_0.03_75)] overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-[oklch(0.95_0.03_75)] text-[oklch(0.4_0.05_50)]">
            <tr>
              <th className="text-left py-3 px-4 font-medium">Product</th>
              <th className="text-left py-3 px-4 font-medium hidden md:table-cell">
                Category
              </th>
              <th className="text-left py-3 px-4 font-medium hidden lg:table-cell">
                From Price
              </th>
              <th className="text-left py-3 px-4 font-medium hidden md:table-cell">
                Stock
              </th>
              <th className="text-left py-3 px-4 font-medium">Status</th>
              <th className="text-right py-3 px-4 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[oklch(0.93_0.02_75)]">
            {products.map((p, idx) => (
              <tr
                key={p.id}
                data-ocid={`products.item.${idx + 1}`}
                className="hover:bg-[oklch(0.98_0.01_78)]"
              >
                <td className="py-3 px-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={p.imageUrl}
                      alt={p.name}
                      className="w-10 h-10 rounded-lg object-cover"
                    />
                    <span className="font-medium text-[oklch(0.28_0.05_40)]">
                      {p.name}
                    </span>
                  </div>
                </td>
                <td className="py-3 px-4 hidden md:table-cell text-[oklch(0.5_0.05_55)]">
                  {p.category}
                </td>
                <td className="py-3 px-4 hidden lg:table-cell text-[oklch(0.45_0.12_45)] font-medium">
                  ₹{p.packetVariants[0]?.priceINR}
                </td>
                <td className="py-3 px-4 hidden md:table-cell text-[oklch(0.5_0.05_55)]">
                  {p.stockKg} kg
                </td>
                <td className="py-3 px-4">
                  <Badge
                    className={
                      p.isActive
                        ? "bg-green-100 text-green-700 border-0"
                        : "bg-red-100 text-red-700 border-0"
                    }
                  >
                    {p.isActive ? "Active" : "Inactive"}
                  </Badge>
                </td>
                <td className="py-3 px-4">
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      data-ocid={`products.edit_button.${idx + 1}`}
                      onClick={() => openEdit(p)}
                      className="p-1.5 text-[oklch(0.5_0.1_240)] hover:bg-blue-50 rounded transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      data-ocid={`products.delete_button.${idx + 1}`}
                      onClick={() => setDeleteConfirm(p.id)}
                      className="p-1.5 text-red-400 hover:bg-red-50 rounded transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-[oklch(0.22_0.05_38)]">
                {editProduct ? "Edit Product" : "Add Product"}
              </h2>
              <button type="button" onClick={() => setShowModal(false)}>
                <X className="w-5 h-5 text-[oklch(0.5_0.05_55)]" />
              </button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs text-[oklch(0.5_0.05_55)]">
                    Product Name
                  </Label>
                  <Input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="mt-1 text-sm"
                    placeholder="Product name"
                  />
                </div>
                <div>
                  <Label className="text-xs text-[oklch(0.5_0.05_55)]">
                    Category
                  </Label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    className="mt-1 w-full rounded-md border border-[oklch(0.88_0.04_75)] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[oklch(0.62_0.2_50)]"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <Label className="text-xs text-[oklch(0.5_0.05_55)]">
                  Description
                </Label>
                <textarea
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  rows={3}
                  className="mt-1 w-full rounded-md border border-[oklch(0.88_0.04_75)] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[oklch(0.62_0.2_50)]"
                />
              </div>
              <div>
                <Label className="text-xs text-[oklch(0.5_0.05_55)]">
                  Image URL
                </Label>
                <Input
                  value={form.imageUrl}
                  onChange={(e) =>
                    setForm({ ...form, imageUrl: e.target.value })
                  }
                  className="mt-1 text-sm"
                  placeholder="/path/to/image.jpg"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs text-[oklch(0.5_0.05_55)]">
                    Stock (kg)
                  </Label>
                  <Input
                    type="number"
                    value={form.stockKg}
                    onChange={(e) =>
                      setForm({ ...form, stockKg: Number(e.target.value) })
                    }
                    className="mt-1 text-sm"
                  />
                </div>
                <div className="flex items-end pb-0.5">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.isActive}
                      onChange={(e) =>
                        setForm({ ...form, isActive: e.target.checked })
                      }
                      className="w-4 h-4 accent-[oklch(0.62_0.2_50)]"
                    />
                    <span className="text-sm text-[oklch(0.4_0.05_50)]">
                      Active
                    </span>
                  </label>
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <Button variant="outline" onClick={() => setShowModal(false)}>
                Cancel
              </Button>
              <Button
                className="bg-[oklch(0.62_0.2_50)] text-white border-0"
                onClick={handleSave}
              >
                Save
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 max-w-sm w-full">
            <h3 className="font-bold text-[oklch(0.22_0.05_38)] mb-2">
              Delete Product?
            </h3>
            <p className="text-sm text-[oklch(0.5_0.05_55)] mb-5">
              This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setDeleteConfirm(null)}
              >
                Cancel
              </Button>
              <Button
                className="flex-1 bg-red-600 hover:bg-red-700 text-white border-0"
                onClick={() => handleDelete(deleteConfirm)}
              >
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
