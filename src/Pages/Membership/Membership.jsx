import React, { useContext, useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { AuthContext } from '../../Shared/JoinWebsite/Provider/AuthProvider';
import { useMutation, useQuery } from '@tanstack/react-query';
import { FaCrown, FaCheckCircle, FaLeaf } from 'react-icons/fa';
import { motion } from 'framer-motion';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

const Membership = () => {
  const { user, loading } = useContext(AuthContext);
  const [isMember, setIsMember] = useState(false);

  // Check user membership status
  const { isLoading: isCheckingMembership } = useQuery({
    queryKey: ['checkMembership', user?.uid],
    queryFn: async () => {
      if (!user) return false;
      const idToken = await user.getIdToken();
      const response = await fetch(`https://climate-3swo.onrender.com/users/${user.uid}`, {
        headers: {
          'Authorization': `Bearer ${idToken}`
        }
      });
      if (!response.ok) throw new Error('Failed to check membership');
      const userData = await response.json();
      setIsMember(userData.isMember || false);
      return userData.isMember;
    },
    enabled: !!user,
    refetchOnWindowFocus: false
  });

  // Handle payment
  const { mutate: handlePayment, isLoading: isProcessingPayment } = useMutation({
    mutationFn: async () => {
      const idToken = await user.getIdToken();
      const response = await fetch('https://climate-3swo.onrender.com/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${idToken}`
        },
        body: JSON.stringify({
          email: user.email,
          userId: user.uid
        })
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Payment failed');
      }

      const session = await response.json();
      const stripe = await stripePromise;
      const result = await stripe.redirectToCheckout({
        sessionId: session.id
      });

      if (result.error) {
        throw new Error(result.error.message);
      }
    },
    onSuccess: () => {
      // This will be handled by the verify-session endpoint after redirect
    },
    onError: (error) => {
      alert(error.message);
    }
  });

  if (loading || isCheckingMembership) {
    return (
      <div className="text-center mt-20 text-green-600 text-lg font-medium animate-pulse">
        Loading membership info...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="text-center mt-20 pt-20 text-yellow-700 text-lg font-semibold">
        Please log in to become a member.
      </div>
    );
  }

  if (isMember) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="max-w-xl mx-auto mt-40 p-10 text-center bg-yellow-50 border border-yellow-300 rounded-3xl shadow-xl"
      >
        <FaCrown className="text-yellow-500 text-5xl mx-auto mb-4 animate-bounce drop-shadow-lg" />
        <h2 className="text-3xl font-extrabold text-yellow-700">You're a Gold Member 🏅</h2>
        <p className="text-gray-700 mt-2">Thanks for supporting a cleaner, greener planet.</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative max-w-2xl mt-36 mx-auto px-8 py-12 text-center bg-white/30 backdrop-blur-md border border-yellow-300 rounded-3xl shadow-2xl overflow-hidden"
    >
      <div className="absolute -top-8 -left-8 text-green-100 opacity-30 text-[200px] rotate-12 pointer-events-none select-none">
        <FaLeaf />
      </div>
      <div className="absolute bottom-0 right-0 text-green-100 opacity-30 text-[160px] -rotate-12 pointer-events-none select-none">
        <FaLeaf />
      </div>

      <div className="relative z-10">
        <div className="inline-block p-4 bg-yellow-100/60 rounded-full shadow-lg mb-6 animate-pulse">
          <FaCrown className="text-yellow-500 text-5xl drop-shadow-lg" />
        </div>

        <h2 className="text-4xl font-bold text-yellow-700 mb-2">Upgrade to Gold Membership</h2>
        <p className="text-lg text-gray-700 mb-6">
          Contribute to environmental causes and unlock premium features.
        </p>

        <ul className="text-left max-w-md mx-auto space-y-4 mb-8">
          {[
            "Unlimited Post Submissions",
            "Gold Eco-Badge on Your Profile",
            "Priority Support from Green Team",
            "Early Access to New Features",
            "Highlighted Eco-Friendly Posts",
          ].map((feature, index) => (
            <motion.li
              key={index}
              whileHover={{ scale: 1.03 }}
              className="flex items-center gap-3 text-gray-800 bg-yellow-100/50 p-3 rounded-xl shadow-sm hover:shadow-md transition"
            >
              <FaCheckCircle className="text-green-600" />
              {feature}
            </motion.li>
          ))}
        </ul>

        <button
          onClick={() => handlePayment()}
          disabled={isProcessingPayment}
          className={`relative inline-block px-10 py-3 text-lg font-semibold text-white rounded-full transition-all duration-300 ease-in-out shadow-lg bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 ${
            isProcessingPayment ? "opacity-60 cursor-not-allowed animate-pulse" : "hover:scale-105"
          }`}
        >
          {isProcessingPayment ? "Processing..." : "Pay ৳100 / $1 to Upgrade"}
          <span className="absolute top-0 left-0 w-full h-full bg-white/10 rounded-full blur-sm opacity-0 hover:opacity-100 transition" />
        </button>
      </div>
    </motion.div>
  );
};

export default Membership;