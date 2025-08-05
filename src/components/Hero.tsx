

import React from "react";
import profileImage from "../assets/images/profile.jpeg"; // updated path

const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="bg-[#FFFBDE] flex flex-col md:flex-row items-center justify-center text-center md:text-left px-6 py-20 gap-10"
    >
      {/* Profile Image */}
      <img
        src={profileImage}
        alt="Bhuvaneswari Ganagala"
        className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover shadow-lg border-4 border-[#90D1CA]"
      />

      {/* Text Content */}
      <div>
        <h1 className="text-4xl md:text-5xl font-bold text-[#096B68] mb-4">
          Hi, I'm Bhuvaneswari 👋
        </h1>
        <p className="text-xl text-[#129990] mb-6 max-w-xl">
          A passionate full-stack developer skilled in the MERN stack. I love building useful, real-world web apps that solve problems and help people.
        </p>
        <a
          href="#projects"
          className="inline-block bg-[#129990] text-white px-6 py-3 rounded-lg hover:bg-[#096B68] transition duration-300"
        >
          View Projects
        </a>
      </div>
    </section>
  );
};

export default Hero;
