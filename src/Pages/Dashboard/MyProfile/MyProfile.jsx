import React, { useEffect, useState, useContext } from "react";
import { AuthContext } from "../../../Shared/JoinWebsite/Provider/AuthProvider";
import axiosInstance from "../../../Shared/Hooks/axios";
import { motion } from "framer-motion";
import { FaCrown, FaStar, FaPen, FaUserEdit } from "react-icons/fa";
import { Link } from "react-router";

const NoPostsSVG = () => (
  <svg
    className="mx-auto mb-6"
    width="160"
    height="160"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#9CA3AF"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M4 4h16v16H4z" />
    <path d="M9 9h6v6H9z" />
  </svg>
);

const MyProfile = () => {
  const { user } = useContext(AuthContext);
  const [dbUser, setDbUser] = useState(null);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      if (!user?.uid) return;
      try {
        const token = await user.getIdToken();
        const userRes = await axiosInstance.get(
          `https://climate-3swo.onrender.com/users/${user.uid}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setDbUser(userRes.data);

        const postsRes = await axiosInstance.get(
          `https://climate-3swo.onrender.com/posts/user/${user.uid}?limit=3`
        );
        setPosts(postsRes.data);
      } catch (err) {
        console.error("Fetch error:", err);
      }
    };

    fetchData();
  }, [user]);

  if (!dbUser) {
    return (
      <div className="text-center mt-28 text-lg font-medium text-gray-400 animate-pulse">
        Loading your profile...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-14">
      {/* Profile Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative bg-gradient-to-r from-emerald-100 to-emerald-50 rounded-3xl p-12 flex flex-col md:flex-row items-center gap-10 shadow-lg border border-emerald-200"
      >
        <div className="relative flex-shrink-0">
          <img
            src={dbUser.photoURL || user.photoURL}
            alt={`${dbUser.name} avatar`}
            className="w-36 h-36 rounded-full object-cover border-4 border-white shadow-lg"
          />
          <button
            aria-label="Edit profile"
            title="Edit profile"
            className="absolute -bottom-2 -right-2 bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-full shadow-xl transition focus:outline-none focus:ring-4 focus:ring-emerald-400"
          >
            <FaUserEdit className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 text-center md:text-left">
          <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 leading-tight">
            {dbUser.name}
          </h1>
          <p className="mt-2 text-lg text-gray-600 tracking-wide select-text">{dbUser.email}</p>

          <div className="mt-8 flex flex-wrap gap-4 justify-center md:justify-start">
            <span className="inline-flex items-center gap-3 bg-gray-100 text-gray-700 px-5 py-2 rounded-full font-semibold text-base shadow-sm tracking-wide">
              <FaStar className="text-yellow-400 text-xl" />
              Bronze Member
            </span>

            {dbUser.isMember && (
              <span className="inline-flex items-center gap-3 bg-yellow-400 text-black px-5 py-2 rounded-full font-semibold text-base shadow-sm tracking-wide">
                <FaCrown className="text-white drop-shadow-lg text-xl" />
                Gold Premium
              </span>
            )}
          </div>

          <hr className="mt-10 border-gray-300" />
        </div>
      </motion.div>

      {/* Recent Posts */}
      <section className="mt-16">
        <h2 className="text-4xl font-bold text-gray-900 mb-10 flex items-center gap-4">
          📝 My Recent Posts
        </h2>

        {posts.length === 0 ? (
          <div className="text-center text-gray-500">
            <NoPostsSVG />
            <p className="text-xl font-medium">You haven't written any posts yet.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-10">
            {posts.map((post, i) => (
              <motion.div
                key={post._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 * i, duration: 0.4, ease: "easeOut" }}
                whileHover={{
                  scale: 1.04,
                  boxShadow: "0 16px 32px rgba(16, 185, 129, 0.25)",
                }}
                className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm cursor-pointer transition-transform duration-300"
              >
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-2xl font-semibold text-gray-900 max-w-[80%]">{post.title}</h3>
                  <Link to={`/dashboard/editPost/${post._id}`}>
                  <FaPen className="text-gray-400 text-xl hover:text-emerald-600 transition-colors" />
                  </Link>
                  
                </div>

                <div className="flex flex-wrap gap-3 mb-6">
                  {post.tags?.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-xs bg-emerald-100 text-emerald-900 px-4 py-1 rounded-full font-semibold tracking-wide select-text"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <p className="text-gray-700 text-base leading-relaxed line-clamp-6">
                  {post.description?.slice(0, 100)}...<Link to={`/post/${post._id}`} className="text-xs text-green-600 underline">Read More</Link>
                </p>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default MyProfile;
