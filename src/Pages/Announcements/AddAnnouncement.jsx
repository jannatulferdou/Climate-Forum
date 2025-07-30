import React, { useState, useContext } from "react";
import useAxiosSecure from "../../Shared/Hooks/useAxiosSecure";
import { AuthContext } from "../../Shared/JoinWebsite/Provider/AuthProvider";
import { MdCampaign } from "react-icons/md";
import { toast } from "react-toastify";

const AddAnnouncement = () => {
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();
  const [form, setForm] = useState({
    title: "",
    description: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axiosSecure.post("/announcements", {
        authorImage: user.photoURL,
        authorName: user.displayName,
        title: form.title,
        description: form.description,
      });

      toast.success("✅ Announcement created successfully!");
      setForm({ title: "", description: "" });
    } catch (error) {
      console.error("Error creating announcement:", error);
      toast.error("❌ Failed to create announcement.");
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <div className="bg-white shadow-xl rounded-2xl p-8 border border-gray-200">
        <h2 className="text-2xl font-semibold flex items-center gap-2 mb-6 text-green-700">
          <MdCampaign className="text-3xl text-green-600" />
          Create Announcement
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="title" className="block mb-1 font-medium text-gray-700">
              Title
            </label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter announcement title"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 transition"
              required
            />
          </div>

          <div>
            <label htmlFor="description" className="block mb-1 font-medium text-gray-700">
              Description
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Write your announcement here..."
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 transition"
              rows={5}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition duration-200"
          >
            Submit Announcement
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddAnnouncement;
