import React from 'react';
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaYoutube } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import EcoVoiceLogo from '../EcoVoiceLogo/EcoVoiceLogo';

const Footer = () => {
  return (
    <motion.footer
      className="bg-emerald-950 text-white px-6 md:px-12 py-12 mt-16 rounded-t-3xl shadow-inner"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo & Description */}
        <div>
          <EcoVoiceLogo />
          <p className="text-sm text-gray-300 mt-4 leading-relaxed">
            Join the conversation for a sustainable future. Explore, share, and take action on climate and sustainability.
          </p>
        </div>

        {/* Explore */}
        <div>
          <h3 className="text-lg font-semibold text-emerald-300 mb-3">Explore</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="text-gray-300 hover:text-white transition duration-300">
                Home
              </Link>
            </li>
            <li>
              <Link to="/membership" className="text-gray-300 hover:text-white transition duration-300">
                Membership
              </Link>
            </li>
            <li>
              <Link to="/announcements" className="text-gray-300 hover:text-white transition duration-300">
                Announcements
              </Link>
            </li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-lg font-semibold text-emerald-300 mb-3">Resources</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/aboutUs" className="text-gray-300 hover:text-white transition duration-300">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/faq" className="text-gray-300 hover:text-white transition duration-300">
                FAQ
              </Link>
            </li>
            <li>
              <Link to="/support" className="text-gray-300 hover:text-white transition duration-300">
                Support
              </Link>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold text-emerald-300 mb-3">Follow Us</h3>
          <div className="flex gap-4 mt-2">
            <a href="#" className="w-9 h-9 bg-emerald-800 hover:bg-emerald-700 text-white flex items-center justify-center rounded-full transition duration-300 shadow-lg hover:scale-105">
              <FaFacebookF size={16} />
            </a>
            <a href="#" className="w-9 h-9 bg-emerald-800 hover:bg-emerald-700 text-white flex items-center justify-center rounded-full transition duration-300 shadow-lg hover:scale-105">
              <FaTwitter size={16} />
            </a>
            <a href="#" className="w-9 h-9 bg-emerald-800 hover:bg-emerald-700 text-white flex items-center justify-center rounded-full transition duration-300 shadow-lg hover:scale-105">
              <FaLinkedinIn size={16} />
            </a>
            <a href="#" className="w-9 h-9 bg-emerald-800 hover:bg-emerald-700 text-white flex items-center justify-center rounded-full transition duration-300 shadow-lg hover:scale-105">
              <FaYoutube size={16} />
            </a>
          </div>
        </div>
      </div>

      <hr className="border-emerald-800 my-8" />

      <p className="text-center text-xs text-gray-400 tracking-wide">
        © {new Date().getFullYear()} EcoVoice Climate Forum. All rights reserved.
      </p>
    </motion.footer>
  );
};

export default Footer;
