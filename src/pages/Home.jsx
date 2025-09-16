import React from "react";
import Hero from "../components/Hero";
import useRevealOnScroll from "../utils/useRevealOnScroll";
import ProductPreview from "../components/ProductPreview";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import Services from "../pages/Services";

export default function Home() {
  useRevealOnScroll();

  return (
    <>
      <Helmet>
        <title>SuPrazo Technologies | AI Solutions & Internships</title>
        <meta
          name="description"
          content="Welcome to SuPrazo Technologies – offering AI products, professional services, internships, and career opportunities."
        />
      </Helmet>

      {/* Hero Section */}
      <Hero />

      {/* Products Section */}
      <section className="container mx-auto py-20 px-6 reveal">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-slate-800 mb-6">
            What We Build 🚀
          </h2>
          <p className="mb-10 text-slate-600 max-w-2xl">
            Products and services tailored to accelerate{" "}
            <span className="font-semibold text-indigo-600">
              data-driven innovations
            </span>{" "}
            and scalable pipelines.
          </p>
          <ProductPreview />
        </motion.div>
      </section>

      {/* Services Section */}
        <section className="container mx-auto py-20 px-6 reveal">
            <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            >
            
            <Services />
            
        </motion.div>
      </section>

      {/* Careers Section */}
      <section className="container mx-auto py-20 px-6 reveal">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-slate-800 mb-6">
            Team & Careers 🌟
          </h2>
          <p className="text-slate-600 max-w-2xl mb-6">
            Join our passionate team of builders and innovators shaping the
            future of AI and software development.
          </p>
          <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-xl font-semibold mb-2">
              🚀 We’re Hiring Interns!
            </h3>
            <p>
              Work on exciting real-world projects in AI, software development,
              and cloud computing.
            </p>
            <button className="mt-4 px-6 py-2 bg-white text-indigo-600 font-medium rounded-lg hover:bg-slate-100 transition">
              View Careers
            </button>
          </div>
        </motion.div>
      </section>
    </>
  );
}
