import React, { useState, useContext } from "react";

import useAxiosSecure from "../../Shared/Hooks/useAxiosSecure";
import { AuthContext } from "../../Shared/JoinWebsite/Provider/AuthProvider";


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

      alert("Announcement created!");
      setForm({ title: "", description: "" });
    } catch (error) {
      console.error("Error creating announcement:", error);
      alert("Failed to create announcement.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Announcement Title"
        className="w-full p-2 border rounded"
        required
      />
      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Announcement Description"
        className="w-full p-2 border rounded"
        rows={4}
        required
      />
      <button
        type="submit"
        className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
      >
        Submit Announcement
      </button>
    </form>
  );
};

export default AddAnnouncement;
