import React from 'react';
import { motion } from 'framer-motion';
import { FaHeadset, FaEnvelopeOpenText, FaFacebookMessenger } from 'react-icons/fa';

const Support = () => {
  return (
    <motion.section
      className="bg-gradient-to-br from-emerald-50 to-white py-20 pt-40 px-6"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-emerald-800 mb-4">Need Help? We're Here for You!</h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-12">
          Our support team is dedicated to helping you make the most of your EcoVoice experience.
          Reach out anytime with questions, concerns, or feedback.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Live Chat */}
          <div className="bg-white border border-emerald-100 rounded-2xl shadow hover:shadow-lg transition p-6">
            <div className="text-emerald-600 text-4xl mb-4">
              <FaHeadset />
            </div>
            <h3 className="text-xl font-semibold mb-2">Live Chat</h3>
            <p className="text-gray-600 mb-4">Chat with us in real-time for instant support.</p>
            <a
              href="#"
              className="text-emerald-700 font-medium hover:underline"
            >
              Start Chat
            </a>
          </div>

          {/* Email */}
          <div className="bg-white border border-emerald-100 rounded-2xl shadow hover:shadow-lg transition p-6">
            <div className="text-emerald-600 text-4xl mb-4">
              <FaEnvelopeOpenText />
            </div>
            <h3 className="text-xl font-semibold mb-2">Email Support</h3>
            <p className="text-gray-600 mb-4">Send us your questions and we’ll get back within 24h.</p>
            <a
              href="mailto:support@ecovoice.org"
              className="text-emerald-700 font-medium hover:underline"
            >
              support@ecovoice.org
            </a>
          </div>

          {/* Messenger */}
          <div className="bg-white border border-emerald-100 rounded-2xl shadow hover:shadow-lg transition p-6">
            <div className="text-emerald-600 text-4xl mb-4">
              <FaFacebookMessenger />
            </div>
            <h3 className="text-xl font-semibold mb-2">Messenger</h3>
            <p className="text-gray-600 mb-4">Connect via Facebook Messenger anytime.</p>
            <a
              href="https://m.me/ecovoice"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-700 font-medium hover:underline"
            >
              Message Us
            </a>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Support;
