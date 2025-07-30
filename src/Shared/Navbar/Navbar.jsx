import { NavLink, Link } from "react-router";
import logo from "../../assets/logo.png";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../JoinWebsite/Provider/AuthProvider";
import { toast } from "react-toastify";
import axiosInstance from "../Hooks/axios";
import { Bell } from "lucide-react";

const Navbar = () => {
  const {user, logout}=useContext(AuthContext);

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

  const links = (
    <>
      {[
        { path: "/", name: "Home" },
        { path: "/membership", name: "Membership" },
        { path: "/aboutUs", name: "AboutUs" },
        
        
      ].map(({ path, name }) => (
        <li key={name} className="mx-2 relative group">
          <NavLink
            to={path}
            className={({ isActive }) => `
              px-5 py-3 rounded-full flex items-center transition-all
              ${
                isActive
                  ? " text-green-700 font-semibold"
                  : "text-gray-800 hover:text-green-600 "
              }
            `}
          >
            {name}
            <span
              className="absolute scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"
            />
          </NavLink>
        </li>
      ))}
    </>
  );

   const handleLogout=()=>{

      logout().then(() => {
  toast.success('You have logged out successfully');
}).catch((error) => {
  console.log(error);
});
    }

  return (
    <header className="absolute top-0 left-0 w-full z-50 bg-white/70 backdrop-blur-md shadow-md border-b border-white/50">
      <div className="container mx-auto px-6">
        <div className="navbar py-3 flex items-center justify-between">
          {/* Navbar Start: Mobile Menu + Logo */}
          <div className="navbar-start flex items-center gap-2">
            {/* Mobile Dropdown */}
            <div className="dropdown lg:hidden">
              <label tabIndex={0} className="btn btn-ghost rounded-full p-2">
                <svg
                  className="w-7 h-7 text-gray-700 hover:text-green-600 transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </label>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content mt-2 p-3 shadow-lg bg-black/70 rounded-lg w-56 space-y-2 border border-green-700/40 z-[999]"
              >
                {links}
              </ul>
            </div>

            {/* Logo */}
            <Link to="/" className="flex items-center group select-none">
              <img
                src={logo}
                className="w-20 h-20 object-cover rounded-full group-hover:rotate-12 transition-transform duration-500"
                alt="EcoVoice Logo"
              />
              <span className="text-4xl font-extrabold relative -left-4 text-transparent bg-clip-text bg-gradient-to-r from-green-600 via-green-500 to-teal-600 drop-shadow-md animate-gradient-x">
                EcoVoice
              </span>
            </Link>
          </div>

          {/* Navbar Center (Desktop Menu) */}
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1 space-x-3">{links}</ul>
          </div>

          {/* Navbar End: Join Us Button */}
          <div className="navbar-end hidden lg:flex">
        

               {user ? (
  <>
    
    <>
      <div className="relative">
      <Bell className="w-6 h-6 text-gray-700" />
      {count > 0 && (
        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
          {count}
        </span>
      )}
    </div>
    
<div className="dropdown dropdown-bottom dropdown-end">
  <div
    tabIndex={0}
    className="w-10 cursor-pointer h-10 ml-40 rounded-full p-[2px] bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-400 hover:to-green-700 transition duration-300"
  >
    <div className="rounded-full w-full h-full bg-[#0f172a] overflow-hidden">
      <img
        src={user?.photoURL }
        alt="User Profile"
        className="object-cover w-full h-full"
        title={user?.displayName || 'User'}
      />
    </div>
  </div>

  <ul
    tabIndex={0}
    className="dropdown-content menu bg-[#0f172a] mt-3 z-[999] p-4 w-56  rounded-xl border border-cyan-800 animate-fade-in backdrop-blur-md text-white space-y-2"
  >
    <li>
      <Link
        to="/dashboard"
        className="px-4 py-2 rounded-md hover:bg-cyan-700/20 transition-colors duration-300 font-medium"
      >
         Dashboard
      </Link>
    </li>
    
    <li>
      <button
        onClick={handleLogout}
        className="relative overflow-hidden px-8 py-3 rounded-full bg-green-600 text-white font-semibold shadow-lg hover:shadow-green-500 transition-all duration-300 hover:bg-green-700"
      >
         Log Out
      </button>
    </li>
  </ul>

  
</div>

    
    
  </>
  </>
) : (
  <button>
    <Link className='relative overflow-hidden px-8 py-3 rounded-full bg-green-600 text-white font-semibold shadow-lg hover:shadow-green-500 transition-all duration-300 hover:bg-green-700' to='/auth/login'>
     Join Now
    </Link>
  </button>
)}
            
            
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;  