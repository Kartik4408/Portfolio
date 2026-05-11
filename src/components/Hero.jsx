import React from "react";

import profile from "../assets/photo.jpeg";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-16 flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#312e81]"></div>

      {/* Accent blobs */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-cyan-400/15 rounded-full blur-3xl"></div>
      <div className="absolute top-1/3 -right-24 w-96 h-96 bg-pink-400/15 rounded-full blur-3xl"></div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-10 text-center shadow-2xl">

          {/* Fixed Photo */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              {/* Soft glow */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-300 via-pink-300 to-purple-300 blur-2xl opacity-60"></div>

              <img
                src={profile}
                alt="Kartik Kumar"
                className="relative w-40 h-40 md:w-48 md:h-48 rounded-full object-cover border-4 border-white/30 shadow-2xl"
              />
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold text-white">
            Hi, I’m{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
              Kartik Kumar
            </span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-gray-200">
            Frontend Developer crafting modern, fast, and responsive web
            experiences using React & Tailwind CSS.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#projects"
              className="px-8 py-3 rounded-xl font-semibold bg-white text-indigo-700 hover:bg-gray-100 transition"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-8 py-3 rounded-xl font-semibold border border-white/40 text-white hover:bg-white/10 transition"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
