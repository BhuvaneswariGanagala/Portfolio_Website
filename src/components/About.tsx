import React from 'react';

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col justify-center items-center px-6 py-12 text-center"
      style={{ backgroundColor: '#FFFBDE', color: '#096B68' }}
    >
      <h2 className="text-4xl font-bold mb-6">About Me</h2>

      <p className="max-w-3xl text-lg leading-relaxed mb-6">
        Hello! I'm <span className="font-semibold text-[#129990]">Bhuvaneswari Ganagala</span>, a passionate full-stack developer skilled in the <span className="text-[#129990] font-semibold">MERN stack</span>. I'm currently pursuing my B.Tech in Computer Science & Engineering at Rajiv Gandhi University Of Knowledge Technologies with a <span className="font-semibold text-[#129990]">CGPA of 9.00</span>.
      </p>

      <p className="max-w-3xl text-lg leading-relaxed mb-4">
        I love building real-world web applications, and I've completed multiple self-learned trainings in <span className="text-[#129990] font-semibold">Tailwind CSS, Bootstrap, MERN stack</span>, and core web development. I take initiative, learn fast, and enjoy working in a team environment.
      </p>

      <ul className="text-left mt-6 max-w-xl text-base list-disc list-inside">
        <li>🏀 National-level basketball player</li>
        <li>💡 Finalist in college hackathon</li>
        <li>💻 Built full-stack projects independently</li>
        <li>🚀 Actively contributing on GitHub with various full-stack projects</li>
        <li>🔥 Strong interest in creating clean, responsive UIs</li>
      </ul>
    </section>
  );
};

export default About;
