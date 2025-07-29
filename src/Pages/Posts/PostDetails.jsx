import React, { useContext, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "../../Shared/Hooks/axios";
import { AuthContext } from "../../Shared/JoinWebsite/Provider/AuthProvider";
import { FacebookShareButton, FacebookIcon } from "react-share";
import { FaRegComment, FaThumbsUp, FaThumbsDown } from "react-icons/fa";
import dayjs from "dayjs";
import { motion } from "framer-motion";
import { Dialog } from "@headlessui/react";
import { toast } from "react-toastify";


const PostDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [voteStatus, setVoteStatus] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newComment, setNewComment] = useState("");
  const queryClient = useQueryClient();

  const { data: post, isLoading, error } = useQuery({
    queryKey: ["post", id],
    queryFn: async () => {
      const res = await axiosInstance.get(`/posts/${id}`);
      return res.data;
    },
    enabled: !!id,
  });

  const { data: commentCountData } = useQuery({
    queryKey: ["commentCount", id],
    queryFn: async () => {
      const res = await axiosInstance.get(`/comment-count/${id}`);
      return res.data;
    },
    enabled: !!id,
  });

  const voteMutation = useMutation({
    mutationFn: async (type) => {
      await axiosInstance.patch(`/posts/${id}/${type}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["post", id]);
    },
  });

  const handleUpvote = () => {
    if (!user) return toast.error("Please log in to vote.");
    setVoteStatus(voteStatus === "upvote" ? null : "upvote");
    voteMutation.mutate("upvote");
  };

  const handleDownvote = () => {
    if (!user) return toast.error("Please log in to vote.");
    setVoteStatus(voteStatus === "downvote" ? null : "downvote");
    voteMutation.mutate("downvote");
  };

  const handleCommentClick = () => {
    if (!user) return toast.error("Please log in to comment.");
    setIsModalOpen(true);
  };

  const handleCommentSubmit = async () => {
    if (!newComment.trim()) {
      toast.error("Please write something.");
      return;
    }

    try {
      await axiosInstance.post(`/posts/${post._id}/comments`, {
        commentText: newComment,
        userName: user.displayName,
        userEmail: user.email,
        userPhoto: user.photoURL,
      });
      setNewComment("");
      setIsModalOpen(false);
      queryClient.invalidateQueries(["post", id]);
      toast.success("Comment posted!");
    } catch (err) {
      toast.error("Failed to post comment.");
    }
  };

  if (isLoading)
    return <p className="text-center mt-10 text-lg font-semibold">Loading...</p>;

  if (error)
    return (
      <p className="text-center mt-10 text-red-500 font-semibold">
        Something went wrong while fetching the post.
      </p>
    );

  if (!post)
    return (
      <p className="text-center mt-10 text-yellow-600 font-semibold">
        Post not found or data is unavailable.
      </p>
    );

  const formattedDate = dayjs(post.createdAt).format("MMMM D, YYYY h:mm A");

  return (
    <motion.div
      className="max-w-4xl mx-auto p-6 py-20 pt-40"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      

      {/* Post Image */}
      {post.postImage && (
        <img
          src={post.postImage}
          alt="Post"
          className="w-full max-h-[500px] object-cover rounded-xl mb-6 shadow-md"
        />
      )}

      {/* Author Info */}
      <div className="flex items-center gap-4 mb-6">
        <img
          src={post.author?.authorImage || "/default-avatar.png"}
          alt={post.author?.name}
          className="w-14 h-14 rounded-full object-cover border"
        />
        <div>
          <h2 className="font-semibold text-lg">{post.author?.name || "Unknown Author"}</h2>
          <p className="text-sm text-gray-500">{formattedDate}</p>
        </div>
      </div>

      {/* Post Content */}
      <h1 className="text-4xl font-bold text-gray-900 mb-4">{post.title}</h1>
      <p className="text-gray-800 leading-relaxed text-lg whitespace-pre-line">{post.description}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mt-6">
        {post.tags?.map((tag) => (
          <span
            key={tag}
            className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium"
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-5 mt-8 border-t pt-6 text-gray-700">
        {/* Comments */}
       <Link to={`/comments/${post._id}`}>
          <button
            
            className="flex items-center gap-1 text-gray-600 hover:text-green-600 transition"
            aria-label="Comment"
          >
            <FaRegComment size={20} />
            <span>{commentCountData?.commentCount || 0}</span>
          </button>
        </Link>

        <span
          onClick={handleCommentClick}
          className="text-sm text-green-500 underline cursor-pointer hover:text-green-600"
        >
          Write a comment
        </span>

        {/* Upvote */}
        <button
          onClick={handleUpvote}
          className={`flex items-center gap-2 ${
            voteStatus === "upvote" ? "text-green-600" : "hover:text-green-600"
          } transition`}
        >
          <FaThumbsUp />
          <span>{post.upVote || 0}</span>
        </button>

        {/* Downvote */}
        <button
          onClick={handleDownvote}
          className={`flex items-center gap-2 ${
            voteStatus === "downvote" ? "text-red-600" : "hover:text-red-600"
          } transition`}
        >
          <FaThumbsDown />
          <span>{post.downVote || 0}</span>
        </button>

        {/* Share */}
        <FacebookShareButton
          url={window.location.href}
          quote={post.title}
          hashtag={post.tags?.[0] ? `#${post.tags[0]}` : undefined}
          disabled={!user}
        >
          <div
            className={`flex items-center gap-2 ${
              user ? "text-blue-600 hover:text-blue-800" : "text-gray-400 cursor-not-allowed"
            }`}
            title={user ? "Share on Facebook" : "Log in to share"}
          >
            <FacebookIcon size={32} round />
            <span>Share</span>
          </div>
        </FacebookShareButton>
      </div>

      {/* Comment Modal */}
      <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="bg-white p-6 rounded-xl max-w-md w-full shadow-xl">
            <Dialog.Title className="text-xl font-semibold mb-4">Add a Comment</Dialog.Title>
            <textarea
              className="w-full border rounded-lg p-3 h-28 resize-none focus:outline-green-500"
              placeholder="Write your comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
            />
            <div className="mt-4 flex justify-end gap-3">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleCommentSubmit}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Submit
              </button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </motion.div>
  );
};

export default PostDetails;
