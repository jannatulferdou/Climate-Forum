import React, { useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import useAxiosSecure from "../../../Shared/Hooks/useAxiosSecure";
import { AuthContext } from "../../../Shared/JoinWebsite/Provider/AuthProvider";
import Loading from "../../../Shared/Loading/Loading";



const ReportedComments = () => {
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();
  const { user, loading } = useContext(AuthContext);

  // Fetch reported comments
  const {
    data: reportedComments = [],
    refetch,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["reportedComments"],
    queryFn: async () => {
      const res = await axiosSecure.get("/admin/reported-comments");
      return res.data;
    },
    enabled: !!user, // Only fetch if user is logged in
    retry: 1,
  });

  // Handle errors
  React.useEffect(() => {
    if (isError) {
      if (error.response?.status === 403) {
        toast.error("Access denied. Admin privileges required.");
        navigate("/unauthorized");
      } else {
        toast.error("Failed to load reported comments");
      }
    }
  }, [isError, error, navigate]);

  // Handle comment deletion
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to permanently delete this comment?")) return;
    
    try {
      await axiosSecure.delete(`/admin/comments/${id}`);
      toast.success("Comment deleted successfully");
      refetch();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete comment");
    }
  };

  // Handle report dismissal
  const handleDismiss = async (id) => {
    if (!window.confirm("Dismiss this report? The comment will remain visible.")) return;
    
    try {
      await axiosSecure.patch(`/admin/comments/dismiss/${id}`);
      toast.success("Report dismissed");
      refetch();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to dismiss report");
    }
  };

  // Loading states
  if (loading || isLoading) return <Loading />;
  
  if (!user) {
    navigate("/login", { state: { from: "/admin/reported-comments" } });
    return null;
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <span className="text-red-500">🚩</span> Reported Comments
        </h2>
        
        {reportedComments.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No reported comments found</p>
            <p className="text-sm text-gray-400 mt-2">
              When users report comments, they'll appear here for review
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {reportedComments.map((comment) => (
              <div
                key={comment._id}
                className="border border-red-100 bg-red-50 rounded-lg p-4"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-medium text-gray-800">{comment.commentText}</p>
                    {comment.feedback && (
                      <p className="text-sm text-red-600 mt-1">
                        <span className="font-semibold">Report Reason:</span> {comment.feedback}
                      </p>
                    )}
                    <div className="mt-2 text-xs text-gray-500">
                      <span>Posted in: {comment.postTitle}</span>
                      <span className="mx-2">•</span>
                      <span>
                        By: {comment.commentedBy?.name || "Unknown"} ({comment.commentedBy?.email})
                      </span>
                      <span className="mx-2">•</span>
                      <span>
                        {new Date(comment.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() => handleDelete(comment._id)}
                    className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded text-sm transition"
                  >
                    Delete Comment
                  </button>
                  <button
                    onClick={() => handleDismiss(comment._id)}
                    className="px-3 py-1 bg-gray-500 hover:bg-gray-600 text-white rounded text-sm transition"
                  >
                    Dismiss Report
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ReportedComments;