import React from "react";
import { Helmet } from "react-helmet-async";

export default function ProductCard({ product }) {
  return (
    <>
      {/* SEO (only needed once per page, not inside every card usually) */}
      <Helmet>
        <title>Products — SuPrazo Technologies</title>
        <meta
          name="description"
          content="Explore SuPrazo's AI products — AI Studio, Vision API, ChatAssist."
        />
        <link rel="canonical" href="https://your-live-url.com/products" />
      </Helmet>

      <article className="rounded-xl border border-slate-200 bg-white/70 backdrop-blur-sm p-6 hover:shadow-xl transition duration-300">
        <h3 className="text-xl font-bold text-slate-900">{product.title}</h3>
        <p className="text-slate-600 mt-2">{product.desc}</p>

        {/* Tags */}
        <div className="mt-3 flex flex-wrap gap-2">
          {product.tags.map((t) => (
            <span
              key={t}
              className="text-xs px-3 py-1 rounded-full bg-gradient-to-r from-indigo-100 to-pink-100 text-slate-700"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="mt-6 flex gap-3">
          <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm rounded-lg shadow-md transition">
            🚀 Get Demo
          </button>
          <button className="px-4 py-2 bg-white border border-slate-200 hover:border-indigo-400 text-slate-700 text-sm rounded-lg shadow-sm transition">
            📘 Learn more
          </button>
        </div>
      </article>
    </>
  );
}
