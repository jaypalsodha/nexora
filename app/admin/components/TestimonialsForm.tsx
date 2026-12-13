"use client";
import { useState, useEffect } from "react";

interface Props {
  content: any;
  onSave: (data: any) => void;
  saving: boolean;
}

export default function TestimonialsForm({ content, onSave, saving }: Props) {
  const testimonials = content?.testimonials || [];
  const [selectedIndex, setSelectedIndex] = useState(0);
  
  const activeTestimonial = testimonials[selectedIndex] || { name: "", role: "", quote: "" };
  const [form, setForm] = useState({ name: "", role: "", quote: "" });

  useEffect(() => {
    if (activeTestimonial) {
      setForm({
        name: activeTestimonial.name,
        role: activeTestimonial.role,
        quote: activeTestimonial.quote,
      });
    }
  }, [selectedIndex, testimonials.length]);

  const handleAdd = () => {
    const newTestimonial = {
      name: "New Client",
      role: "Project Engineer",
      quote: "Outstanding product consistency and expert site support.",
    };
    const updated = [...testimonials, newTestimonial];
    onSave({ testimonials: updated });
    setSelectedIndex(updated.length - 1);
  };

  const handleDelete = () => {
    if (testimonials.length <= 1) {
      alert("You must have at least one testimonial.");
      return;
    }
    if (confirm(`Delete testimonial from "${activeTestimonial.name}"?`)) {
      const updated = testimonials.filter((_: any, idx: number) => idx !== selectedIndex);
      onSave({ testimonials: updated });
      setSelectedIndex(0);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = [...testimonials];
    updated[selectedIndex] = {
      name: form.name,
      role: form.role,
      quote: form.quote,
    };
    onSave({ testimonials: updated });
  };

  const inputClass = "w-full px-4 py-2.5 rounded-xl border border-black/10 focus:outline-none focus:border-nx-500 transition text-sm";

  return (
    <div className="bg-white border border-black/10 rounded-2xl p-6 md:p-8 shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-ink">Client Testimonial Settings</h3>
        <button type="button" onClick={handleAdd} className="bg-nx-600 hover:bg-nx-700 text-white px-4 py-2 rounded-full text-xs font-bold transition shadow-sm">+ Add New Testimonial</button>
      </div>
      
      <div className="grid md:grid-cols-12 gap-8">
        {/* Left Side Selector */}
        <aside className="md:col-span-4 border-r border-black/5 pr-4 max-h-[450px] overflow-y-auto space-y-1">
          <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">Select Client Story</label>
          {testimonials.map((t: any, idx: number) => (
            <button key={idx} type="button" onClick={() => setSelectedIndex(idx)} className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all truncate ${selectedIndex === idx ? "bg-nx-50 text-nx-700 border-l-4 border-nx-600" : "text-body hover:bg-cream-50"}`}>{t.name}</button>
          ))}
        </aside>

        {/* Right Side Form */}
        <main className="md:col-span-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1">Client Name</label>
                <input type="text" className={inputClass} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1">Role / Subtitle</label>
                <input type="text" className={inputClass} value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} required />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1">Client Quote</label>
              <textarea className={inputClass} value={form.quote} onChange={(e) => setForm({ ...form, quote: e.target.value })} rows={4} required />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button type="submit" className="btn-primary flex-1 px-6 py-2.5 rounded-full text-white font-semibold text-sm shadow-md transition disabled:opacity-50" disabled={saving}>
                {saving ? "Saving..." : `Save Changes`}
              </button>
              <button type="button" onClick={handleDelete} className="border border-red-200 text-red-600 hover:bg-red-50 px-6 py-2.5 rounded-full font-semibold text-sm transition">Delete Testimonial</button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}