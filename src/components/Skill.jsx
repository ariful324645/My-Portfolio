import React from "react";

const skills = [
  "HTML",
  "CSS",
  "Tailwind CSS",
  "JavaScript",
  "React",
  "firebase",
  "UI Design",
];

const Skill = () => {
  return (
    <div
     
      className="w-11/12  bg-white rounded-xl shadow-lg border border-indigo-300 mx-auto mt-10 "
    >
      <h1 className="text-2xl font-bold text-indigo-600 text-center mt-6 mb-3">
        Skills
      </h1>
      <div className="flex flex-wrap justify-center gap-10 p-10  ">
        {/* Right to Left */}
        <div className="w-48 h-48 overflow-hidden relative bg-white/60 backdrop-blur-md border border-indigo-300 rounded-2xl shadow-lg hover:shadow-indigo-400 transition-shadow duration-300">
          <div className="absolute whitespace-nowrap animate-marquee-rightToLeft flex items-center h-full px-4">
            {skills.map((skill) => (
              <span
                key={"rtl-" + skill}
                className="inline-block bg-indigo-600 text-white px-4 py-2 rounded-full mx-2 text-base font-semibold select-none"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Top to Bottom */}
        <div className="w-48 h-48 overflow-hidden relative bg-white/60 backdrop-blur-md border border-green-300 rounded-2xl shadow-lg hover:shadow-green-400 transition-shadow duration-300">
          <div className="absolute animate-marquee-topToBottom flex flex-col justify-center items-center space-y-6 h-full px-4 py-6">
            {skills.map((skill) => (
              <span
                key={"ttb-" + skill}
                className="bg-green-600 text-white px-4 py-2 rounded-full text-base font-semibold select-none"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Left to Right */}
        <div className="w-48 h-48 overflow-hidden relative bg-white/60 backdrop-blur-md border border-purple-300 rounded-2xl shadow-lg hover:shadow-purple-400 transition-shadow duration-300">
          <div className="absolute whitespace-nowrap animate-marquee-leftToRight flex items-center h-full px-4">
            {skills.map((skill) => (
              <span
                key={"ltr-" + skill}
                className="inline-block bg-purple-600 text-white px-4 py-2 rounded-full mx-2 text-base font-semibold select-none"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom to Top */}
        <div className="w-48 h-48 overflow-hidden relative bg-white/60 backdrop-blur-md border border-red-300 rounded-2xl shadow-lg hover:shadow-red-400 transition-shadow duration-300">
          <div className="absolute animate-marquee-bottomToTop flex flex-col justify-center items-center space-y-6 h-full px-4 py-6">
            {skills.map((skill) => (
              <span
                key={"btt-" + skill}
                className="bg-pink-600  text-white px-4 py-2 rounded-full text-base font-semibold select-none"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* CSS Keyframes inside style */}
        <style>{`
        @keyframes marqueeRightToLeft {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        @keyframes marqueeLeftToRight {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes marqueeTopToBottom {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        @keyframes marqueeBottomToTop {
          0% { transform: translateY(100%); }
          100% { transform: translateY(-100%); }
        }

        .animate-marquee-rightToLeft {
          animation: marqueeRightToLeft 12s linear infinite;
          white-space: nowrap;
        }
        .animate-marquee-leftToRight {
          animation: marqueeLeftToRight 12s linear infinite;
          white-space: nowrap;
        }
        .animate-marquee-topToBottom {
          animation: marqueeTopToBottom 12s linear infinite;
        }
        .animate-marquee-bottomToTop {
          animation: marqueeBottomToTop 12s linear infinite;
        }
      `}</style>
      </div>
    </div>
  );
};

export default Skill;
