import React from "react";
import { Link, useParams } from "react-router";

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

const ProjectDetails = () => {
  const { id } = useParams();
  const project = projects.find((p) => p.id === parseInt(id));

  if (!project) {
    return <p className="text-center mt-10">Project not found.</p>;
  }

  return (
    <div className="w-11/12 mx-auto py-10">
      <Link
        to="/projects"
        className="text-indigo-600 hover:underline mb-4 inline-block"
      >
        ← Back to Projects
      </Link>
      <img
        src={project.image}
        alt={project.name}
        className="w-full max-w-3xl mx-auto rounded shadow-lg"
      />
      <h2 className="text-3xl font-bold mt-6">{project.name}</h2>
      <p className="mt-4">{project.description}</p>
      <h3 className="mt-6 font-bold">Technology Stack:</h3>
      <ul className="list-disc list-inside">
        {project.techStack.map((tech, index) => (
          <li key={index}>{tech}</li>
        ))}
      </ul>
      <div className="mt-6">
        <a
          href={project.liveLink}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-600 text-white px-4 py-2 rounded mr-4 hover:bg-green-700"
        >
          Live Project
        </a>
        <a
          href={project.githubLink}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-900"
        >
          GitHub Repo
        </a>
      </div>
      <h3 className="mt-6 font-bold">Challenges:</h3>
      <p>{project.challenges}</p>
      <h3 className="mt-6 font-bold">Future Plans:</h3>
      <p>{project.futurePlans}</p>
    </div>
  );
};

export default ProjectDetails;
