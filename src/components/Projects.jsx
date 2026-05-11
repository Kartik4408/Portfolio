import React from "react";
const projects = [
    {
        title: "Portfolio Website",
        description:
            "A modern personal portfolio built with React and Tailwind CSS, fully responsive and performance optimized.",
        tech: ["React", "Tailwind", "Vite"],
        link: "#",
    },
    {
        title: "TGDrive - Unlimited Cloud Storage",
        description:
            "A modern, secure cloud storage solution leveraging Telegram's infrastructure for unlimited file storage with end-to-end encryption. Features phone-based authentication, streaming uploads up to 50GB, real-time progress tracking, and cross-platform support including native mobile app.",
        tech: ["React", "Node.js", "Supabase", "Telegram API", "Capacitor", "Firebase"],
        link: "https://tgdrive.app",
    },
    {
        title: "Travel & Tourism Website",
        description:
            "Travel & Tourism page designed with modern UI principles and smooth interactions.",
        tech: ["HTML", "CSS", "JavaScript"],
        link: "https://tan-jackelyn-36.tiiny.site",
    },
    {
        title: "KAI - Human-Like AI Assistant",
        description:
            "A truly advanced AI assistant with natural human-like conversation, voice control, and powerful system automation. Features hands-free activation, emotional responses, system monitoring, music control, app launching, and a futuristic JARVIS-inspired holographic interface.",
        tech: ["Python", "Flask", "JavaScript", "Web Speech API", "OpenAI GPT-3.5", "Windows API"],
        link: "https://github.com/Kartik4408/kai.git",
    },
];

export default function Projects() {
    return (
        <section id="projects" className="relative py-28 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#312e81]" />

            {/* Accent blobs */}
            <div className="absolute -top-24 left-1/4 w-96 h-96 bg-cyan-400/15 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-400/15 rounded-full blur-3xl" />

            {/* Content */}
            <div className="relative z-10 max-w-6xl mx-auto px-6">
                <h2 className="text-center text-4xl md:text-5xl font-extrabold mb-14">
                    <span className="bg-gradient-to-r from-cyan-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
                        Projects
                    </span>
                </h2>

                <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
                    {projects.map((project) => (
                        <div
                            key={project.title}
                            className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 shadow-xl
                        transition hover:-translate-y-2 hover:shadow-2xl"
                        >
                            <h3 className="text-xl font-bold text-white mb-3">
                                {project.title}
                            </h3>

                            <p className="text-gray-300 text-sm mb-4">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-5">
                                {project.tech.map((tech) => (
                                    <span
                                        key={tech}
                                        className="text-xs px-3 py-1 rounded-full bg-white/10 text-gray-200"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block text-cyan-300 hover:text-cyan-200 transition font-medium"
                            >
                                View Project →
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
