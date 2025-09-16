import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden py-20 md:py-28 hero-gradient">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 blur-3xl" />

      <div className="container relative mx-auto max-w-2xl  grid-cols-1 md:grid-cols-2 gap-12 items-center px-6">
        {/* Left content */}
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900">
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
              Productive AI
            </span>{" "}
            for teams & startups
          </h1>

          <p className="text-lg text-slate-600 max-w-xl">
            SuPrazo builds{" "}
            <span className="font-semibold text-indigo-600">
              AI products, internships, and services
            </span>{" "}
            that accelerate ideas to production. We focus on practical ML
            pipelines, delightful UX, and developer-first products.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => navigate("/products")}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl shadow-lg transition"
            >
              🚀 Explore Products
            </button>
            <button
              onClick={() => navigate("/contact")}
              className="px-6 py-3 bg-white border border-slate-200 hover:border-indigo-400 text-slate-700 font-medium rounded-xl shadow-sm transition"
            >
              💬 Contact Sales
            </button>
          </div>

          {/* Trust badge */}
          <div className="flex items-center gap-3 text-sm text-slate-600 mt-4">
            <div className="rounded-full p-2 bg-white shadow-md">✨</div>
            <div>Trusted by early-stage startups & enterprises</div>
          </div>
        </motion.div>

        {/* Right image */}
        {/* <motion.div
          className="flex justify-center md:justify-end"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <img
            src="/images/hero.png"
            alt="SuPrazo AI Illustration"
            className="w-full max-w-md md:max-w-lg h-auto object-contain rounded-xl shadow-lg"
          />
        </motion.div> */}
      </div>
    </section>
  );
}
