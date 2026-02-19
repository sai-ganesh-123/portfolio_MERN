import React, { useState, useEffect } from "react";

import { projects } from "../../constants";

const Work = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
  if (selectedProject) {
    const scrollY = window.scrollY;

    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";

    return () => {
      const y = document.body.style.top;
      document.body.style.position = "";
      document.body.style.top = "";
      window.scrollTo(0, parseInt(y || "0") * -1);
    };
  }
}, [selectedProject]);


  const handleOpenModal = (project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  return (
    <section
      id="work"
      className="py-24 pb-24 px-[6vw] md:px-[5vw] lg:px-[8vw]"

    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">PROJECTS</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          A showcase of the projects I have worked on, highlighting my skills
          and experience in various technologies.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid gap-12 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <div
            key={project.id}
            onClick={() => handleOpenModal(project)}
            className="border border-white bg-gray-900 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden cursor-pointer hover:shadow-purple-500/50 hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="p-4">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-36 object-cover rounded-xl"

              />
            </div>
            <div className="p-4">

              <h3 className="text-2xl font-bold text-white mb-2">
                {project.title}
              </h3>
             <p className="text-gray-500 mb-3 line-clamp-2">

                {project.description}
              </p>
              <div className="mb-4">
                {project.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-block bg-[#251f38] text-xs font-semibold text-purple-500 rounded-full px-2 py-1 mr-2 mb-2"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Container */}
{selectedProject && (
  <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-md bg-black/60 p-4">

    {/* Modal Box */}
    <div className="bg-gray-900 rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto no-scrollbar relative">


      {/* Close Button */}
     <button
  onClick={handleCloseModal}
  className="absolute top-3 right-3 z-50
             flex items-center justify-center rounded-full
             
             w-8 h-8 sm:w-10 sm:h-10
             bg-red-600
             
             text-red-200 sm:text-white
             text-sm sm:text-lg font-bold
             
             border border-white
             
             hover:bg-red-700 hover:scale-110 hover:shadow-red-500/40
             transition-all duration-200 shadow-lg"
>
  &times;
</button>




      {/* Content */}
      <div className="flex flex-col">

        {/* Image */}
        <div className="w-full flex justify-center p-4">
          <img
            src={selectedProject.image}
            alt={selectedProject.title}
            className="w-full max-h-[300px] object-contain rounded-xl"
          />
        </div>

        {/* Text Section */}
        <div className="p-6">
          <h3 className="text-2xl font-bold text-white mb-4">
            {selectedProject.title}
          </h3>

          <p className="text-gray-400 mb-6">
            {selectedProject.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {selectedProject.tags.map((tag, index) => (
              <span
                key={index}
                className="bg-[#251f38] text-xs font-semibold text-purple-500 rounded-full px-2 py-1"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            <a
              href={selectedProject.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-1/2 bg-gray-800 hover:bg-purple-800 text-gray-300 px-4 py-2 rounded-xl font-semibold text-center"
            >
              View Code
            </a>

            <a
              href={selectedProject.webapp}
              target="_blank"
              rel="noopener noreferrer"
              className="w-1/2 bg-purple-600 hover:bg-purple-800 text-white px-4 py-2 rounded-xl font-semibold text-center"
            >
              View Live
            </a>
          </div>

        </div>
      </div>
    </div>
  </div>
)}

    </section>
  );
};

export default Work;