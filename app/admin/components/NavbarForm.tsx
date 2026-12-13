"use client";
import { useState } from "react";

interface Props {
  content: any;
  onSave: (data: any) => void;
  saving: boolean;
}

export default function NavbarForm({ content, onSave, saving }: Props) {
  const [form, setForm] = useState({
    ctaText: content?.navbar?.ctaText || "Get in Touch",
    ctaHref: content?.navbar?.ctaHref || "#contact",
    logoSrc: content?.navbar?.logoSrc || "/NEXORA%20Logo%20Final-01.svg",
    logoAlt: content?.navbar?.logoAlt || "Nexora",
    links: content?.navbar?.links || []
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ navbar: form });
  };

  const inputClass = "w-full px-4 py-2.5 rounded-xl border border-black/10 text-ink focus:outline-none focus:border-nx-500 focus:ring-2 focus:ring-nx-500/10 transition text-sm";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-white border border-black/10 rounded-2xl p-6 md:p-8 shadow-sm">
        <h3 className="text-lg font-bold text-ink mb-6">Header Navigation & Logo Settings</h3>
        
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1">Logo Image Filepath (relative to /public)</label>
            <input type="text" className={inputClass} value={form.logoSrc} onChange={(e) => setForm({ ...form, logoSrc: e.target.value })} required />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1">Logo Accessibility Alt Text</label>
            <input type="text" className={inputClass} value={form.logoAlt} onChange={(e) => setForm({ ...form, logoAlt: e.target.value })} required />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1">Action CTA Button Text</label>
            <input type="text" className={inputClass} value={form.ctaText} onChange={(e) => setForm({ ...form, ctaText: e.target.value })} required />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1">Action CTA Button Link (e.g. #contact)</label>
            <input type="text" className={inputClass} value={form.ctaHref} onChange={(e) => setForm({ ...form, ctaHref: e.target.value })} required />
          </div>
        </div>

        <button type="submit" className="btn-primary w-full md:w-auto px-6 py-2.5 rounded-full text-white font-semibold text-sm shadow-md transition disabled:opacity-50" disabled={saving}>
          {saving ? "Saving Changes..." : "Save Navigation Details"}
        </button>
      </div>
    </form>
  );
}