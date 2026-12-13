"use client";
import { useState, useEffect } from "react";

interface Props {
  content: any;
  onSave: (data: any) => void;
  saving: boolean;
}

export default function ProductsForm({ content, onSave, saving }: Props) {
  const products = content?.products || [];
  const [selectedIndex, setSelectedIndex] = useState(0);
  
  const activeProduct = products[selectedIndex] || { 
    name: "", category: "Tile Adhesives", type: "", benefit: "", specs: [] 
  };

  const [form, setForm] = useState({ name: "", category: "Tile Adhesives", type: "", benefit: "", specsText: "" });

  useEffect(() => {
    if (activeProduct) {
      setForm({
        name: activeProduct.name,
        category: activeProduct.category,
        type: activeProduct.type,
        benefit: activeProduct.benefit,
        specsText: (activeProduct.specs || []).join("\n"),
      });
    }
  }, [selectedIndex, products.length]);

  const handleAddProduct = () => {
    const newProduct = {
      name: "New Product",
      category: "Tile Adhesives",
      type: "Type I, C1",
      benefit: "Short description of the product benefits.",
      specs: ["Pack size: 20 kg"],
    };
    const updatedProducts = [...products, newProduct];
    onSave({ products: updatedProducts });
    setSelectedIndex(updatedProducts.length - 1);
  };

  const handleDeleteProduct = () => {
    if (products.length <= 1) {
      alert("You must have at least one product.");
      return;
    }
    if (confirm(`Delete "${activeProduct.name}"?`)) {
      const updatedProducts = products.filter((_: any, idx: number) => idx !== selectedIndex);
      onSave({ products: updatedProducts });
      setSelectedIndex(0);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedProducts = [...products];
    updatedProducts[selectedIndex] = {
      name: form.name,
      category: form.category,
      type: form.type,
      benefit: form.benefit,
      specs: form.specsText.split("\n").map((s: string) => s.trim()).filter(Boolean),
    };
    onSave({ products: updatedProducts });
  };

  const inputClass = "w-full px-4 py-2 rounded-xl border border-black/10 focus:outline-none focus:border-nx-500 transition text-sm";

  return (
    <div className="bg-white border border-black/10 rounded-2xl p-6 md:p-8 shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-ink">Product Catalog Settings</h3>
        <button type="button" onClick={handleAddProduct} className="bg-nx-600 hover:bg-nx-700 text-white px-4 py-2 rounded-full text-xs font-bold transition shadow-sm">+ Add New Product</button>
      </div>
      
      <div className="grid md:grid-cols-12 gap-8">
        <aside className="md:col-span-4 border-r border-black/5 pr-4 max-h-[450px] overflow-y-auto space-y-1">
          <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">Select Product</label>
          {products.map((p: any, idx: number) => (
            <button key={idx} type="button" onClick={() => setSelectedIndex(idx)} className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all truncate ${selectedIndex === idx ? "bg-nx-50 text-nx-700 border-l-4 border-nx-600" : "text-body hover:bg-cream-50"}`}>{p.name}</button>
          ))}
        </aside>

        <main className="md:col-span-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1">Product Name</label>
                <input type="text" className={inputClass} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1">Category</label>
                <input type="text" className={inputClass} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1">Type / Standards</label>
              <input type="text" className={inputClass} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} required />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1">Short Description / Benefit</label>
              <textarea className={inputClass} value={form.benefit} onChange={(e) => setForm({ ...form, benefit: e.target.value })} rows={2} required />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1">Specifications (one per line)</label>
              <textarea className={`${inputClass} min-h-[120px] font-mono`} value={form.specsText} onChange={(e) => setForm({ ...form, specsText: e.target.value })} rows={5} placeholder="Coverage: 4-5 m2 per bag" required />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button type="submit" className="btn-primary flex-1 px-6 py-2.5 rounded-full text-white font-semibold text-sm shadow-md transition disabled:opacity-50" disabled={saving}>
                {saving ? "Saving..." : `Save Changes`}
              </button>
              <button type="button" onClick={handleDeleteProduct} className="border border-red-200 text-red-600 hover:bg-red-50 px-6 py-2.5 rounded-full font-semibold text-sm transition">Delete Product</button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}