import React from "react";
import { Link } from "react-router";

const projects = [
  {
    id: 1,
    name: "Roommate Finder",
    image: "https://via.placeholder.com/400x250?text=Roommate+Finder",
    techStack: ["React", "Tailwind", "Firebase", "MongoDB"],
    description: "A platform to connect people looking for roommates.",
    liveLink: "https://example.com/roommate-finder",
    githubLink: "https://github.com/username/roommate-finder-client",
    challenges: "Integrating map APIs and handling real-time chat.",
    futurePlans: "Add video call feature for virtual room tours.",
  },
  {
    id: 2,
    name: "Career Code",
    image: "https://via.placeholder.com/400x250?text=Career+Code",
    techStack: ["React", "Node.js", "Express", "MongoDB"],
    description: "A job portal for employers and job seekers.",
    liveLink: "https://example.com/career-code",
    githubLink: "https://github.com/username/career-code-client",
    challenges: "Implementing secure payments and role-based access.",
    futurePlans: "Mobile app version for job seekers.",
  },
  {
    id: 3,
    name: "Parcel Delivery",
    image: "https://via.placeholder.com/400x250?text=Parcel+Delivery",
    techStack: ["React", "Leaflet", "Tailwind"],
    description: "Parcel delivery tracking system for Bangladesh.",
    liveLink: "https://example.com/parcel-delivery",
    githubLink: "https://github.com/username/parcel-delivery-client",
    challenges: "Mapping 64 districts with accurate geolocation.",
    futurePlans: "Real-time parcel tracking with live map.",
  },
];

const Projects = () => {
  return (
    <div className="w-11/12 mx-auto py-10">
      <h2 className="text-3xl font-bold text-center text-indigo-600 mb-8">
        My Projects
      </h2>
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
  );
};

export default Projects;
