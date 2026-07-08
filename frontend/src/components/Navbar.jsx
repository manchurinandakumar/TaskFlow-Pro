 import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { logout } from "../redux/actions/authActions";

const Navbar = () => {
  const authState = useSelector((state) => state.authReducer);
  const dispatch = useDispatch();

  const [isNavbarOpen, setIsNavbarOpen] = useState(false);

  const toggleNavbar = () => {
    setIsNavbarOpen(!isNavbarOpen);
  };

  const handleLogoutClick = () => {
    dispatch(logout());
  };

  return (
    <>
      <header className="flex justify-between items-center sticky top-0 z-50 bg-slate-900 text-white px-6 py-4 shadow-lg">

        {/* Logo */}

        <Link
          to="/"
          className="text-3xl font-extrabold tracking-wide"
        >
          🚀 TaskFlow{" "}
          <span className="text-blue-400">
            Pro
          </span>
        </Link>

        {/* Desktop Menu */}

        <ul className="hidden md:flex items-center gap-5 uppercase font-semibold">

          {authState.isLoggedIn ? (
            <>
              <li>
                <Link
                  to="/tasks/add"
                  className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg transition"
                >
                  <i className="fa-solid fa-plus mr-2"></i>
                  New Task
                </Link>
              </li>

              <li
                onClick={handleLogoutClick}
                className="cursor-pointer hover:bg-red-600 px-4 py-2 rounded-lg transition"
              >
                <i className="fa-solid fa-right-from-bracket mr-2"></i>
                Logout
              </li>
            </>
          ) : (
            <li>
              <Link
                to="/login"
                className="hover:bg-blue-600 px-4 py-2 rounded-lg transition"
              >
                Login
              </Link>
            </li>
          )}

        </ul>

        {/* Mobile Menu Button */}

        <button
          onClick={toggleNavbar}
          className="md:hidden text-2xl"
        >
          <i className="fa-solid fa-bars"></i>
        </button>

        {/* Mobile Menu */}

        <div
          className={`fixed top-0 right-0 h-screen w-72 bg-slate-900 shadow-xl transition-transform duration-300 ${
            isNavbarOpen
              ? "translate-x-0"
              : "translate-x-full"
          }`}
        >

          <div className="flex justify-between items-center p-5 border-b border-slate-700">

            <h2 className="text-xl font-bold">
              🚀 TaskFlow{" "}
              <span className="text-blue-400">
                Pro
              </span>
            </h2>

            <button onClick={toggleNavbar}>
              <i className="fa-solid fa-xmark text-2xl"></i>
            </button>

          </div>

          <ul className="flex flex-col mt-8 gap-5 px-6 uppercase font-semibold">

            {authState.isLoggedIn ? (
              <>
                <li>
                  <Link
                    to="/tasks/add"
                    onClick={toggleNavbar}
                    className="block bg-blue-600 hover:bg-blue-700 rounded-lg px-4 py-3 transition"
                  >
                    <i className="fa-solid fa-plus mr-2"></i>
                    New Task
                  </Link>
                </li>

                <li
                  onClick={() => {
                    handleLogoutClick();
                    toggleNavbar();
                  }}
                  className="cursor-pointer hover:bg-red-600 rounded-lg px-4 py-3 transition"
                >
                  <i className="fa-solid fa-right-from-bracket mr-2"></i>
                  Logout
                </li>
              </>
            ) : (
              <li>
                <Link
                  to="/login"
                  onClick={toggleNavbar}
                  className="block hover:bg-blue-600 rounded-lg px-4 py-3 transition"
                >
                  Login
                </Link>
              </li>
            )}

          </ul>

        </div>

      </header>
    </>
  );
};

export default Navbar;