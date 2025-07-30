import React, { useEffect, useState } from "react";
import axios from "axios";
import { MdCampaign } from "react-icons/md";

const Announcements = () => {
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    axios
      .get("https://climate-3swo.onrender.com/announcements")
      .then((res) => {
        setAnnouncements(res.data);
      });
  }, []);

  if (announcements.length === 0) return null;

  return (
    <section className="max-w-5xl mx-auto mt-12 px-6">
      <div className="bg-white p-8 rounded-2xl shadow-lg border border-green-100">
        <h2 className="text-3xl font-bold flex items-center gap-2 text-green-700 mb-6">
          <MdCampaign className="text-4xl text-green-600" />
          Announcements
        </h2>

        <div className="space-y-6">
          {announcements.map((a) => (
            <div
              key={a._id}
              className="bg-green-50 hover:bg-green-100 transition-all border border-green-200 rounded-xl p-5 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-3">
                <img
                  src={a.authorImage}
                  alt={a.authorName}
                  className="w-10 h-10 rounded-full border border-green-300"
                />
                <span className="font-semibold text-green-800">
                  {a.authorName}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-green-900 mb-1">
                {a.title}
              </h3>
              <p className="text-gray-700 leading-relaxed">{a.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Announcements;
