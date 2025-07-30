import React, { useEffect, useState } from "react";
import axios from "axios";

const Announcements = () => {
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    axios.get("https://climate-3swo.onrender.com/announcements").then((res) => {
      setAnnouncements(res.data);
    });
  }, []);

  if (announcements.length === 0) return null; // Hide section if none

  return (
    <section className="max-w-4xl mx-auto my-8 p-4 bg-white rounded shadow">
      <h2 className="text-2xl font-semibold mb-4">📢 Announcements</h2>
      <div className="space-y-4">
        {announcements.map((a) => (
          <div key={a._id} className="p-4 border rounded bg-gray-50">
            <div className="flex items-center gap-2 mb-2">
              <img
                src={a.authorImage}
                alt={a.authorName}
                className="w-8 h-8 rounded-full"
              />
              <span className="font-medium">{a.authorName}</span>
            </div>
            <h3 className="text-lg font-bold">{a.title}</h3>
            <p>{a.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Announcements;
