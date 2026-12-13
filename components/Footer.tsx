"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { defaultContent } from "../lib/content";
import { getContentClient } from "../lib/content-client";

export default function Footer() {
  const [content, setContent] = useState(defaultContent);
  useEffect(() => {
    getContentClient().then((data) => { if (data) setContent(data); });
  }, []);
  const footer = content.footer;
  return (
    <footer className="bg-ink text-white no-print">
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl lg:text-4xl font-extrabold leading-tight mb-4">
                {footer.ctaTitle} <span className="text-nx-400">{footer.ctaHighlight}</span>?
              </h3>
              <p className="text-white/60 text-lg max-w-lg">{footer.ctaDescription}</p>
            </div>
            <div>
              <form className="flex flex-col sm:flex-row gap-3" onSubmit={(e) => {
                e.preventDefault();
                window.location.href = `mailto:${content.emailSales}?subject=New Inquiry`;
              }}>
                <input type="email" required placeholder="Your email address" className="flex-1 px-5 py-3.5 rounded-full bg-white/10 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-nx-400 focus:ring-2 focus:ring-nx-400/20 transition-all" />
                <button type="submit" className="btn-primary whitespace-nowrap">Subscribe</button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
        <div className="grid md:grid-cols-4 gap-10 lg:gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-nx-600 to-nx-700 flex items-center justify-center">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <span className="text-2xl font-extrabold tracking-tight">{content.siteName}</span>
            </div>
            <p className="text-white/50 max-w-sm mb-6 leading-relaxed">{footer.companyDescription}</p>
            <div className="flex gap-4">
              {footer.contactEmails.map((email) => (
                <a key={email.label} href={email.href} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-nx-400 hover:bg-nx-400/10 transition-all" aria-label={email.label}>
                  <span className="text-xs font-bold">{email.label[0]}</span>
                </a>
              ))}
              <a href={footer.contactPhone.href} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-nx-400 hover:bg-nx-400/10 transition-all" aria-label="Phone">
                <span className="text-xs font-bold">P</span>
              </a>
              {footer.socials.map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-nx-400 hover:bg-nx-400/10 transition-all" aria-label={social.label}>
                  <span className="text-xs font-bold">{social.label[0]}</span>
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white/30 mb-4">Explore</h4>
            <ul className="space-y-3">
              {footer.quickLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-white/60 hover:text-white hover:underline underline-offset-4 transition-colors text-sm">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white/30 mb-4">Contact</h4>
            <ul className="space-y-4 text-white/50 text-sm leading-relaxed">
              <li><a href={`mailto:${content.emailSales}`} className="hover:text-white transition-colors break-all">{content.emailSales}</a></li>
              <li><a href={`mailto:${content.emailInfo}`} className="hover:text-white transition-colors">{content.emailInfo}</a></li>
              <li>{content.phone}</li>
              <li className="text-white/30 text-xs leading-relaxed">{content.address}</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-white/30 text-sm">
          <p>{footer.copyrightPrefix}</p>
          <p>© {new Date().getFullYear()} {content.siteName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}