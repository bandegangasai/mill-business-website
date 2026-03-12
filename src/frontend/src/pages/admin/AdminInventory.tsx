import { Check } from "lucide-react";
import { useState } from "react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { type Product, getProducts, saveProducts } from "../../data/products";

export function AdminInventory() {
  const [products, setProducts] = useState<Product[]>(() => getProducts());
  const [editing, setEditing] = useState<Record<string, number>>({});
  const [saved, setSaved] = useState<Record<string, boolean>>({});

  const handleStockChange = (id: string, val: number) => {
    setEditing({ ...editing, [id]: val });
  };

  const handleSave = (id: string) => {
    const updated = products.map((p) =>
      p.id === id ? { ...p, stockKg: editing[id] ?? p.stockKg } : p,
    );
    saveProducts(updated);
    setProducts(updated);
    setSaved({ ...saved, [id]: true });
    setTimeout(() => setSaved((s) => ({ ...s, [id]: false })), 2000);
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-[oklch(0.22_0.05_38)] mb-2">
        Inventory
      </h1>
      <p className="text-[oklch(0.55_0.05_55)] text-sm mb-6">
        Update stock levels for each product
      </p>

      <div className="bg-white rounded-xl shadow-sm border border-[oklch(0.9_0.03_75)] overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-[oklch(0.95_0.03_75)] text-[oklch(0.4_0.05_50)]">
            <tr>
              <th className="text-left py-3 px-4 font-medium">Product</th>
              <th className="text-left py-3 px-4 font-medium hidden sm:table-cell">
                Category
              </th>
              <th className="text-left py-3 px-4 font-medium">Current Stock</th>
              <th className="text-left py-3 px-4 font-medium">Status</th>
              <th className="text-left py-3 px-4 font-medium">Update</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[oklch(0.93_0.02_75)]">
            {products.map((p) => {
              const currentVal = editing[p.id] ?? p.stockKg;
              const isLow = p.stockKg < 20;
              return (
                <tr key={p.id} className="hover:bg-[oklch(0.98_0.01_78)]">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={p.imageUrl}
                        alt={p.name}
                        className="w-9 h-9 rounded-lg object-cover"
                      />
                      <span className="font-medium text-[oklch(0.28_0.05_40)]">
                        {p.name}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4 hidden sm:table-cell text-[oklch(0.5_0.05_55)]">
                    {p.category}
                  </td>
                  <td className="py-3 px-4 font-bold text-[oklch(0.28_0.05_40)]">
                    {p.stockKg} kg
                  </td>
                  <td className="py-3 px-4">
                    <Badge
                      className={`border-0 text-xs ${
                        isLow
                          ? "bg-red-100 text-red-700"
                          : p.stockKg < 50
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-green-100 text-green-700"
                      }`}
                    >
                      {isLow ? "Low" : p.stockKg < 50 ? "Medium" : "Good"}
                    </Badge>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <Input
                        type="number"
                        value={currentVal}
                        onChange={(e) =>
                          handleStockChange(p.id, Number(e.target.value))
                        }
                        className="w-24 text-sm h-8"
                        min={0}
                      />
                      <Button
                        size="sm"
                        className={`h-8 text-xs ${
                          saved[p.id]
                            ? "bg-green-600 text-white border-0"
                            : "bg-[oklch(0.62_0.2_50)] text-white border-0"
                        }`}
                        onClick={() => handleSave(p.id)}
                      >
                        {saved[p.id] ? <Check className="w-3 h-3" /> : "Save"}
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
