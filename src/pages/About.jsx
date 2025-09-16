import React from 'react'
import { Helmet } from 'react-helmet-async'
import useRevealOnScroll from '../utils/useRevealOnScroll'
import { motion } from "framer-motion";

export default function About() {
  useRevealOnScroll()

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "SuPrazo Technologies",
    "url": "https://your-live-url.com",
    "logo": "https://your-live-url.com/logo.png",
    "sameAs": [
      "https://linkedin.com/company/suprazo",
      "https://twitter.com/suprazo"
    ],
    "foundingDate": "2022",
    "founders": [
      {
        "@type": "Person",
        "name": "SuPrazo Team"
      }
    ],
    "description": "SuPrazo Technologies builds AI-powered products, services, and training programs that help startups and enterprises accelerate their journey from ideas to impact."
  }

  return (

    <section className="container mx-auto py-12 space-y-12">
      <Helmet>
        <title>About — SuPrazo Technologies</title>
        <meta
          name="description"
          content="Learn about SuPrazo Technologies, our mission, vision, and milestones in building AI-powered solutions and training programs."
        />
        <script type="application/ld+json">{JSON.stringify(orgSchema)}</script>
      </Helmet>


      <motion.h1
        className="text-4xl md:text-5xl font-extrabold text-center leading-tight bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        About SuPrazo Technologies
      </motion.h1>

      <header className="text-center max-w-3xl mx-auto reveal">
        <p className="text-lg text-slate-600 leading-relaxed">
          SuPrazo Technologies is dedicated to building impactful{" "}
          <span className="font-semibold text-indigo-600">AI products</span>,
          offering{" "}
          <span className="font-semibold text-indigo-600">internships</span> to
          nurture talent, and delivering{" "}
          <span className="font-semibold text-indigo-600">services</span> that
          enable innovation. Our mission is to bridge the gap between
          cutting-edge technology and real-world applications.
        </p>
      </header>

      {/* Mission / Vision / Values */}
      <div className="grid md:grid-cols-3 gap-8 reveal">
        {[
          {
            title: "Our Mission",
            text: "To empower startups and enterprises by providing AI solutions that transform ideas into scalable products.",
            icon: "🚀"
          },
          {
            title: "Our Vision",
            text: "To be a global leader in practical AI, fostering innovation and creating opportunities for the next generation of developers.",
            icon: "🌟"
          },
          {
            title: "Our Values",
            text: (
              <ul className="list-disc list-inside space-y-1">
                <li>Innovation with impact</li>
                <li>Transparency and trust</li>
                <li>Continuous learning</li>
              </ul>
            ),
            icon: "💡"
          }
        ].map((item, i) => (
          <motion.div
            key={i}
            className="rounded-xl bg-white shadow-md p-6 hover:shadow-lg transition border border-slate-100"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
          >
            <div className="text-3xl">{item.icon}</div>
            <h2 className="font-semibold text-xl mt-3 mb-2 text-slate-900">
              {item.title}
            </h2>
            <div className="text-slate-600 text-base">{item.text}</div>
          </motion.div>
        ))}
      </div>

      {/* Timeline */}
<div className="reveal max-w-4xl mx-auto py-12">
  <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-supra-700">
    Our Journey
  </h2>
  <ol className="relative border-l-4 border-supra-200 space-y-12">
    {/* Timeline Item */}
    <li className="ml-8 relative">
      <span className="absolute -left-6 top-0 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-supra-500 to-supra-700 text-white shadow-lg text-2xl animate-bounce">
        🚀
      </span>
      <div className="bg-white shadow-lg p-6 rounded-xl hover:scale-105 transition-transform duration-300">
        <h3 className="text-xl font-bold text-supra-700">2022 — Founded</h3>
        <p className="mt-2 text-slate-600">
          SuPrazo Technologies is born with a vision to deliver practical AI solutions.
        </p>
      </div>
    </li>

    <li className="ml-8 relative">
      <span className="absolute -left-6 top-0 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-supra-500 to-supra-700 text-white shadow-lg text-2xl animate-bounce delay-150">
        🤝
      </span>
      <div className="bg-white shadow-lg p-6 rounded-xl hover:scale-105 transition-transform duration-300">
        <h3 className="text-xl font-bold text-supra-700">2023 — Partnerships</h3>
        <p className="mt-2 text-slate-600">
          Collaborated with startups to integrate AI into their core products.
        </p>
      </div>
    </li>

    <li className="ml-8 relative">
      <span className="absolute -left-6 top-0 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-supra-500 to-supra-700 text-white shadow-lg text-2xl animate-bounce delay-300">
        🎓
      </span>
      <div className="bg-white shadow-lg p-6 rounded-xl hover:scale-105 transition-transform duration-300">
        <h3 className="text-xl font-bold text-supra-700">2024 — Internship Program</h3>
        <p className="mt-2 text-slate-600">
          Launched an internship program to mentor young developers in AI and full-stack development.
        </p>
      </div>
    </li>

    <li className="ml-8 relative">
      <span className="absolute -left-6 top-0 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-supra-500 to-supra-700 text-white shadow-lg text-2xl animate-bounce delay-450">
        🌍
      </span>
      <div className="bg-white shadow-lg p-6 rounded-xl hover:scale-105 transition-transform duration-300">
        <h3 className="text-xl font-bold text-supra-700">2025 — Global Reach</h3>
        <p className="mt-2 text-slate-600">
          Expanding globally with products and services tailored to enterprises and startups worldwide.
        </p>
      </div>
    </li>
  </ol>
</div>

    </section>
  )
}

// Do you also want me to add a team members section (with photos, names, roles, and LinkedIn links) below the timeline? That would make the About page feel more complete and human.