
import React from "react";
const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Tailwind CSS",
  "Git",
  "GitHub",
  "Java",
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 overflow-hidden">

      {/* Background (same family as Home) */}
      <div className="absolute inset-0 bg-gradient-to-br
                      from-[#0f172a] via-[#1e1b4b] to-[#312e81]" />

      {/* Soft accent blobs */}
      <div className="absolute -top-24 left-1/4 w-96 h-96 bg-cyan-400/15 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-400/15 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <h2 className="text-center text-4xl md:text-5xl font-extrabold mb-14">
          <span className="bg-gradient-to-r from-cyan-300 via-pink-300 to-purple-300
                          bg-clip-text text-transparent">
            Skills & Technologies
          </span>
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {skills.map((skill) => (
            <div
              key={skill}
              className="group backdrop-blur-xl bg-white/10
                        border border-white/20 rounded-2xl p-6
                        text-center shadow-xl transition
                        hover:-translate-y-2 hover:shadow-2xl"
            >
              <p className="text-lg font-semibold text-white
                            group-hover:text-cyan-300 transition">
                {skill}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

