import React from "react";
import { TypeAnimation } from "react-type-animation";
import Tilt from "react-parallax-tilt";
import profileImage from "../../assets/sai_photo_1.jpg";

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center pt-20 px-[7vw] md:px-[7vw] lg:px-[12vw] font-sans"
    >
      {/* Main Container */}
      <div className="flex flex-col-reverse md:flex-row items-center gap-12 w-full">

        {/* LEFT SIDE — TEXT */}
        <div className="md:w-1/2 text-center md:text-left">

          {/* Greeting */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2">
            Hi, I am
          </h1>

          {/* Name */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
            Sai Ganesh
          </h2>

          {/* Typing Role */}
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-6">
            <span className="text-white">I am a </span>

            <TypeAnimation
              sequence={[
                "Full-Stack Developer",
                2000,
                "ML Enthusiast",
                2000,
                "Problem Solver",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
              className="text-[#8245ec]"
            />
          </h3>

          {/* Description */}
          <p className="text-base sm:text-lg text-gray-400 mb-10 leading-relaxed">
            I am a motivated Computer Science undergraduate specializing in
            full-stack development using the MERN stack. Passionate about
            building scalable and responsive web applications, I also have a
            strong interest in Machine Learning and data-driven solutions. I
            continuously improve my problem-solving skills and expertise in
            Data Structures and Algorithms to grow as a software engineer.
          </p>

          {/* Resume Button */}
          <a
            href="https://drive.google.com/file/d/1rRxtLZoj0LrtT1TpNfbE5xoCif1Ukn67/view?usp=drivesdk"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-white py-3 px-8 rounded-full text-lg font-bold transition duration-300 transform hover:scale-105"
            style={{
              background: "linear-gradient(90deg, #8245ec, #a855f7)",
              boxShadow: "0 0 15px rgba(130,69,236,0.6)",
            }}
          >
            DOWNLOAD CV
          </a>
        </div>

        {/* RIGHT SIDE — IMAGE (NEAR TEXT, NOT EDGE) */}
        <div className="md:w-1/2 flex justify-center">

          <Tilt
            className="w-48 h-48 sm:w-64 sm:h-64 md:w-[24rem] md:h-[24rem] border-4 border-purple-700 rounded-full"
            tiltMaxAngleX={20}
            tiltMaxAngleY={20}
            perspective={1000}
            scale={1.05}
            transitionSpeed={1000}
            gyroscope={true}
          >
            <img
              src={profileImage}
              alt="Sai Ganesh"
              className="w-full h-full rounded-full object-cover drop-shadow-[0_10px_20px_rgba(130,69,236,0.5)]"
            />
          </Tilt>

        </div>
      </div>
    </section>
  );
};

export default About;
