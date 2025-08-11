import React from "react";
import { FcDownload } from "react-icons/fc";
import { Link, NavLink } from "react-router";

const Navbar = () => {
  //scroll
  const scrollToAbout = () => {
    const about = document.getElementById("about");
    if (about) {
      about.scrollIntoView({ behavior: "smooth" });
    }
  };

  const links = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "text-blue-600 font-bold" : ""
          }
        >
          Home
        </NavLink>
      </li>

      {/* <li>
        <NavLink
          to="/aboutMe"
          className={({ isActive }) =>
            isActive ? "text-blue-600 font-bold" : ""
          }
        >
          About Me
        </NavLink>
      </li> */}
      <li>
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-blue-600 font-bold" : ""
          }
        >
          <button onClick={scrollToAbout}>About Me</button>
        </NavLink>

        {/* <button
          onClick={scrollToAbout}
          className="cursor-pointer font-bold text-gray-700 hover:text-blue-600 "
        >
          About Me
        </button> */}
      </li>
    </>
  );
  return (
    <div className="bg-gray-300 sticky top-0 z-50">
      <div className="w-11/12 mx-auto navbar">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {links}
            </ul>
          </div>
          <div className="flex items-center gap-2">
            <img
              src="https://i.ibb.co.com/ZzfjHsBf/1.jpg"
              alt="Logo"
              className="h-12 w-12 rounded-full"
            />
          </div>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{links}</ul>
        </div>
        <div className="navbar-end">
          <button className="btn btn-outline <FaDownload />">
            Resume <FcDownload size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
