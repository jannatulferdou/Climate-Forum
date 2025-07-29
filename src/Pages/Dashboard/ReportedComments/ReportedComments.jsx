import React from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../Shared/Hooks/useAxiosSecure";
import Swal from "sweetalert2";
import { FaTrashAlt } from "react-icons/fa";

const ReportedComments = () => {
  const axiosSecure = useAxiosSecure();

  // Improved query with error handling
  const {
    data: reportedComments = [],
    refetch,
    isLoading,
    error, // Added error state
  } = useQuery({
    queryKey: ["reportedComments"],
    queryFn: async () => {
      try {
        const res = await axiosSecure.get("/admin/reported-comments");
        console.log("API Response:", res.data); // Debug log
        return res.data;
      } catch (err) {
        console.error("API Error:", err);
        throw new Error("Failed to fetch reported comments");
      }
    },
    retry: 1, // Reduce unnecessary retries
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
        await axiosSecure.delete(`/admin/reported-comments/${id}`);
        Swal.fire("Deleted!", "The comment has been deleted.", "success");
        refetch();
      } catch (err) {
        console.error("Delete Error:", err);
        Swal.fire("Error", "Failed to delete comment.", "error");
      }
    }
  };

  // Show loading/error states without breaking design
  if (isLoading) {
    return <div className="text-center py-10">Loading...</div>;
  }

  if (error) {
    return (
      <div className="p-4">
        <h2 className="text-2xl font-semibold mb-4">Reported Comments</h2>
        <p className="text-red-500">Error: {error.message}</p>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-4">
        Reported Comments ({reportedComments.length})
      </h2>
      {reportedComments.length === 0 ? (
        <p>No reported comments found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border">
            <thead>
              <tr className="bg-gray-100">
                <th className="py-2 px-4 border">User</th>
                <th className="py-2 px-4 border">Comment</th>
                <th className="py-2 px-4 border">Date</th>
                <th className="py-2 px-4 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {reportedComments.map((comment) => (
                <tr key={comment._id}>
                  <td className="py-2 px-4 border">{comment.userName}</td>
                  <td className="py-2 px-4 border">{comment.text}</td>
                  <td className="py-2 px-4 border">
                    {new Date(comment.createdAt).toLocaleString()}
                  </td>
                  <td className="py-2 px-4 border text-center">
                    <button
                      onClick={() => handleDelete(comment._id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <FaTrashAlt />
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