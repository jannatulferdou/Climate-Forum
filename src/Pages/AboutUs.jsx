import React from "react";
import { motion } from "framer-motion";
import { FaLeaf, FaUsers, FaBook, FaShieldAlt } from "react-icons/fa";

const features = [
  {
    icon: <FaLeaf className="text-4xl text-green-600" />,
    title: "Climate Discussions",
    description: "Engage in meaningful debates and explore solutions for a greener planet.",
  },
  {
    icon: <FaUsers className="text-4xl text-green-600" />,
    title: "Membership Perks",
    description: "Unlock exclusive content, badges, and community rewards by becoming a member.",
  },
  {
    icon: <FaBook className="text-4xl text-green-600" />,
    title: "Educational Resources",
    description: "Explore expertly written articles, guides, and announcements on climate issues.",
  },
  {
    icon: <FaShieldAlt className="text-4xl text-green-600" />,
    title: "Safe Community",
    description: "Join a respectful and inclusive platform where all voices are heard.",
  },
];

const AboutUs = () => {
  return (
    <div className="w-full overflow-hidden">
      {/* Hero Section */}
      <div className="relative h-[60vh] bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1509099836639-18ba1795216d')" }}>
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/80 to-emerald-600/50 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center text-white px-6"
          >
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Welcome to <span className="text-lime-300">EcoVoice</span></h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto">
              A voice for the planet. A platform for action.
            </p>
          </motion.div>
        </div>
      </div>

      {/* About Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="py-20 px-6 max-w-7xl mx-auto text-gray-800"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
          Who We Are
        </h2>
        <p className="text-center max-w-3xl mx-auto text-lg md:text-xl leading-relaxed mb-12">
          EcoVoice is a dynamic climate and sustainability forum where individuals and organizations collaborate, educate, and inspire climate action. We connect changemakers through conversation and knowledge.
        </p>

        <div className="grid md:grid-cols-2 gap-8 text-base md:text-lg text-gray-700">
          <p>
            🌿 <strong>Mission:</strong> Empower people to speak up and act for a better environment by providing tools, knowledge, and community.
          </p>
          <p>
            🌏 <strong>Vision:</strong> A world where collective action and innovation lead to climate justice and a sustainable future for all.
          </p>
        </div>
      </motion.section>

      {/* Features Section */}
      <section className="bg-emerald-50 py-20 px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold text-emerald-800 text-center mb-12"
        >
          What You Can Expect
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg text-center"
            >
              <div className="mb-4 flex justify-center">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2 text-emerald-700">{feature.title}</h3>
              <p className="text-sm text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div className="bg-emerald-600 text-white py-16 px-6 text-center">
        <motion.h2
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold mb-4"
        >
          Ready to make an impact?
        </motion.h2>
        <p className="text-lg mb-6">Join EcoVoice and be part of a movement that’s changing the world, one voice at a time.</p>
        <a
          href="/membership"
          className="inline-block bg-white text-emerald-700 px-6 py-3 font-semibold rounded-full shadow hover:bg-emerald-100 transition"
        >
          Become a Member
        </a>
      </div>
    </div>
  );
};

export default AboutUs;
