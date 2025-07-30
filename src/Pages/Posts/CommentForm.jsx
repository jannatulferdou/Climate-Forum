import { useState } from "react";
import axios from "axios";

const CommentForm = ({ postId }) => {
  const [commentText, setCommentText] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const commentData = {
      postId: postId, // ✅ make sure postId is passed as a prop
      commentText,
      commentedBy: {
        name: "Ayesha Siddiqua",
        email: "ayesha@example.com",
        avatar: "https://i.ibb.co/sample-avatar.jpg",
      },
    };

    try {
      await axios.post("https://climate-3swo.onrender.com/comments", commentData);
      alert("Comment submitted!");
      setCommentText("");
    } catch (error) {
      console.error("Error submitting comment:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <textarea
        value={commentText}
        onChange={(e) => setCommentText(e.target.value)}
        placeholder="Write a comment..."
        required
        className="w-full p-2 border rounded"
      />
      <button
        type="submit"
        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
      >
        Post Comment
      </button>
    </form>
  );
};

export default CommentForm;
