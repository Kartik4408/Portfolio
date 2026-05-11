import React from "react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-28 overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-gradient-to-br
                  from-[#0f172a] via-[#1e1b4b] to-[#312e81]"
      />

      {/* Accent blobs */}
      <div className="absolute -top-24 left-1/4 w-96 h-96 bg-cyan-400/15 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-400/15 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-14">
          <span className="bg-gradient-to-r from-cyan-300 via-pink-300 to-purple-300
                          bg-clip-text text-transparent">
            Connect With Me
          </span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {/* Email */}
          <a
            href="mailto:kartikkumar5767@gmail.com"
            className="group backdrop-blur-xl bg-white/10 border border-white/20
                      rounded-2xl p-8 shadow-xl transition
                      hover:-translate-y-2 hover:shadow-2xl"
          >
            <p className="text-xl font-semibold text-white
                          group-hover:text-cyan-300 transition">
              Email
            </p>
            <p className="mt-2 text-gray-300 text-sm">
              kartikkumar5767@gmail.com
            </p>
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com/in/kumarkartik20"
            target="_blank"
            rel="noopener noreferrer"
            className="group backdrop-blur-xl bg-white/10 border border-white/20
                      rounded-2xl p-8 shadow-xl transition
                      hover:-translate-y-2 hover:shadow-2xl"
          >
            <p className="text-xl font-semibold text-white
                          group-hover:text-cyan-300 transition">
              LinkedIn
            </p>
            <p className="mt-2 text-gray-300 text-sm">
              linkedin.com/in/kumarkartik20
            </p>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/Kartik4408"
            target="_blank"
            rel="noopener noreferrer"
            className="group backdrop-blur-xl bg-white/10 border border-white/20
                      rounded-2xl p-8 shadow-xl transition
                      hover:-translate-y-2 hover:shadow-2xl"
          >
            <p className="text-xl font-semibold text-white
                          group-hover:text-cyan-300 transition">
              GitHub
            </p>
            <p className="mt-2 text-gray-300 text-sm">
              github.com/Kartik4408
            </p>
          </a>
        </div>
      </div>
    </section>
  );
}


