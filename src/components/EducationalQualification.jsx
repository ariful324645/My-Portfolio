import React from "react";

const EducationalQualification = () => {
  return (
    <div className="w-11/12  bg-white rounded-xl shadow-lg border border-indigo-300 mx-auto mt-10 ">
      {/* Single Card for All Education */}
      <div className="card bg-base-100 rounded-xl shadow-lg p-3 px-6 space-y-6">
        {/* HSC Section */}
        <h1 className="text-2xl font-bold text-indigo-600 mt-6 mb-6">
          Educational Qualification
        </h1>
        <div className="flex items-start gap-6">
          <div className="w-1/4 text-yellow-500 text-lg font-semibold">
            ⭐ 2018 - 2020
          </div>
          <div className="w-3/4">
            <h3 className="font-bold">
              Higher Secondary Certificate (HSC) — Eco College, Thakurgaon
            </h3>
            <p className="text-gray-600 text-sm mt-1">
              Successfully completed Higher Secondary education with a strong
              academic foundation, developing analytical and problem-solving
              skills that support further technical studies.
            </p>
          </div>
        </div>

        <hr className="border-gray-300" />

        {/* Bachelor's Section */}
        <div className="flex items-start gap-6">
          <div className="w-1/4 text-yellow-500 text-lg font-semibold">
            ⭐ 2022 - Present
          </div>
          <div className="w-3/4">
            <h3 className="font-bold">
              Bachelor of Science in Textile Engineering — Rangpur Textile
              Engineering College, Pirganj, Rangpur
            </h3>
            <p className="text-gray-600 text-sm mt-1">
              Currently pursuing a comprehensive program covering textile
              materials, production processes, quality control, and modern
              textile technologies, with hands-on training in laboratory and
              industry-oriented projects.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EducationalQualification;
