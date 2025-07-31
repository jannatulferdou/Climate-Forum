import React from 'react';
import EcoVoiceLogo from '../Shared/EcoVoiceLogo/EcoVoiceLogo';
import { NavLink, Outlet } from 'react-router-dom';
import { FaBullhorn, FaPlusCircle, FaRegFileAlt, FaUser, FaUsersCog } from 'react-icons/fa';
import { UserCog } from 'lucide-react';
import { MdReport } from 'react-icons/md';
import { HiOutlineMailOpen } from 'react-icons/hi';
import useUserRole from '../Shared/Hooks/useUserRole';
import Loading from '../Shared/Loading/Loading';

const DashboardLayouts = () => {
  const { role, roleLoading } = useUserRole();
  
  const navLinkStyle = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-200 ${
      isActive
        ? 'bg-green-100 text-green-700 font-semibold'
        : 'hover:bg-base-300 hover:text-green-600'
    }`;

  if (roleLoading) {
    return (
      <div className="min-h-screen bg-base-100 flex items-center justify-center">
        <Loading />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-100">
      <div className="drawer lg:drawer-open">
        <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
        <div className="drawer-content flex flex-col">
          {/* Mobile Navbar */}
          <div className="navbar bg-base-200 px-4 lg:hidden shadow-md">
            <div className="flex-none">
              <label htmlFor="my-drawer-2" className="btn btn-square btn-ghost">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  className="h-6 w-6 stroke-current"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </label>
            </div>
            <div className="ml-4">
              <EcoVoiceLogo />
            </div>
          </div>

          {/* Page content */}
          <div className="p-4">
            <Outlet />
          </div>
        </div>

        {/* Sidebar */}
        <div className="drawer-side">
          <label htmlFor="my-drawer-2" className="drawer-overlay"></label>
          <ul className="menu p-4 w-80 min-h-full bg-base-200 text-base-content">
            <div className="hidden lg:flex items-center justify-center mb-6">
              <EcoVoiceLogo />
            </div>
            
            {/* User Panel (always visible) */}
            <h2 className="mt-2 mb-1 text-sm font-semibold uppercase text-gray-500 pl-2">User Panel</h2>
            <li>
              <NavLink to="/dashboard/myProfile" className={navLinkStyle}>
                <FaUser className="text-base" />
                My Profile
              </NavLink>
            </li>
            <li>
              <NavLink to="/dashboard/addPost" className={navLinkStyle}>
                <FaPlusCircle className="text-base" />
                Add Post
              </NavLink>
            </li>
            <li>
              <NavLink to="/dashboard/myPosts" className={navLinkStyle}>
                <FaRegFileAlt className="text-base" />
                My Posts
              </NavLink>
            </li>

            {/* Admin Panel (only for admins) */}
            {role === 'admin' && (
              <>
                <h2 className="mt-4 mb-1 text-sm font-semibold uppercase text-gray-500 pl-2">Admin Panel</h2>
                <li>
                  <NavLink to="/dashboard/adminProfile" className={navLinkStyle}>
                    <UserCog className="text-base" />
                    Admin Profile
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/dashboard/manageUsers" className={navLinkStyle}>
                    <FaUsersCog className="text-lg" />
                    Manage Users
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/dashboard/addAnnoucements" className={navLinkStyle}>
                    <FaBullhorn className="text-base" />
                    Make Announcements
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/dashboard/allAnnouncements" className={navLinkStyle}>
                    <HiOutlineMailOpen className="text-base" />
                    All Announcements
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/dashboard/reportedComments" className={navLinkStyle}>
                    <MdReport className="text-base" />
                    Reported Comments
                  </NavLink>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayouts;