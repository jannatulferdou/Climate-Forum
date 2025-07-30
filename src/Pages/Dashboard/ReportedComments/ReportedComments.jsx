import React from "react";
import { useQuery } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { FaTrashAlt } from "react-icons/fa";
import { MdOutlineCancel } from "react-icons/md";
import useAxiosSecure from "../../../Shared/Hooks/useAxiosSecure";

const ReportedComments = () => {
  const axiosSecure = useAxiosSecure();

  const {
    data: reportedComments = [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["reportedComments"],
    queryFn: async () => {
      try {
        const res = await axiosSecure.get("/admin/reported-comments");
        return res.data;
      } catch (error) {
        Swal.fire({
          title: "Error!",
          text: error.response?.data?.message || "Failed to fetch reported comments",
          icon: "error",
          confirmButtonText: "OK",
        });
        throw error;
      }
    },
    retry: 1,
  });

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "This comment will be permanently deleted.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (confirm.isConfirmed) {
      try {
        await axiosSecure.delete(`/admin/comments/${id}`);
        Swal.fire("Deleted!", "The comment has been deleted.", "success");
        refetch();
      } catch (err) {
        Swal.fire("Error", err.response?.data?.message || "Failed to delete comment.", "error");
      }
    }
  };

  const handleDismiss = async (id) => {
    try {
      await axiosSecure.patch(`/admin/comments/dismiss/${id}`);
      Swal.fire("Dismissed", "The report has been dismissed.", "success");
      refetch();
    } catch (err) {
      Swal.fire("Error", err.response?.data?.message || "Failed to dismiss report.", "error");
    }
  };

  if (isLoading) {
    return (
      <div className="p-6 bg-white dark:bg-gray-900 shadow rounded-lg">
        <h2 className="text-2xl font-semibold text-green-600 mb-2">Reported Comments</h2>
        <p className="text-gray-600 dark:text-gray-300">Loading reported comments...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 bg-white dark:bg-gray-900 shadow rounded-lg">
        <h2 className="text-2xl font-semibold text-green-600 mb-2">Reported Comments</h2>
        <p className="text-red-500 dark:text-red-400">
          Error: {error.response?.data?.message || "Failed to load reported comments"}
        </p>
      </div>
    );
  }

  return (
    <div className="p-6 bg-white dark:bg-gray-900 shadow rounded-lg">
      <h2 className="text-2xl font-semibold text-green-600 mb-4">Reported Comments</h2>
      {reportedComments.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-300">No reported comments found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-left border rounded-lg overflow-hidden">
            <thead className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100">
              <tr>
                <th className="px-4 py-3 border">#</th>
                <th className="px-4 py-3 border">Comment</th>
                <th className="px-4 py-3 border">User</th>
                <th className="px-4 py-3 border">Email</th>
                <th className="px-4 py-3 border">Feedback</th>
                <th className="px-4 py-3 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {reportedComments.map((comment, index) => (
                <tr
                  key={comment._id}
                  className="border-t dark:border-gray-700 even:bg-gray-50 dark:even:bg-gray-800 hover:bg-green-50 dark:hover:bg-green-800 transition-colors"
                >
                  <td className="px-4 py-3">{index + 1}</td>
                  <td className="px-4 py-3 max-w-xs truncate">{comment.commentText}</td>
                  <td className="px-4 py-3">{comment.reportedBy.name}</td>
                  <td className="px-4 py-3">{comment.reportedBy.email}</td>
                  <td className="px-4 py-3">{comment.feedback || "N/A"}</td>
                  <td className="px-4 py-3 flex items-center gap-3">
                    <button
                      onClick={() => handleDelete(comment._id)}
                      className="text-red-600 hover:text-red-800 transition"
                      title="Delete Comment"
                    >
                      <FaTrashAlt size={18} />
                    </button>
                    <button
                      onClick={() => handleDismiss(comment._id)}
                      className="text-blue-600 hover:text-blue-800 font-semibold text-sm transition"
                      title="Dismiss Report"
                    >
                      <MdOutlineCancel size={20} className="inline-block mr-1" />
                      Dismiss
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ReportedComments;
