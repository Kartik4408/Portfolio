import React from "react";

export default function About() {
    return (
        <section
            id="about"
            className="relative py-28 overflow-hidden"
        >
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#312e81]"></div>

            {/* Accent blobs */}
            <div className="absolute -top-24 left-1/4 w-96 h-96 bg-cyan-400/15 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-400/15 rounded-full blur-3xl"></div>

            {/* Content */}
            <div className="relative z-10 max-w-5xl mx-auto px-6">
                <h2 className="text-center text-4xl md:text-5xl font-extrabold mb-14">
                    <span className="bg-gradient-to-r from-cyan-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
                        About Me
                    </span>
                </h2>

                <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-8 md:p-10 shadow-2xl">
                    <p className="text-gray-200 text-lg leading-relaxed">
                        I’m <span className="font-semibold text-white">Kartik Kumar</span>, a
                        passionate Frontend Developer with a strong interest in building
                        modern, responsive, and user-friendly web applications. I enjoy
                        working with <span className="text-cyan-300">React</span> and{" "}
                        <span className="text-cyan-300">Tailwind CSS</span> to create clean
                        interfaces and smooth user experiences.
                    </p>

                    <p className="mt-6 text-gray-200 text-lg leading-relaxed">
                        I’m constantly learning new technologies, improving my problem-
                        solving skills, and refining my code quality. My goal is to grow as
                        a developer and contribute to real-world projects that make an
                        impact.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-4">
                        <span className="px-4 py-2 rounded-full bg-white/10 text-sm text-gray-200">
                            Frontend Development
                        </span>
                        <span className="px-4 py-2 rounded-full bg-white/10 text-sm text-gray-200">
                            React.js
                        </span>
                        <span className="px-4 py-2 rounded-full bg-white/10 text-sm text-gray-200">
                            Tailwind CSS
                        </span>
                        <span className="px-4 py-2 rounded-full bg-white/10 text-sm text-gray-200">
                            Responsive Design
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}
