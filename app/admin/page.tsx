"use client";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import SiteInfoForm from "./components/SiteInfoForm";
import NavbarForm from "./components/NavbarForm";
import ProductsForm from "./components/ProductsForm";
import TestimonialsForm from "./components/TestimonialsForm";
import InquiriesInbox from "./components/InquiriesInbox";

const ADMIN_PASSWORD = "nexora2024";

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [content, setContent] = useState<any>(null);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<"site" | "navbar" | "products" | "testimonials" | "inbox">("site");
  const [saveStatus, setSaveStatus] = useState<{ type: string; message: string } | null>(null);

  useEffect(() => {
    if (sessionStorage.getItem("admin_authenticated") === "true") setAuthenticated(true);
    fetch("/api/admin/content")
      .then((r) => r.json())
      .then((data) => { if (data.success) setContent(data.content); });
  }, []);

  const handleSave = useCallback(async (updates: any) => {
    setSaving(true); setSaveStatus(null);
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${ADMIN_PASSWORD}` },
        body: JSON.stringify(updates),
      });
      const data = await res.json();
      if (data.success) {
        setContent(data.content);
        setSaveStatus({ type: "success", message: "Content saved successfully!" });
        setTimeout(() => setSaveStatus(null), 4000);
      } else { setSaveStatus({ type: "error", message: "Save failed" }); }
    } catch { setSaveStatus({ type: "error", message: "Network error" }); }
    finally { setSaving(false); }
  }, []);

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream-50 px-4">
        <div className="bg-white/80 border border-black/5 rounded-3xl p-8 w-full max-w-md shadow-card">
          <div className="text-center mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-nx-600 to-nx-700 flex items-center justify-center mx-auto mb-3 text-white font-bold text-lg">N</div>
            <h2 className="text-xl font-extrabold text-ink">Admin Login</h2>
            <p className="text-xs text-muted">Nexora CMS</p>
          </div>
          <form onSubmit={(e) => {
            e.preventDefault();
            if (password === ADMIN_PASSWORD) {
              setAuthenticated(true);
              sessionStorage.setItem("admin_authenticated", "true");
            } else { setSaveStatus({ type: "error", message: "Invalid password" }); }
          }} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-ink mb-1">Admin Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-2 rounded-xl border border-black/10 text-sm" placeholder="Password" required />
            </div>
            {saveStatus?.type === "error" && <p className="text-xs text-red-600 font-medium">{saveStatus.message}</p>}
            <button type="submit" className="btn-primary w-full py-2 font-bold rounded-full text-white text-sm">Sign In</button>
          </form>
        </div>
      </div>
    );
  }

  const btnTab = (tab: typeof activeTab, label: string) => (
    <button onClick={() => setActiveTab(tab)} className={`text-left w-full px-4 py-3 rounded-xl font-bold text-xs transition ${activeTab === tab ? "bg-nx-600 text-white shadow-md" : "text-muted hover:bg-cream-100/50"}`}>{label}</button>
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <header className="flex items-center justify-between mb-8 pb-6 border-b border-black/5">
        <div>
          <h1 className="text-2xl font-black text-ink">Nexora Admin Panel</h1>
          <p className="text-sm text-muted">Manage website settings instantly.</p>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/" className="text-sm font-bold text-nx-600 hover:text-nx-700">View Live Site</Link>
          <button onClick={() => {
            setAuthenticated(false); setPassword(""); sessionStorage.removeItem("admin_authenticated");
          }} className="text-sm text-red-600 hover:text-red-700 font-bold">Sign Out</button>
        </div>
      </header>
      {saveStatus && <div className={`mb-6 p-4 rounded-xl text-sm font-semibold ${saveStatus.type === "success" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>{saveStatus.message}</div>}
      <div className="grid lg:grid-cols-12 gap-8">
        <aside className="lg:col-span-3">
          <nav className="flex flex-col gap-1.5">
            {btnTab("site", "Company Settings & WhatsApp")}
            {btnTab("navbar", "Header Navigation")}
            {btnTab("products", "Product Catalog Settings")}
            {btnTab("testimonials", "Customer Testimonials")}
            {btnTab("inbox", "Inquiries Inbox")}
          </nav>
        </aside>
        <main className="lg:col-span-9">
          {content ? (
            <>
              {activeTab === "site" && <SiteInfoForm content={content} onSave={handleSave} saving={saving} />}
              {activeTab === "navbar" && <NavbarForm content={content} onSave={handleSave} saving={saving} />}
              {activeTab === "products" && <ProductsForm content={content} onSave={handleSave} saving={saving} />}
              {activeTab === "testimonials" && <TestimonialsForm content={content} onSave={handleSave} saving={saving} />}
              {activeTab === "inbox" && <InquiriesInbox />}
            </>
          ) : <div className="text-center py-12 text-muted font-medium">Loading settings...</div>}
        </main>
      </div>
    </div>
  );
}