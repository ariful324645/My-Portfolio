import React from "react";
import { AiFillLinkedin } from "react-icons/ai";
import { FaFacebook, FaGithub, FaTwitter } from "react-icons/fa";
import { FcDownload } from "react-icons/fc";
import { NavLink } from "react-router";
import { toast, ToastContainer } from "react-toastify";

const Hero = () => {
  const handleDownloadResume = () => {
   toast.info("Resume is comming soon")
  };
  return (
    <div id="home" className="w-11/12 mx-auto mt-4 ">
      <div className="hero  bg-blue-100 min-h-screen rounded-2xl">
        <div className="hero-content flex gap-38 flex-col lg:flex-row-reverse">
          <div className="border-4 border-gray-300 rounded-full p-5">
            <img
              src="https://i.ibb.co.com/VpL7dTQT/Arif-Remove-bg-removebg-preview.png"
              className="h-70 w-70 object-cover rounded-full shadow-2xl"
            />
          </div>
          <div className="">
            <h3 className="text-xl semi-bold">Hello,I am </h3>
            <h1 className="text-2xl mt-2 mb-2 font-bold text-indigo-600">
              Md Ariful Islam
            </h1>
            <h3 className="text-xl">Frontend developer </h3>
            <p className="py-4">
              A passionate Front-End Developer crafting responsive,
              user-friendly, and visually <br /> engaging web interfaces with
              modern technologies.
            </p>
            <div className="flex gap-3 mb-5">
              <NavLink to="https://www.linkedin.com/in/md-ariful-developer/">
                <span>
                  {" "}
                  <AiFillLinkedin size={26} />
                </span>
              </NavLink>
              <NavLink to="https://github.com/ariful324645">
                <span>
                  <FaGithub size={24} />
                </span>
              </NavLink>
              <NavLink to="https://www.facebook.com/Arifulvhatgaon">
                {" "}
                <span>
                  <FaFacebook size={24} />
                </span>
              </NavLink>
            </div>
            <button
              onClick={handleDownloadResume}
              className="btn btn-outline <FaDownload />"
            >
              Resume <FcDownload size={20} />
            </button>
            <ToastContainer />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
