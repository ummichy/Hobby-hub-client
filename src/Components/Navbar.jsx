import React, { useContext, useState } from 'react';
import { NavLink, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';
import userIcon from "../assets/icon.png";
import { MdMenu, MdClose } from "react-icons/md";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaHandHoldingHeart } from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logOut } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logOut()
      .then(() => {
        toast.success("Successfully Logged Out!");
        navigate("/login");
      })
      .catch(() => {
        toast.error("Logout Failed!");
      });
  };

  return (
    <>
      <nav className="bg-white drop-shadow-2xl px-4 lg:px-28 relative">
        <div className="flex justify-between items-center py-6 container mx-auto">
          <div className="flex items-center gap-2">
            <h1 className="text-5xl"><FaHandHoldingHeart /></h1>
            <h1 className="md:text-3xl text-2xl font-bold text-gray-800"> HOBBY-HUB</h1>
          </div>

          <div className="hidden lg:flex gap-6">
            <NavLink to="/" className={({ isActive }) =>
              isActive ? "text-blue-600 text-xl border-b-2 border-blue-600" : "text-xl"
            }>
              Home
            </NavLink>
            <NavLink to="/all-groups" className={({ isActive }) =>
              isActive ? "text-blue-600 text-xl border-b-2 border-blue-600" : "text-xl"
            }>
              All Groups
            </NavLink>
            <NavLink to="/notfound" className={({ isActive }) =>
              isActive ? "text-blue-600 text-xl border-b-2 border-blue-600" : "text-xl"
            }>
              Explore
            </NavLink>

            {user && (
              <>
                <NavLink to="/create-group" className={({ isActive }) =>
                  isActive ? "text-blue-600 text-xl border-b-2 border-blue-600" : "text-xl"
                }>
                  Create Group
                </NavLink>
                <NavLink to="/my-groups" className={({ isActive }) =>
                  isActive ? "text-blue-600 text-xl border-b-2 border-blue-600" : "text-xl"
                }>
                  My Groups
                </NavLink>
              </>
            )}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            {user ? (
              <>
                <div className="relative group cursor-pointer">
                  <img className="w-10 h-10 rounded-full" src={user.photoURL || userIcon} alt="user" />
                  <span className="absolute top-full left-1/2 -translate-x-1/2 mt-1 text-sm bg-gray-700 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition">{user.displayName}</span>
                </div>

                <a href="#_" className="relative inline-block text-lg group">
                  <span className="relative z-10 block px-5 py-3 overflow-hidden font-medium leading-tight text-gray-800 transition-colors duration-300 ease-out border-2 border-gray-900 rounded-lg group-hover:text-white">
                    <span className="absolute inset-0 w-full h-full px-5 py-3 rounded-lg bg-gray-50"></span>
                    <span className="absolute left-0 w-48 h-48 -ml-2 transition-all duration-300 origin-top-right -rotate-90 -translate-x-full translate-y-12 bg-gray-900 group-hover:-rotate-180 ease"></span>
                    <span onClick={handleLogout} className="relative">Logout</span>
                  </span>
                  <span className="absolute bottom-0 right-0 w-full h-12 -mb-1 -mr-1 transition-all duration-200 ease-linear bg-gray-900 rounded-lg group-hover:mb-0 group-hover:mr-0" data-rounded="rounded-lg"></span>
                </a>
              </>
            ) : (
              <NavLink to="/login">
                <a href="#_" className="relative inline-block text-lg group">
                  <span className="relative z-10 block px-5 py-3 overflow-hidden font-medium leading-tight text-gray-800 transition-colors duration-300 ease-out border-2 border-gray-900 rounded-lg group-hover:text-white">
                    <span className="absolute inset-0 w-full h-full px-5 py-3 rounded-lg bg-gray-50"></span>
                    <span className="absolute left-0 w-48 h-48 -ml-2 transition-all duration-300 origin-top-right -rotate-90 -translate-x-full translate-y-12 bg-gray-900 group-hover:-rotate-180 ease"></span>
                    <span className="relative">Login</span>
                  </span>
                  <span className="absolute bottom-0 right-0 w-full h-12 -mb-1 -mr-1 transition-all duration-200 ease-linear bg-gray-900 rounded-lg group-hover:mb-0 group-hover:mr-0" data-rounded="rounded-lg"></span>
                </a>
              </NavLink>
            )}
          </div>

          <div className="lg:hidden">
            <button onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <MdClose size={28} /> : <MdMenu size={28} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden px-4 pb-4 bg-gray-100 space-y-4 text-center rounded-b-lg">
            <NavLink to="/" onClick={() => setMenuOpen(false)} className="block text-lg">Home</NavLink>
            <NavLink to="/all-groups" onClick={() => setMenuOpen(false)} className="block text-lg">All Groups</NavLink>
            <NavLink to="/notfound" onClick={() => setMenuOpen(false)} className="block text-lg">Explore</NavLink>

            {user && (
              <>
                <NavLink to="/create-group" onClick={() => setMenuOpen(false)} className="block text-lg">Create Group</NavLink>
                <NavLink to="/my-groups" onClick={() => setMenuOpen(false)} className="block text-lg">My Groups</NavLink>
              </>
            )}

            {user ? (
              <button onClick={() => { handleLogout(); setMenuOpen(false); }} className="btn btn-sm btn-outline w-full">Logout</button>
            ) : (
              <NavLink to="/login" onClick={() => setMenuOpen(false)} className="btn btn-sm btn-neutral w-full">Login</NavLink>
            )}
          </div>
        )}
      </nav>

      <ToastContainer position="top-right" />
    </>
  );
};

export default Navbar;
