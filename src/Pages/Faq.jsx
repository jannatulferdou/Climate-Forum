import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';

const faqs = [
  {
    question: 'What is EcoVoice?',
    answer:
      'EcoVoice is a climate and sustainability forum for open discussion, collaboration, and advocacy focused on global and local environmental issues.',
  },
  {
    question: 'How do I become a member?',
    answer:
      'You can become a member by signing up and subscribing through our membership page. Members enjoy exclusive benefits, badges, and access to premium content.',
  },
  {
    question: 'Is EcoVoice free to use?',
    answer:
      'Yes, EcoVoice is free for everyone to read and participate. Optional memberships offer extra perks and help us keep the platform sustainable.',
  },
  {
    question: 'Can I contribute articles or ideas?',
    answer:
      'Absolutely! Users can submit posts, start discussions, and engage in community-led projects. High-quality contributions may be featured!',
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <motion.div
      className="max-w-4xl mx-auto px-6 py-20 pt-35"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="text-4xl font-bold text-center text-emerald-700 mb-12">
        Frequently Asked Questions
      </h2>
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-xl shadow-md p-5 bg-white transition duration-300"
          >
            <button
              onClick={() => toggle(index)}
              className="flex justify-between items-center w-full text-left text-lg font-semibold text-emerald-800"
            >
              <span>{faq.question}</span>
              <FaChevronDown
                className={`transform transition-transform duration-300 ${
                  openIndex === index ? 'rotate-180 text-emerald-600' : 'text-gray-500'
                }`}
              />
            </button>
            {openIndex === index && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="text-gray-700 mt-3 text-base"
              >
                {faq.answer}
              </motion.p>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default FAQ;
