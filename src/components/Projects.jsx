import React from "react";
import { Link } from "react-router";

const projects = [
  {
    id: 1,
    name: "Roommate Finder",
    image: "https://i.ibb.co.com/d0XRsw2w/10pic.png",
  },
  {
    id: 2,
    name: "Volunteer Management",
    image: "https://i.ibb.co.com/rKGSKf4J/11pic.png",
  },
  {
    id: 3,
    name: "AppOrbit",
    image: "https://i.ibb.co.com/y1Z62g8/12pic.png",
  },
];

const Projects = () => {
  return (
    <div className=" bg-gradient-to-br from-[#F4F9FF] via-[#E4F0FF] to-[#F9F9FF]">
      <div className="w-11/12 bg-white rounded-xl shadow-lg border border-indigo-300 mx-auto mt-10 p-10 ">
        <h2 className="text-2xl font-bold text-center text-indigo-600 mb-4">
          My Projects
        </h2>
        <h3 className=" text-center mb-6">
          These projects are frontend-focused web applications designed to
          provide practical and interactive solutions for users. They prioritize
          user experience through intuitive interfaces, responsive design, and
          seamless navigation. Each project incorporates secure authentication
          methods to protect user data and enable personalized features.{" "}
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white shadow-md rounded-lg overflow-hidden border"
            >
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-bold mb-2">{project.name}</h3>
                <Link
                  to={`/projects/${project.id}`}
                  className="inline-block bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
                >
                  View More
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
