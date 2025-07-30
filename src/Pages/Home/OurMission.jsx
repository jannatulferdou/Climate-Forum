import React from 'react';
import { motion } from 'framer-motion';
import { FaSeedling, FaHandsHelping, FaRecycle } from 'react-icons/fa';

const OurMission = () => {
  const missionItems = [
    {
      icon: <FaSeedling />,
      title: "Promote Sustainability",
      description:
        "Empowering individuals to adopt eco-friendly habits and sustainable lifestyles for a healthier planet.",
    },
    {
      icon: <FaHandsHelping />,
      title: "Foster Community Action",
      description:
        "Building strong climate-conscious communities through collaboration, education, and local initiatives.",
    },
    {
      icon: <FaRecycle />,
      title: "Drive Climate Awareness",
      description:
        "Raising awareness and encouraging informed decisions that contribute to global climate solutions.",
    },
  ];

  return (
    <section className="relative bg-gradient-to-b from-emerald-50 to-white py-24 px-4 md:px-16 overflow-hidden">
      {/* Decorative Element */}
      <div className="absolute -top-10 left-0 w-32 h-32 bg-emerald-100 rounded-full blur-3xl opacity-40" />
      <div className="absolute -bottom-10 right-0 w-40 h-40 bg-emerald-200 rounded-full blur-2xl opacity-30" />

      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-bold text-emerald-800 text-center"
      >
        Our Mission
      </motion.h2>

      <p className="text-gray-600 text-lg max-w-3xl text-center mx-auto mt-4">
        We aim to spark a global movement of mindful climate action through awareness, participation, and innovation.
      </p>

      {/* Mission Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
        {missionItems.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -5, scale: 1.03 }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 text-center border-t-4 border-emerald-500"
          >
            <div className="text-emerald-600 text-5xl mb-4">{item.icon}</div>
            <h3 className="text-xl font-semibold text-emerald-800 mb-2">{item.title}</h3>
            <p className="text-gray-600">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default OurMission;
