"use client";
import { useState } from "react";
export default function SiteInfoForm({ content, onSave, saving }: { content: any; onSave: (d: any) => void; saving: boolean }) {
  const [form, setForm] = useState({
    siteName: content?.siteName || "",
    companyName: content?.companyName || "",
    companyDescription: content?.companyDescription || "",
    address: content?.address || "",
    emailSales: content?.emailSales || "",
    emailInfo: content?.emailInfo || "",
    phone: content?.phone || "",
    whatsapp: {
      phoneNumber: content?.whatsapp?.phoneNumber || "",
      message: content?.whatsapp?.message || "",
      label: content?.whatsapp?.label || "",
    }
  });
  const sub = (e: React.FormEvent) => { e.preventDefault(); onSave(form); };
  const inputClass = "w-full px-4 py-2.5 rounded-xl border border-black/10 text-ink focus:outline-none focus:border-nx-500 focus:ring-2 focus:ring-nx-500/10 transition text-sm";
  return (
    <form onSubmit={sub} className="space-y-6">
      <div className="bg-white border border-black/10 rounded-2xl p-6 md:p-8 shadow-sm">
        <h3 className="text-lg font-bold text-ink mb-6">Core Company Profile</h3>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1">Site Title</label>
            <input type="text" className={inputClass} value={form.siteName} onChange={(e) => setForm({ ...form, siteName: e.target.value })} required />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1">Company Name</label>
            <input type="text" className={inputClass} value={form.companyName} onChange={(e) => setForm({ ...form, companyName: e.target.value })} required />
          </div>
        </div>
        <div className="mb-4">
          <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1">Company Description</label>
          <textarea className={inputClass} value={form.companyDescription} onChange={(e) => setForm({ ...form, companyDescription: e.target.value })} rows={3} required />
        </div>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1">Sales Email</label>
            <input type="email" className={inputClass} value={form.emailSales} onChange={(e) => setForm({ ...form, emailSales: e.target.value })} required />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1">General Email</label>
            <input type="email" className={inputClass} value={form.emailInfo} onChange={(e) => setForm({ ...form, emailInfo: e.target.value })} required />
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1">Phone Number</label>
            <input type="text" className={inputClass} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1">Address</label>
            <input type="text" className={inputClass} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required />
          </div>
        </div>
        <h3 className="text-lg font-bold text-ink mb-6 mt-8 pt-6 border-t border-black/5">WhatsApp Widget Settings</h3>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1">WhatsApp Number</label>
            <input type="text" className={inputClass} value={form.whatsapp.phoneNumber} onChange={(e) => setForm({ ...form, whatsapp: { ...form.whatsapp, phoneNumber: e.target.value } })} required />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1">Button Label</label>
            <input type="text" className={inputClass} value={form.whatsapp.label} onChange={(e) => setForm({ ...form, whatsapp: { ...form.whatsapp, label: e.target.value } })} required />
          </div>
        </div>
        <div className="mb-6">
          <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1">Pre-filled Message</label>
          <textarea className={inputClass} value={form.whatsapp.message} onChange={(e) => setForm({ ...form, whatsapp: { ...form.whatsapp, message: e.target.value } })} rows={2} required />
        </div>
        <button type="submit" className="btn-primary w-full md:w-auto px-6 py-2.5 rounded-full text-white font-semibold text-sm shadow-md transition disabled:opacity-50" disabled={saving}>
          {saving ? "Saving Changes..." : "Save Company & WhatsApp Details"}
        </button>
      </div>
    </form>
  );
}