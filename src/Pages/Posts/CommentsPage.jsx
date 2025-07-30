import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { Dialog } from "@headlessui/react";
import { motion } from "framer-motion";
import useAxiosSecure from "../../Shared/Hooks/useAxiosSecure";

const feedbackOptions = ["Spam or irrelevant", "Harassment or hate", "Misinformation"];

const CommentsPage = () => {
  const { id: postId } = useParams();
  const [comments, setComments] = useState([]);
  const [postTitle, setPostTitle] = useState("");
  const [selectedFeedback, setSelectedFeedback] = useState({});
  const [reported, setReported] = useState({});
  const [modal, setModal] = useState({ isOpen: false, text: "" });
  const axiosSecure = useAxiosSecure();

  useEffect(() => {
    if (postId) {
      axiosSecure
        .get(`/comments/${postId}`)
        .then((res) => {
          setComments(res.data.comments || []);
          if (res.data.comments?.[0]?.postTitle) {
            setPostTitle(res.data.comments[0].postTitle);
          }
        })
        .catch((err) => console.error("Failed to fetch comments:", err));
    }
  }, [postId, axiosSecure]);

  const handleFeedbackChange = (commentId, feedback) => {
    setSelectedFeedback((prev) => ({ ...prev, [commentId]: feedback }));
  };

  const handleReport = (commentId) => {
    axiosSecure
      .patch(`/comments/report/${commentId}`, {
        feedback: selectedFeedback[commentId],
      })
      .then(() => {
        setReported((prev) => ({ ...prev, [commentId]: true }));
      })
      .catch((err) => console.error("Failed to report comment:", err));
  };

  const truncateText = (text, length = 40) => {
    if (!text) return "";
    return text.length > length ? (
      <>
        {text.slice(0, length)}...
        <button
          onClick={() => setModal({ isOpen: true, text })}
          className="text-green-600 hover:underline ml-1 text-sm font-medium"
        >
          Read More
        </button>
      </>
    ) : (
      text
    );
  };

  return (
    <div className="min-h-screen p-6 py-24 bg-gradient-to-b from-green-50 to-white dark:from-gray-900 dark:to-gray-800">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-extrabold text-center text-gray-800 dark:text-white mb-2"
      >
        Comments for:
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-xl text-center font-medium text-green-600 dark:text-green-400 mb-10"
      >
        {postTitle || "Post Title Not Found"}
      </motion.p>

      <div className="overflow-x-auto rounded-xl bg-white/80 dark:bg-white/10 shadow-xl backdrop-blur-md border border-gray-200 dark:border-white/20">
        <table className="min-w-full table-auto text-sm">
          <thead>
            <tr className="text-left bg-green-100 dark:bg-green-900/40 text-gray-800 dark:text-gray-100 uppercase tracking-wide">
              <th className="px-6 py-4">Commenter</th>
              <th className="px-6 py-4">Comment</th>
              <th className="px-6 py-4">Feedback</th>
              <th className="px-6 py-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-white/10">
            {comments.map((c) => (
              <motion.tr
                key={c._id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="hover:bg-gray-100/60 dark:hover:bg-white/5"
              >
                <td className="px-6 py-4">
                  <div className="font-semibold text-gray-800 dark:text-white">
                    {c.commentedBy?.name || "Unknown"}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {c.commentedBy?.email || "No email"}
                  </div>
                  <div className="text-xs text-gray-400 dark:text-gray-500">
                    {new Date(c.createdAt).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-700 dark:text-gray-200">
                  {truncateText(c.commentText)}
                </td>
                <td className="px-6 py-4">
                  <select
                    className="w-full bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 focus:ring-2 focus:ring-green-500"
                    value={selectedFeedback[c._id] || ""}
                    onChange={(e) => handleFeedbackChange(c._id, e.target.value)}
                  >
                    <option value="">Select...</option>
                    {feedbackOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => handleReport(c._id)}
                    disabled={!selectedFeedback[c._id] || reported[c._id]}
                    className={`w-full px-4 py-2 rounded-md text-sm font-semibold transition ${
                      !selectedFeedback[c._id] || reported[c._id]
                        ? "bg-gray-300 dark:bg-gray-700 text-gray-600 dark:text-gray-400 cursor-not-allowed"
                        : "bg-green-600 text-white hover:bg-green-700"
                    }`}
                  >
                    {reported[c._id] ? "Reported" : "Report"}
                  </button>
                </td>
              </motion.tr>
            ))}
            {comments.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center py-8 text-gray-500 dark:text-gray-400">
                  No comments found for this post.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal for full comment */}
      <Dialog
        open={modal.isOpen}
        onClose={() => setModal({ isOpen: false, text: "" })}
        className="fixed inset-0 z-50 flex items-center justify-center"
      >
        <div className="fixed inset-0 bg-black/40" aria-hidden="true" />
        <Dialog.Panel className="bg-white dark:bg-gray-900 p-6 rounded-xl max-w-md w-full mx-auto shadow-2xl z-50 border border-gray-300 dark:border-white/20">
          <Dialog.Title className="text-lg font-bold text-gray-800 dark:text-white mb-2">
            Full Comment
          </Dialog.Title>
          <Dialog.Description className="text-gray-700 dark:text-gray-300 mb-4 whitespace-pre-wrap">
            {modal.text}
          </Dialog.Description>
          <div className="text-right">
            <button
              onClick={() => setModal({ isOpen: false, text: "" })}
              className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition"
            >
              Close
            </button>
          </div>
        </Dialog.Panel>
      </Dialog>
    </div>
  );
};

export default CommentsPage;