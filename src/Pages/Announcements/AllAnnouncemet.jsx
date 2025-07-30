import React, { useEffect, useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import Swal from "sweetalert2";
import { Dialog } from "@headlessui/react";
import useAxiosSecure from "../../Shared/Hooks/useAxiosSecure";

const AllAnnouncement = () => {
  const axiosSecure = useAxiosSecure();
  const [announcements, setAnnouncements] = useState([]);
  const [selectedAnnouncement, setSelectedAnnouncement] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  const fetchAnnouncements = async () => {
    const res = await axiosSecure.get("/announcements");
    setAnnouncements(res.data);
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (confirm.isConfirmed) {
      const res = await axiosSecure.delete(`/admin/announcements/${id}`);
      if (res.data.deletedCount) {
        Swal.fire("Deleted!", "Announcement has been removed.", "success");
        fetchAnnouncements();
      }
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const updated = {
      title: form.title.value,
      description: form.description.value,
    };

    const res = await axiosSecure.patch(`/admin/announcements/${selectedAnnouncement._id}`, updated);
    if (res.data.modifiedCount) {
      Swal.fire("Updated!", "Announcement has been updated.", "success");
      setIsOpen(false);
      fetchAnnouncements();
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold text-green-700 mb-6 flex items-center gap-2">
        📢 All Announcements
      </h2>
      <div className="overflow-x-auto rounded-lg shadow-md bg-white">
        <table className="min-w-full table-auto text-sm text-gray-700">
          <thead className="bg-green-100 text-gray-800">
            <tr>
              <th className="px-4 py-3 text-left">#</th>
              <th className="px-4 py-3 text-left">Title</th>
              <th className="px-4 py-3 text-left">Description</th>
              <th className="px-4 py-3 text-left">Author</th>
              <th className="px-4 py-3 text-left">Date</th>
              <th className="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {announcements.map((announcement, index) => (
              <tr key={announcement._id} className="hover:bg-gray-100 transition">
                <td className="px-4 py-2">{index + 1}</td>
                <td className="px-4 py-2 font-medium">{announcement.title}</td>
                <td className="px-4 py-2">{announcement.description}</td>
                <td className="px-4 py-2">{announcement.authorName}</td>
                <td className="px-4 py-2">{new Date(announcement.createdAt).toLocaleString()}</td>
                <td className="px-4 py-2 text-center space-x-2">
                  <button
                    onClick={() => {
                      setSelectedAnnouncement(announcement);
                      setIsOpen(true);
                    }}
                    className="p-2 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition"
                    title="Edit"
                  >
                    <FaEdit />
                  </button>
                  <button
                    onClick={() => handleDelete(announcement._id)}
                    className="p-2 rounded-full bg-red-500 text-white hover:bg-red-600 transition"
                    title="Delete"
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      <Dialog open={isOpen} onClose={() => setIsOpen(false)} className="fixed z-50 inset-0">
        <div className="flex items-center justify-center min-h-screen p-4 bg-black bg-opacity-50 backdrop-blur-sm">
          <Dialog.Panel className="bg-white w-full max-w-md p-6 rounded-lg shadow-xl">
            <Dialog.Title className="text-lg font-semibold mb-4 text-center">
              ✏️ Edit Announcement
            </Dialog.Title>
            <form onSubmit={handleEditSubmit} className="space-y-4">
              <input
                type="text"
                name="title"
                defaultValue={selectedAnnouncement?.title}
                className="input input-bordered w-full"
                placeholder="Title"
                required
              />
              <textarea
                name="description"
                defaultValue={selectedAnnouncement?.description}
                className="textarea textarea-bordered w-full"
                rows="4"
                placeholder="Description"
                required
              ></textarea>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="btn btn-sm bg-gray-300 hover:bg-gray-400 text-gray-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-sm bg-green-600 hover:bg-green-700 text-white"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </Dialog.Panel>
        </div>
      </Dialog>
    </div>
  );
};

export default AllAnnouncement;
