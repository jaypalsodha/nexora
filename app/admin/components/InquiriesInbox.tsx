"use client";
import { useState, useEffect } from "react";

const ADMIN_PASSWORD = "nexora2024";

export default function InquiriesInbox() {
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/enquiry", {
      headers: { Authorization: `Bearer ${ADMIN_PASSWORD}` }
    })
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setInquiries(data.inquiries);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const active = selectedIndex !== null ? inquiries[selectedIndex] : null;

  return (
    <div className="bg-white border border-black/10 rounded-2xl p-6 md:p-8 shadow-sm">
      <h3 className="text-lg font-bold text-ink mb-6">Inquiries Inbox</h3>

      {loading ? (
        <div className="text-center py-12 text-muted text-sm font-medium">Loading inbox...</div>
      ) : inquiries.length === 0 ? (
        <div className="text-center py-12 text-muted text-sm font-medium border border-dashed border-black/10 rounded-xl">No inquiries received yet.</div>
      ) : (
        <div className="grid md:grid-cols-12 gap-8">
          {/* List panel */}
          <div className="md:col-span-5 border-r border-black/5 pr-4 max-h-[500px] overflow-y-auto space-y-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">Recent Submissions</label>
            {inquiries.map((enq, idx) => (
              <button
                key={enq.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`w-full text-left p-3 rounded-xl transition-all border ${
                  selectedIndex === idx
                    ? "bg-nx-50 border-nx-500/20 text-nx-700"
                    : "bg-white border-black/5 hover:bg-cream-50/50"
                }`}
              >
                <div className="font-bold text-sm truncate">{enq.name}</div>
                <div className="text-xs text-muted truncate mb-1">{enq.company}</div>
                <div className="text-[10px] opacity-60 font-semibold">{new Date(enq.createdAt).toLocaleDateString()}</div>
              </button>
            ))}
          </div>

          {/* Details panel */}
          <div className="md:col-span-7">
            {active ? (
              <div className="border border-black/10 rounded-2xl p-6 bg-cream-50/20 space-y-4">
                <div className="flex justify-between items-start gap-4 border-b border-black/5 pb-4">
                  <div>
                    <h4 className="font-extrabold text-ink text-base">{active.name}</h4>
                    <p className="text-xs text-muted font-medium">{active.company}</p>
                  </div>
                  <span className="text-[10px] font-bold bg-nx-600/10 text-nx-700 px-2 py-0.5 rounded">NEW</span>
                </div>

                <div className="space-y-3 text-xs text-muted">
                  <div>
                    <span className="font-bold text-ink block">Email Address</span>
                    <a href={`mailto:${active.email}`} className="text-nx-600 hover:underline">{active.email}</a>
                  </div>
                  <div>
                    <span className="font-bold text-ink block">Date Received</span>
                    <span>{new Date(active.createdAt).toLocaleString()}</span>
                  </div>
                  <div className="pt-2 border-t border-black/5">
                    <span className="font-bold text-ink block mb-1">Project Details</span>
                    <p className="bg-white p-3.5 rounded-xl border border-black/10 leading-relaxed break-words font-medium text-ink whitespace-pre-wrap">{active.details}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-muted text-sm font-medium border border-dashed border-black/10 rounded-xl h-full flex items-center justify-center">Select an inquiry to view message details.</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}