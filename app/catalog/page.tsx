"use client";

import { useCallback, useMemo, useState, useEffect } from "react";
import { categories, products } from "../../lib/data";
import Link from "next/link";
import { getContentClient } from "../../lib/content-client";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  Printer, 
  Download, 
  ArrowLeft, 
  LayoutGrid, 
  Table, 
  Check, 
  BookOpen 
} from "lucide-react";

const comparisonNames = ["Nexo Eco", "Nexo Flex +", "Nexo Supreme", "BJM Plaster Waterproofing"];

export default function CatalogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [dynamicProducts, setDynamicProducts] = useState(products);

  useEffect(() => {
    getContentClient().then((c) => {
      if (c?.products) setDynamicProducts(c.products);
    });
  }, []);

  const catalogCategories = useMemo(
    () => ["All", ...categories.map((c) => c.title)],
    []
  );

  const filteredProducts = useMemo(() => {
    const search = searchQuery.trim().toLowerCase();
    return dynamicProducts.filter((product) => {
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      if (!search) return matchesCategory;
      return (
        matchesCategory &&
        (product.name.toLowerCase().includes(search) ||
          product.benefit.toLowerCase().includes(search) ||
          product.category.toLowerCase().includes(search))
      );
    });
  }, [selectedCategory, searchQuery, dynamicProducts]);

  const handlePrint = useCallback(() => window.print(), []);

  const comparisonItems = dynamicProducts.filter((p) => comparisonNames.includes(p.name));

  return (
    <main className="bg-cream-50/30 min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden pt-24 pb-16 border-b border-black/5 bg-white">
        <div className="absolute inset-0 bg-gradient-to-br from-nx-600/5 via-white to-nx-400/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[60rem] rounded-full bg-nx-600/5 blur-[100px]" />

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center animate-fadeInUp">
            <span className="badge mx-auto gap-1.5">
              <BookOpen className="w-4 h-4 text-nx-600" />
              Technical Catalog
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-ink mt-4 mb-6 leading-tight">
              Explore the full <span className="gradient-text">Nexora</span> product catalog.
            </h1>
            <p className="text-muted text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Discover our adhesive, epoxy, waterproofing, grout, and wall-finishing systems in one export-ready brochure experience.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              <a href="/nexora_product_catalogue.pdf" download className="btn-primary text-sm flex items-center gap-2 px-6 py-3 rounded-full">
                <Download className="w-4 h-4" />
                <span>Download PDF Catalogue</span>
              </a>
              <button type="button" className="btn-secondary text-sm flex items-center gap-2 px-6 py-3 rounded-full" onClick={handlePrint}>
                <Printer className="w-4 h-4" />
                <span>Print Brochure</span>
              </button>
              <Link href="/" className="btn-secondary text-sm flex items-center gap-2 px-6 py-3 rounded-full">
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Home</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Product families selector tabs */}
      <section className="py-12 bg-white border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl font-black tracking-tight text-ink mb-2">Select Product Families</h2>
            <p className="text-muted text-sm">Filter your view by our specialized construction chemistry families</p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 max-w-5xl mx-auto">
            {catalogCategories.map((cat, i) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2.5 rounded-full text-xs font-bold transition-all border ${
                  selectedCategory === cat
                    ? "bg-nx-600 text-white border-transparent shadow-md shadow-nx-600/10"
                    : "bg-white border-black/10 text-muted hover:text-ink"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main filter, search & browser controls */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6">
          {/* Controls bar */}
          <div className="flex flex-col md:flex-row gap-4 mb-8 max-w-4xl mx-auto items-center justify-between">
            <div className="w-full md:w-auto flex-1 relative max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
              <input
                id="search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search catalog products..."
                className="w-full pl-11 pr-5 py-3 rounded-xl border border-black/10 bg-white text-ink text-sm placeholder-muted font-medium focus:outline-none focus:border-nx-600 focus:ring-2 focus:ring-nx-600/20 transition-all"
              />
            </div>

            {/* View Switcher */}
            <div className="flex bg-white p-1.5 rounded-xl border border-black/10 self-stretch sm:self-auto gap-1 shadow-sm">
              <button
                onClick={() => setViewMode("grid")}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition ${
                  viewMode === "grid" ? "bg-nx-600 text-white shadow-sm" : "text-muted hover:text-ink"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Spec Grid</span>
              </button>
              <button
                onClick={() => setViewMode("table")}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition ${
                  viewMode === "table" ? "bg-nx-600 text-white shadow-sm" : "text-muted hover:text-ink"
                }`}
              >
                <Table className="w-3.5 h-3.5" />
                <span>Data Table</span>
              </button>
            </div>
          </div>

          <p className="text-center text-muted mb-8 text-xs font-semibold uppercase tracking-wider">
            Showing <span className="text-ink font-bold">{filteredProducts.length}</span> of {dynamicProducts.length} products
          </p>

          {/* Interactive display canvas with entry fades */}
          <AnimatePresence mode="wait">
            {filteredProducts.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-center py-16 bg-white border border-black/10 rounded-2xl max-w-xl mx-auto shadow-sm"
              >
                <p className="text-muted font-bold text-sm">No systems match your filter criteria.</p>
                <button onClick={() => { setSelectedCategory("All"); setSearchQuery(""); }} className="mt-2 text-nx-600 text-xs font-bold hover:underline">Reset Filters</button>
              </motion.div>
            ) : viewMode === "table" ? (
              <motion.div
                key="table"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="overflow-x-auto rounded-2xl border border-black/10 bg-white shadow-sm max-w-5xl mx-auto"
              >
                <table className="w-full text-sm text-left border-collapse">
                  <thead>
                    <tr className="bg-cream-50/50 border-b border-black/5 text-ink font-bold text-xs uppercase tracking-wider">
                      <th className="px-6 py-4">Product Name</th>
                      <th className="px-6 py-4">Category</th>
                      <th className="px-6 py-4">Classification</th>
                      <th className="px-6 py-4">Primary Benefit</th>
                      <th className="px-6 py-4">Specifications Summary</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/5 text-xs text-muted">
                    {filteredProducts.map((p) => (
                      <tr key={p.name} className="hover:bg-nx-50/30 transition-colors">
                        <td className="px-6 py-4 font-bold text-ink text-sm">{p.name}</td>
                        <td className="px-6 py-4">
                          <span className="bg-nx-600/10 text-nx-700 px-2.5 py-0.5 rounded-full font-bold">{p.category}</span>
                        </td>
                        <td className="px-6 py-4 font-medium">{p.type}</td>
                        <td className="px-6 py-4 max-w-xs">{p.benefit}</td>
                        <td className="px-6 py-4 text-[11px] leading-relaxed">{p.specs.join(" · ")}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </motion.div>
            ) : (
              <motion.div
                key="grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
              >
                {filteredProducts.map((p, i) => (
                  <motion.article
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-20px" }}
                    transition={{ duration: 0.4, delay: i * 0.03 }}
                    key={p.name}
                    className="bg-white border border-black/10 rounded-3xl p-6 shadow-sm hover:shadow-md hover:border-nx-600/10 transition flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <span className="text-[10px] font-bold tracking-wider uppercase text-nx-700 bg-nx-600/10 px-2.5 py-1 rounded-full">{p.type}</span>
                        <span className="text-[10px] font-extrabold tracking-wider uppercase text-muted bg-cream-50 border border-black/5 px-2.5 py-1 rounded-full">{p.category}</span>
                      </div>
                      <h3 className="text-lg font-bold text-ink mb-1">{p.name}</h3>
                      <p className="text-muted text-xs leading-relaxed mb-5">{p.benefit}</p>
                    </div>
                    
                    <ul className="space-y-2 pt-4 border-t border-black/5">
                      {p.specs.map((spec) => (
                        <li key={spec} className="flex items-start gap-2 text-xs text-muted leading-relaxed">
                          <Check className="w-3.5 h-3.5 text-nx-600 mt-0.5 shrink-0" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.article>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Comparison Matrix */}
      <section className="py-16 border-t border-black/5 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl font-black tracking-tight text-ink mb-2">Flagship System Comparison</h2>
            <p className="text-muted text-sm">Compare technical classifications and suitability side-by-side</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {comparisonItems.map((p) => (
              <article
                key={p.name}
                className="bg-cream-50/30 border border-black/10 rounded-3xl p-6 hover:shadow-sm transition"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-ink">{p.name}</h3>
                    <span className="text-xs font-semibold text-muted">{p.category}</span>
                  </div>
                  <span className="text-[10px] font-bold tracking-wider uppercase text-nx-700 bg-nx-600/10 px-2.5 py-1 rounded-full">{p.type}</span>
                </div>
                <p className="text-muted text-xs leading-relaxed mb-5">{p.benefit}</p>
                <ul className="space-y-2.5 pt-4 border-t border-black/5">
                  {p.specs.map((spec) => (
                    <li key={spec} className="flex items-start gap-2 text-xs text-muted leading-relaxed">
                      <Check className="w-3.5 h-3.5 text-nx-600 mt-0.5 shrink-0" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}