import { useState } from "react";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import {
  FaCommentDots,
  FaThumbsUp,
  FaThumbsDown,
  FaLeaf,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router";

const fetchPaginatedPosts = async (page) => {
  const res = await axios.get(`https://climate-3swo.onrender.com/posts?page=${page}`);
  return res.data;
};

const fetchPopularPosts = async (page) => {
  const res = await axios.get(`https://climate-3swo.onrender.com/popular-posts?page=${page}`);
  return res.data;
};

const fetchCommentCount = async (postId) => {
  const res = await axios.get(`https://climate-3swo.onrender.com/comment-count/${postId}`);
  return res.data.commentCount;
};

const Posts = () => {
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState("latest");

  const {
    data: paginatedData,
    isLoading: isPaginatedLoading,
  } = useQuery({
    queryKey: ["posts", page],
    queryFn: () => fetchPaginatedPosts(page),
    enabled: sortBy === "latest",
  });

  const {
    data: popularData,
    isLoading: isPopularLoading,
  } = useQuery({
    queryKey: ["popular-posts", page],
    queryFn: () => fetchPopularPosts(page),
    enabled: sortBy === "popular",
  });

  const handleSortChange = (type) => {
    setSortBy(type);
    setPage(1);
  };

  const posts = sortBy === "latest" ? paginatedData?.posts : popularData?.posts;
  const totalPages = sortBy === "latest"
    ? paginatedData?.totalPages
    : popularData?.totalPages;

  if (isPaginatedLoading || isPopularLoading) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex justify-center items-center min-h-[300px]"
      >
        <div className="animate-pulse flex flex-col items-center">
          <motion.div
            animate={{ 
              rotate: [0, 360],
              scale: [1, 1.2, 1]
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
              ease: "easeInOut"
            }}
          >
            <FaLeaf className="text-green-500 text-4xl mb-2" />
          </motion.div>
          <motion.p 
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-gray-600"
          >
            Loading climate discussions...
          </motion.p>
        </div>
      </motion.div>
    );
  }

  return (
    <section className="max-w-5xl mx-auto px-4 py-10">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4"
      >
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ rotate: 15 }}
            whileTap={{ scale: 0.9 }}
          >
            <FaLeaf className="text-green-700 text-4xl drop-shadow-sm" />
          </motion.div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-green-800 tracking-tight">
            Climate Forum
          </h1>
        </div>
        <motion.div 
          className="flex gap-2 bg-gray-100 p-1 rounded-full shadow-inner"
          whileHover={{ scale: 1.02 }}
        >
          {["latest", "popular"].map((type) => (
            <motion.button
              key={type}
              onClick={() => handleSortChange(type)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                sortBy === type
                  ? "bg-green-600 text-white shadow-md"
                  : "text-gray-700 hover:bg-gray-200"
              }`}
              whileHover={{ scale: sortBy === type ? 1 : 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {type === "latest" ? "Latest" : "Popular"}
            </motion.button>
          ))}
        </motion.div>
      </motion.div>

      {/* Posts */}
      <AnimatePresence mode="wait">
        <div className="grid grid-cols-1 gap-6">
          {posts?.map((post, index) => (
            <motion.article
              key={post._id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ 
                opacity: 1, 
                y: 0,
                transition: { 
                  delay: index * 0.05,
                  type: "spring",
                  stiffness: 100
                }
              }}
              whileHover={{ 
                y: -5,
                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
              }}
              className="bg-white/80 backdrop-blur-sm border border-green-100 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all"
            >
              <div className="flex items-start gap-4 mb-5">
                <motion.img
                  src={post.author?.authorImage || "/default-user.png"}
                  alt={post.author?.name}
                  className="w-11 h-11 rounded-full object-cover ring-2 ring-green-100"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                />
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h3 className="font-medium text-gray-800">
                      {post.author?.name || "Anonymous"}
                    </h3>
                    <motion.span 
                      className="text-xs text-gray-400"
                      whileHover={{ scale: 1.1 }}
                    >
                      {new Date(post.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </motion.span>
                  </div>
                  <p className="text-xs text-gray-500 italic">
                    Climate Enthusiast
                  </p>
                </div>
              </div>

              <motion.h2 
                className="text-xl font-semibold text-gray-900 mb-2 hover:text-green-600 cursor-pointer transition"
                whileHover={{ x: 5 }}
              >
                {post.title}
              </motion.h2>
          <p className="text-gray-700 mb-3">
  {post.description.length > 60 ? (
    <>
      {post.description.slice(0, 60)}...
      <Link 
        to={`/post/${post._id}`} 
        className="text-green-600 font-medium hover:underline ml-1"
      >
        Read More
      </Link>
    </>
  ) : (
    post.description
  )}
</p>


              

              <div className="flex flex-wrap gap-2 mb-3">
                {post.tags?.map((tag, idx) => (
                  <motion.span
                    key={idx}
                    className="bg-green-100 text-green-800 px-3 py-1 text-xs rounded-full font-medium shadow-sm"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    #{tag}
                  </motion.span>
                ))}
              </div>

              <div className="border-t pt-4 mt-4 flex justify-between items-center text-sm">
                <VoteCount upVote={post.upVote} downVote={post.downVote} />
                <CommentCount postId={post._id} />
              </div>
            </motion.article>
          ))}
        </div>
      </AnimatePresence>

      {/* Pagination */}
      {totalPages > 1 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex justify-center mt-10 gap-2"
        >
          <motion.button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-3 py-1 rounded-md disabled:opacity-50 text-gray-700 hover:bg-gray-200 transition"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            &larr;
          </motion.button>

          {Array.from({ length: Math.min(5, totalPages) }, (_, idx) => {
            let pageNum;
            if (totalPages <= 5) {
              pageNum = idx + 1;
            } else if (page <= 3) {
              pageNum = idx + 1;
            } else if (page >= totalPages - 2) {
              pageNum = totalPages - 4 + idx;
            } else {
              pageNum = page - 2 + idx;
            }

            return (
              <motion.button
                key={idx}
                onClick={() => setPage(pageNum)}
                className={`w-10 h-10 text-sm rounded-md ${
                  page === pageNum
                    ? "bg-green-600 text-white"
                    : "text-gray-700 hover:bg-gray-100"
                } transition`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                animate={{
                  scale: page === pageNum ? [1, 1.1, 1] : 1
                }}
                transition={{ 
                  duration: 0.3,
                  repeat: page === pageNum ? 1 : 0
                }}
              >
                {pageNum}
              </motion.button>
            );
          })}

          <motion.button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-3 py-1 rounded-md disabled:opacity-50 text-gray-700 hover:bg-gray-200 transition"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            &rarr;
          </motion.button>
        </motion.div>
      )}
    </section>
  );
};

const VoteCount = ({ upVote = 0, downVote = 0 }) => {
  const totalVotes = upVote - downVote;
  return (
    <div className="flex items-center gap-3">
      <motion.div 
        className="flex items-center gap-1 text-green-600"
        whileHover={{ scale: 1.05 }}
      >
        <motion.button 
          className="p-1 hover:bg-green-50 rounded-full transition"
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
        >
          <FaThumbsUp />
        </motion.button>
        <motion.span
          key={`up-${upVote}`}
          initial={{ scale: 0.5 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring" }}
        >
          {upVote}
        </motion.span>
      </motion.div>
      <motion.div 
        className="flex items-center gap-1 text-red-500"
        whileHover={{ scale: 1.05 }}
      >
        <motion.button 
          className="p-1 hover:bg-red-50 rounded-full transition"
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
        >
          <FaThumbsDown />
        </motion.button>
        <motion.span
          key={`down-${downVote}`}
          initial={{ scale: 0.5 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring" }}
        >
          {downVote}
        </motion.span>
      </motion.div>
      <motion.span 
        className="text-gray-600"
        key={`total-${totalVotes}`}
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring" }}
      >
        {totalVotes >= 0 ? (
          <span className="text-green-600">+{totalVotes}</span>
        ) : (
          <span className="text-red-600">{totalVotes}</span>
        )}
      </motion.span>
    </div>
  );
};

const CommentCount = ({ postId }) => {
  const { data, isLoading } = useQuery({
    queryKey: ["comment-count", postId],
    queryFn: () => fetchCommentCount(postId),
  });

  return (
    <motion.div 
      className="flex items-center gap-2 group"
      whileHover={{ scale: 1.05 }}
    >
      <motion.div 
        className="p-2 bg-gray-200 group-hover:bg-green-100 rounded-full transition"
        whileHover={{ rotate: 10 }}
        whileTap={{ scale: 0.9 }}
      >
        <FaCommentDots className="text-gray-600 group-hover:text-green-600" />
      </motion.div>
      <motion.span 
        className="text-gray-600"
        key={`comment-${data}`}
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring" }}
      >
        {isLoading ? "..." : data || 0}
      </motion.span>
    </motion.div>
  );
};

export default Posts;