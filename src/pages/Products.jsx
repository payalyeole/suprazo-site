import React from "react";
import useRevealOnScroll from "../utils/useRevealOnScroll";
import ProductCard from "../components/ProductCard";
import { motion } from "framer-motion";

const PRODUCTS = [
  { id: "ai-studio", title: "AI Studio", desc: "End-to-end model building", tags: ["MLOps", "SDK"] },
  { id: "vision-api", title: "Vision API", desc: "Automated image analysis", tags: ["CV", "API"] },
  { id: "chatassist", title: "ChatAssist", desc: "Conversational support", tags: ["NLP", "Bot"] },
  // add more
];

export default function Products() {
  useRevealOnScroll();

  return (
    <section className="relative py-16 bg-gradient-to-b from-white via-slate-50 to-white overflow-hidden">
      {/* Decorative gradient blobs */}
      <div className="absolute top-10 left-0 w-72 h-72 bg-indigo-400/20 blur-3xl rounded-full -z-10"></div>
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-pink-400/20 blur-3xl rounded-full -z-10"></div>

      <div className="container mx-auto px-6 reveal">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h1 className="text-4xl font-extrabold">
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
              Our Products
            </span>
          </h1>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Explore powerful AI-driven tools designed to accelerate{" "}
            <span className="font-semibold text-indigo-600">innovation</span> and deliver{" "}
            <span className="font-semibold text-pink-500">real-world impact.</span>
          </p>
        </motion.div>

        {/* Product Cards Grid */}
        <motion.div
          className="grid sm:grid-cols-2 md:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.2 }
            }
          }}
        >
          {PRODUCTS.map((p) => (
            <motion.div
              key={p.id}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <ProductCard product={p} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
