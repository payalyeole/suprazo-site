import { motion } from "framer-motion";

export default function Services() {
  const services = [
    {
      title: "AI Solutions",
      desc: "Custom AI models, NLP, and computer vision solutions tailored for industries.",
      icon: "🤖",
    },
    {
      title: "Web Development",
      desc: "Full-stack responsive websites with modern frameworks and best practices.",
      icon: "💻",
    },
    {
      title: "Mobile Apps",
      desc: "Cross-platform apps with sleek UI/UX and high performance.",
      icon: "📱",
    },
    {
      title: "Internship Programs",
      desc: "Hands-on learning experiences to upskill students and freshers.",
      icon: "🎓",
    },
    {
      title: "Cloud Services",
      desc: "Secure, scalable cloud deployment and integration for enterprises.",
      icon: "☁️",
    },
    {
      title: "Consulting",
      desc: "Guidance on AI adoption, tech strategy, and digital transformation.",
      icon: "📊",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <motion.h1
        className="text-4xl md:text-5xl font-bold text-center mb-10"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Our Services
      </motion.h1>

      <p className="text-center text-lg text-gray-600 max-w-3xl mx-auto mb-14">
        At SuPrazo Technologies, we deliver innovative services that blend
        technology, creativity, and strategy to empower businesses and careers.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {services.map((service, i) => (
          <motion.div
            key={i}
            className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 text-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
          >
            <div className="text-5xl mb-4">{service.icon}</div>
            <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
            <p className="text-gray-600">{service.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
