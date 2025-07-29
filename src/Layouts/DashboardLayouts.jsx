import React from 'react';
import EcoVoiceLogo from '../Shared/EcoVoiceLogo/EcoVoiceLogo';
import { NavLink, Outlet } from 'react-router';
import { FaBullhorn, FaPlusCircle, FaRegFileAlt, FaUser, FaUsersCog } from 'react-icons/fa';
import { UserCog } from 'lucide-react';
import { MdReport } from "react-icons/md";

const DashboardLayouts = () => {
    const links= <>
    <li>
  <NavLink to='/dashboard/myProfile' className="flex items-center gap-2">
    <FaUser className="text-xs" />
    My Profile
  </NavLink>
</li>
    <li>
  <NavLink to='/dashboard/addPost' className="flex items-center gap-2">
    <FaPlusCircle className="text-xs" />
      Add Post
  </NavLink>
</li>
    <li>
  <NavLink to='/dashboard/myPosts' className="flex items-center gap-2">
    <FaRegFileAlt className="text-xs"></FaRegFileAlt>
      My Posts
  </NavLink>
</li>
    <li>
  <NavLink to='/dashboard/adminProfile' className="flex items-center gap-2">
    <UserCog className="text-xs"></UserCog>
      Admin Profile
  </NavLink>
</li>
    <li>
  <NavLink to='/dashboard/manageUsers' className="flex items-center gap-2">
    <FaUsersCog className="text-lg"></FaUsersCog>
      Manage Users
  </NavLink>
</li>
    <li>
  <NavLink to='/dashboard/addAnnoucements' className="flex items-center gap-2">
    <FaBullhorn className="text-xs" />
      Make Annoucements
  </NavLink>
</li>
    <li>
  <NavLink to='/dashboard/reportedComments' className="flex items-center gap-2">
    <MdReport></MdReport>
      Reported Comments
  </NavLink>
</li>

            
    </>
  return (
    <div>
      <div className="drawer lg:drawer-open">
        <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />

        {/* Main Content */}
        <div className="drawer-content flex flex-col items-center justify-center">
          {/* Navbar for small screens */}
          <div className="navbar bg-base-300 w-full lg:hidden">
            <div className="flex-none">
              <label htmlFor="my-drawer-2" aria-label="open sidebar" className="btn btn-square btn-ghost">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  className="inline-block h-6 w-6 stroke-current"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  ></path>
                </svg>
              </label>
            </div>
            <div className="mx-2 flex-1 px-2">
              {/* Show logo in navbar (small screen only) */}
              <div className="lg:hidden">
                <EcoVoiceLogo />
              </div>
            </div>
          </div>

          {/* Page content here */}
        <div>
          <Outlet></Outlet>
        </div>
        </div>

        {/* Sidebar */}
        <div className="drawer-side">
          <label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay"></label>
          <ul className="menu bg-base-200 text-base-content min-h-full w-80 p-4">
            {/* Show logo on sidebar (large screen only) */}
            <div className="hidden lg:block mb-4">
              <EcoVoiceLogo />
            </div>
            {/* Sidebar content here */}
            {links}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayouts;
