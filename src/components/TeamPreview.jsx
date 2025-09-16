import { motion } from "framer-motion";

export default function TeamPreview() {
  const team = [
    { name: "Ananya Sharma", role: "AI Engineer", img: "https://via.placeholder.com/150" },
    { name: "Rahul Mehta", role: "Full Stack Developer", img: "https://via.placeholder.com/150" },
    { name: "Priya Nair", role: "UI/UX Designer", img: "https://via.placeholder.com/150" },
  ];

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-center mb-10"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Meet Our Team
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {team.map((member, i) => (
          <motion.div
            key={i}
            className="bg-white shadow-lg rounded-xl p-6 text-center hover:shadow-2xl transition"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
          >
            <img
              src={member.img}
              alt={member.name}
              className="w-24 h-24 rounded-full mx-auto mb-4"
            />
            <h3 className="text-lg font-semibold">{member.name}</h3>
            <p className="text-gray-600">{member.role}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
