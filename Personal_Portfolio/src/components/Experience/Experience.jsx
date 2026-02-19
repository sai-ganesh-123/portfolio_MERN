import React from "react";
import { experiences } from "../../constants";

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient"
    >
      {/* Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">EXPERIENCE</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          A collection of internships where I gained practical experience and developed real-world skills.
        </p>
      </div>

      <div className="relative">

        {/* CENTER LINE (Desktop) */}
        <div className="hidden sm:block absolute left-1/2 top-0 h-full w-1 bg-white -translate-x-1/2"></div>

        {/* LEFT LINE (Mobile) */}
        <div className="sm:hidden absolute left-5 top-0 h-full w-1 bg-white"></div>

        {experiences.map((exp, index) => (
          <div key={exp.id} className="relative mb-20">

            {/* ================= MOBILE ================= */}
<div className="sm:hidden relative">

  {/* Circle — flush with top of container */}
  <div className="absolute left-5 top-0 transform -translate-x-1/2 
                  bg-gray-400 border-4 border-[#8245ec] 
                  w-12 h-12 rounded-full z-20 flex items-center justify-center">

    <img
      src={exp.img}
      alt={exp.company}
      className="w-full h-full object-cover rounded-full"
    />
  </div>

  {/* Card — pushed down so circle touches its top */}
  <div className="pl-8 pt-6">
    <Card exp={exp} />
  </div>

</div>




            {/* ================= DESKTOP ================= */}
<div className="hidden sm:flex items-center relative">

  {/* LEFT SIDE */}
  <div className="w-1/2 flex justify-end pr-4">
    {index % 2 !== 0 && (
      <div className="relative">
        <Card exp={exp} />
      </div>
    )}
  </div>

  {/* CIRCLE — ABSOLUTE CENTER */}
  <div className="absolute left-1/2 transform -translate-x-1/2 bg-gray-400 border-4 border-[#8245ec] w-14 h-14 rounded-full flex justify-center items-center z-20">
    <img
      src={exp.img}
      alt={exp.company}
      className="w-full h-full object-cover rounded-full"
    />
  </div>

  {/* RIGHT SIDE */}
  <div className="w-1/2 flex justify-start pl-4">
    {index % 2 === 0 && (
      <div className="relative">
        <Card exp={exp} />
      </div>
    )}
  </div>

</div>

          </div>
        ))}
      </div>
    </section>
  );
};

const Card = ({ exp }) => (
  <div className="max-w-md bg-gray-900 border border-white rounded-2xl shadow-2xl p-6 backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] hover:scale-105 transition duration-300">
    
    {/* Header */}
    <div className="flex items-center space-x-5">
      <div className="w-14 h-14 bg-white rounded-md overflow-hidden">
        <img
          src={exp.img}
          alt={exp.company}
          className="w-full h-full object-cover"
        />
      </div>

      <div>
        <h3 className="text-xl font-semibold text-white">
          {exp.role}
        </h3>
        <h4 className="text-sm text-gray-300">
          {exp.company}
        </h4>
        <p className="text-sm text-gray-500">
          {exp.date}
        </p>
      </div>
    </div>

    {/* Description */}
    <p className="mt-4 text-gray-400">{exp.desc}</p>

    {/* Skills */}
    <div className="mt-4">
      <h5 className="font-medium text-white">Skills:</h5>

      <ul className="flex flex-wrap mt-2">
        {exp.skills.map((skill, i) => (
          <li
            key={i}
            className="bg-[#8245ec] text-gray-300 px-3 py-1 text-xs rounded-lg mr-2 mb-2 border border-gray-400"
          >
            {skill}
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export default Experience;
