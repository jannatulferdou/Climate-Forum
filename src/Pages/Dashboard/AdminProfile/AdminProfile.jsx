import { useContext, useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import { UserCog } from "lucide-react";
import { AuthContext } from "../../../Shared/JoinWebsite/Provider/AuthProvider";
import useAxiosSecure from "../../../Shared/Hooks/useAxiosSecure";

const COLORS = ["#00C49F", "#FFBB28", "#FF8042"];

const AdminProfile = () => {
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();

  const [adminData, setAdminData] = useState({});
  const [stats, setStats] = useState({ posts: 0, comments: 0, users: 0 });
  const [tags, setTags] = useState([]);
  const [newTag, setNewTag] = useState("");

  // Fetch admin details
  useEffect(() => {
    if (user?.email) {
      axiosSecure
        .get(`/admin/profile/${user.email}`)
        .then((res) => setAdminData(res.data))
        .catch((err) => console.error(err));
    }
  }, [user?.email, axiosSecure]);

  // Fetch stats
  useEffect(() => {
    axiosSecure
      .get("/admin/stats")
      .then((res) => setStats(res.data))
      .catch((err) => console.error(err));
  }, [axiosSecure]);

  // Fetch existing tags
  useEffect(() => {
    axiosSecure
      .get("/admin/tags")
      .then((res) => setTags(res.data))
      .catch((err) => console.error(err));
  }, [axiosSecure]);

  // Submit new tag
  const handleAddTag = (e) => {
    e.preventDefault();
    if (!newTag.trim()) return;

    const tagData = { name: newTag.trim() };

    axiosSecure
      .post("/admin/tags", tagData)
      .then((res) => {
        if (res.data.insertedId || res.data.acknowledged) {
          setTags((prev) => [...prev, tagData]);
          setNewTag("");
        }
      })
      .catch((err) => console.error(err));
  };

  const chartData = [
    { name: "Posts", value: stats.posts },
    { name: "Comments", value: stats.comments },
    { name: "Users", value: stats.users },
  ];

  return (
    <div className="p-6">
      {/* Admin Info */}
      <div className="bg-white rounded-2xl shadow-md p-6 mb-6 flex items-center gap-6">
        <img
          src={adminData.image || user?.photoURL}
          alt="Admin"
          className="w-20 h-20 rounded-full object-cover border-2"
        />
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <UserCog className="w-6 h-6 text-green-600" />
            {adminData.name || user?.displayName || "Admin"}
          </h2>
          <p className="text-gray-600">{adminData.email || user?.email}</p>
        </div>
      </div>

      {/* Pie Chart */}
      <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
        <h3 className="text-xl font-semibold mb-4">Site Statistics</h3>
        <PieChart width={400} height={300}>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label
          >
            {chartData.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </div>

      {/* Add Tag Form */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-xl font-semibold mb-4">Add New Tag</h3>
        <form onSubmit={handleAddTag} className="flex flex-col sm:flex-row gap-4 items-start">
          <input
            type="text"
            value={newTag}
            onChange={(e) => setNewTag(e.target.value)}
            placeholder="Enter new tag"
            className="px-4 py-2 rounded-md border w-full sm:w-auto"
          />
          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md transition-all"
          >
            Add Tag
          </button>
        </form>

        {/* Show Existing Tags */}
        {tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <span
                key={index}
                className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm"
              >
                #{tag.name}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminProfile;
