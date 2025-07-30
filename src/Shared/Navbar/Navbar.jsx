import { NavLink, Link } from "react-router-dom"; // fix: use `react-router-dom`

import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../JoinWebsite/Provider/AuthProvider";
import { toast } from "react-toastify";
import axiosInstance from "../Hooks/axios";
import { Bell } from "lucide-react";
import EcoVoiceLogo from "../EcoVoiceLogo/EcoVoiceLogo";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const res = await axiosInstance.get("https://climate-3swo.onrender.com/announcements/count");
        setCount(res.data.count || 0);
      } catch (err) {
        console.error("Failed to fetch announcement count:", err);
      }
    };
    fetchCount();
  }, []);

  const handleLogout = () => {
    logout()
      .then(() => toast.success("Logged out successfully"))
      .catch((error) => console.error(error));
  };

  const links = (
    <>
      {[
        { path: "/", name: "Home" },
        { path: "/membership", name: "Membership" },
        { path: "/aboutUs", name: "About Us" },
      ].map(({ path, name }) => (
        <li key={name}>
          <NavLink
            to={path}
            className={({ isActive }) =>
              `px-5 py-2 rounded-full transition-all font-medium ${
                isActive
                  ? "text-green-700 font-semibold underline underline-offset-4"
                  : "text-gray-800 hover:text-green-600"
              }`
            }
          >
            {name}
          </NavLink>
        </li>
      ))}
    </>
  );

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-4 md:px-8">
        <div className="navbar py-4 flex justify-between items-center">
          {/* Left: Logo + Mobile Menu */}
          <div className="flex items-center gap-4">
            {/* Mobile Menu */}
            <div className="dropdown lg:hidden">
              <label tabIndex={0} className="btn btn-ghost p-2 rounded-full">
                <svg
                  className="w-6 h-6 text-gray-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </label>
              <ul className="menu dropdown-content mt-3 p-3 shadow-lg bg-white rounded-lg w-52 z-[100]">
                {links}
              </ul>
            </div>

            {/* Logo */}
            <EcoVoiceLogo></EcoVoiceLogo>
          </div>

          {/* Center: Nav links (desktop) */}
          <div className="hidden lg:flex">
            <ul className="menu menu-horizontal space-x-4">{links}</ul>
          </div>

          {/* Right: Auth & Notification */}
          <div className="flex items-center gap-4">
            {/* Bell Icon with count */}
            <div className="relative">
              <Bell className="w-6 h-6 text-gray-700 hover:text-green-600 transition" />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full animate-bounce">
                  {count}
                </span>
              )}
            </div>

            {user ? (
              <>
                {/* Avatar Dropdown */}
                <div className="dropdown dropdown-end">
                  <div tabIndex={0} className="cursor-pointer w-10 h-10 rounded-full overflow-hidden border-2 border-green-500">
                    <img
                      src={user.photoURL}
                      alt="User"
                      className="w-full h-full object-cover"
                      title={user.displayName || "User"}
                    />
                  </div>
                  <ul className="dropdown-content mt-3 p-3 bg-white shadow-lg rounded-xl w-48 z-[100]">
                    <li>
                      <Link
                        to="/dashboard"
                        className="block px-4 py-2 hover:bg-gray-100 rounded-md text-gray-800"
                      >
                        Dashboard
                      </Link>
                    </li>
                    <li>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 mt-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition"
                      >
                        Log Out
                      </button>
                    </li>
                  </ul>
                </div>
              </>
            ) : (
              <Link
                to="/auth/login"
                className="px-5 py-2 bg-green-600 hover:bg-green-700 text-white rounded-full font-medium transition shadow-md"
              >
                Join Now
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
