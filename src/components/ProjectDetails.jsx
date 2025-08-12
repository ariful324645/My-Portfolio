import React from "react";
import { Link, useParams } from "react-router";

const projects = [
  {
    id: 1,
    name: "Roommate Finder",
    image: "https://i.ibb.co.com/d0XRsw2w/10pic.png",
    techStack: ["React", "JavaScript", "Tailwind", "Firebase", "MongoDB"],
    description:
      "A responsive React-based platform where users can browse, add, and manage roommate listings with authentication and a modern UI. The platform offers secure login, dynamic filtering options, and detailed profile pages to help users find compatible roommates based on location, budget, and lifestyle preferences. It ensures smooth navigation across devices and provides a seamless user experience through real-time updates and intuitive design.",
    liveLink: "https://roommate-finder-30752.web.app/",
    githubLink: "https://github.com/ariful324645/Assaignment10",
    challenges:
      "Preventing users from liking their own posts, keeping private routes accessible after reload, and designing a unique responsive UI.",
    futurePlans:
      "Add filters and search, show real-time like updates, improve dark/light theme toggle.",
  },
  {
    id: 2,
    name: "Volunteer Management",
    image: "https://i.ibb.co.com/rKGSKf4J/11pic.png",
    techStack: ["React", "Tailwind CSS", "React", "MongoDB", "Firebase"],
    description:
      "A platform where users can create and manage volunteer need posts, join as volunteers, and track requests with secure authentication and responsive design. VolunteerConnect is a comprehensive volunteer management website that simplifies coordination and fosters community engagement.",
    liveLink: "https://volunteer-management-d715f.web.app",
    githubLink: "https://github.com/ariful324645/Assaignment11",
    challenges:
      "Implementing JWT-based private routes, managing real-time volunteer count updates, and ensuring smooth CRUD operations with proper toast notifications.",
    futurePlans:
      "Add real-time chat, push notifications, advanced search filters, and multi-language support.",
  },
  {
    id: 3,
    name: "AppOrbit",
    image: "https://i.ibb.co.com/y1Z62g8/12pic.png",
    techStack: [
      "React.js",
      "Firebase ",
      "Stripe",
      "Tailwind CSS",
      "javascript",
    ],
    description:
      "A dynamic React-based platform that allows users to discover, submit, and review tech products. It features secure authentication, role-based access, interactive voting, and a responsive, user-friendly interface designed to enhance user engagement.",
    liveLink: "https://coffee-store-app-4b798.web.app/",
    githubLink: "https://github.com/ariful324645/Assaignment12",
    challenges:
      "Implementing role-based UI rendering and smooth payment integration with Stripe while maintaining state consistency.",
    futurePlans:
      "Enhance product filtering, add real-time notifications, and improve UI animations.",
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
      <h2 className="text-2xl font-bold mt-6">{project.name}</h2>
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
