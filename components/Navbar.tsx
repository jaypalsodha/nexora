"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useToast } from "./ToastContext";
import { defaultContent } from "../lib/content";
import { getContentClient } from "../lib/content-client";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [content, setContent] = useState(defaultContent);
  const { showToast } = useToast();

  useEffect(() => {
    getContentClient().then((data) => {
      if (data) setContent(data);
    });
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setShowBackToTop(y > 500);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    showToast("Scrolled to top");
  }, [showToast]);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const navbarLinks = content.navbar.links;

  return (
    <>
      <header
        className={`no-print fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/80 backdrop-blur-xl shadow-sm border-b border-black/5"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 h-16 lg:h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <img
                src={content.navbar.logoSrc}
                alt={content.navbar.logoAlt}
                style={{ height: "13rem", width: "auto" }}
              />
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navbarLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="nav-link text-sm font-semibold text-muted hover:text-ink transition-colors"
              >
                {l.label}
              </Link>
            ))}
            <a
              href={content.navbar.ctaHref}
              className="btn-primary text-sm !px-6 !py-2.5"
            >
              {content.navbar.ctaText}
            </a>
          </div>

          <button
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg hover:bg-black/5 transition-colors"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </nav>
      </header>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="absolute inset-y-0 right-0 w-72 bg-white shadow-2xl p-6 flex flex-col">
            <button
              className="self-end w-10 h-10 flex items-center justify-center rounded-lg hover:bg-black/5"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <nav className="mt-8 flex flex-col gap-1">
              {navbarLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 px-4 rounded-xl text-base font-semibold text-muted hover:text-ink hover:bg-nx-50 transition-colors"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <a
              href={content.navbar.ctaHref}
              onClick={() => setMobileOpen(false)}
              className="mt-4 btn-primary text-center"
            >
              {content.navbar.ctaText}
            </a>
          </div>
        </div>
      )}

      {/* Back to Top */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-24 lg:right-6 z-50 w-12 h-12 rounded-full bg-nx-600 text-white shadow-lg hover:bg-nx-700 hover:scale-110 transition-all flex items-center justify-center animate-fadeInUp"
          aria-label="Back to top"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      )}
    </>
  );
}
