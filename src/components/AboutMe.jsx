import React from "react";

const AboutMe = () => {
  return (
    <div
      id="about"
      className="w-11/12  mx-auto bg-white rounded-xl shadow-lg border border-indigo-300 p-8  mt-10"
    >
      <h1 className="text-2xl font-bold text-indigo-600 text-center mb-6">
        About Me
      </h1>
      <p className="text-gray-600 text-lg leading-relaxed">
        I am{" "}
        <span className="font-semibold text-indigo-500">Md Ariful Islam</span>,
        a Front-End Developer. I became interested in programming when I saw an
        internship post shared by a senior brother from my campus on Facebook.
        After that, I spoke with him about programming and started learning more
        about how and what I needed to do to become a developer. Since then, I
        have focused on building websites using React, JavaScript, and Tailwind
        CSS. I also have experience with MongoDB, Firebase, and Node.js.
      </p>
      <p className="mt-4 text-gray-700 text-lg leading-relaxed">
        I enjoy creating clean and responsive web designs that provide a great
        user experience. Outside of coding, I like playing cricket, which helps
        me stay active and focused. I am dedicated, eager to learn, and
        passionate about building useful and attractive web applications.
      </p>
    </div>
  );
};

export default AboutMe;
