import React from "react";
import { education } from "../../constants";

const Education = () => {
  return (
    <section
      id="education"
      className="py-24 px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-3"
    >
      {/* ===== Title ===== */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">EDUCATION</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          My education has been a journey of learning. Here are the details of my academic background.
        </p>
      </div>

      <div className="relative">

        {/* ===== CENTER LINE (Desktop) ===== */}
        <div className="hidden sm:block absolute left-1/2 top-0 h-full w-1 bg-white -translate-x-1/2"></div>

        {/* ===== LEFT LINE (Mobile) ===== */}
        <div className="sm:hidden absolute left-5 top-0 h-full w-1 bg-white"></div>

        {education.map((edu, index) => (
          <div key={edu.id} className="relative mb-20">

            {/* ================= MOBILE ================= */}
            <div className="sm:hidden relative">

              {/* Circle */}
              <div className="absolute left-5 top-0 transform -translate-x-1/2 
                              bg-gray-400 border-4 border-[#8245ec] 
                              w-12 h-12 rounded-full z-20 flex items-center justify-center">
                <img
                  src={edu.img}
                  alt={edu.school}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>

              {/* Card */}
              <div className="pl-8 pt-6">
                <Card edu={edu} />
              </div>

            </div>

            {/* ================= DESKTOP ================= */}
            <div className="hidden sm:flex items-center relative">

              {/* LEFT SIDE */}
              <div className="w-1/2 flex justify-end pr-4">
                {index % 2 !== 0 && <Card edu={edu} />}
              </div>

              {/* CENTER CIRCLE */}
              <div className="absolute left-1/2 transform -translate-x-1/2 
                              bg-gray-400 border-4 border-[#8245ec] 
                              w-14 h-14 rounded-full flex justify-center items-center z-20">
                <img
                  src={edu.img}
                  alt={edu.school}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>

              {/* RIGHT SIDE */}
              <div className="w-1/2 flex justify-start pl-4">
                {index % 2 === 0 && <Card edu={edu} />}
              </div>

            </div>

          </div>
        ))}
      </div>
    </section>
  );
};

const Card = ({ edu }) => (
  <div className="max-w-md bg-gray-900 border border-white rounded-2xl shadow-2xl p-6 backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] hover:scale-105 transition duration-300">

    {/* Header */}
    <div className="flex items-center space-x-5">
      <div className="w-14 h-14 bg-white rounded-md overflow-hidden">
        <img
          src={edu.img}
          alt={edu.school}
          className="w-full h-full object-cover"
        />
      </div>

      <div>
        <h3 className="text-xl font-semibold text-white">
          {edu.degree}
        </h3>
        <h4 className="text-sm text-gray-300">
          {edu.school}
        </h4>
        <p className="text-sm text-gray-500">
          {edu.date}
        </p>
      </div>
    </div>

    {/* Grade */}
    <p className="mt-4 text-gray-400 font-bold">
      Grade: {edu.grade}
    </p>

    {/* Description */}
    <p className="mt-2 text-gray-400">
      {edu.desc}
    </p>

  </div>
);

export default Education;
