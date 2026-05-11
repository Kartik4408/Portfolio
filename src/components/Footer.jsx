import React from "react";
export default function Footer() {
  return (
    <footer className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br
                      from-[#0f172a] via-[#1e1b4b] to-[#312e81]" />

      {/* Accent blobs */}
      <div className="absolute -top-24 left-1/3 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-pink-400/10 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-10 text-center">
        <h3 className="text-xl font-bold text-white">
          Kartik Kumar
        </h3>

        <p className="mt-2 text-gray-300">
          Frontend Developer • React • Tailwind CSS
        </p>

        <div className="mt-6 flex justify-center gap-6 text-gray-300">
          <a href="#" className="hover:text-cyan-300 transition">
            GitHub
          </a>
          <a href="#" className="hover:text-cyan-300 transition">
            LinkedIn
          </a>
          <a href="#" className="hover:text-cyan-300 transition">
            Email
          </a>
        </div>

        <p className="mt-8 text-sm text-gray-400">
          © {new Date().getFullYear()} Kartik Kumar. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
