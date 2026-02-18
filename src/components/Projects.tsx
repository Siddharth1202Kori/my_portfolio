"use client";

import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaFileAlt } from "react-icons/fa";
// SiSubstack might not be available in all versions, using a text icon or generic if needed, 
// but let's try to stick to Fa icons or text if unsure. 
// Actually, simple SVGs or text are safer if I'm not sure about the exact icon export.
// I'll use FaNewspaper for Substack as a fallback if SiSubstack isn't standard in the installed version.
import { FaNewspaper } from "react-icons/fa";

const links = [
    {
        title: "Resume",
        description: "View my CV",
        href: "https://drive.google.com/file/d/1B5UWCUUbfsKvdy4Drag2jOZxPexX-d9L/view?usp=sharing",
        icon: FaFileAlt,
        color: "from-blue-500 to-cyan-500",
    },
    {
        title: "GitHub",
        description: "Code & Contributions",
        href: "https://github.com/Siddharth1202Kori",
        icon: FaGithub,
        color: "from-gray-700 to-black",
    },
    {
        title: "LinkedIn",
        description: "Professional Network",
        href: "https://www.linkedin.com/in/siddharth-k-g-kori-65133a175/",
        icon: FaLinkedin,
        color: "from-blue-600 to-blue-800",
    },
    {
        title: "Substack",
        description: "Thoughts & Writing",
        href: "https://substack.com/@siddharthkori?r=49mh9f&utm_medium=ios&utm_source=profile&shareImageVariant=blur",
        icon: FaNewspaper,
        color: "from-orange-500 to-red-500",
    },
];

export default function Projects() {
    return (
        <div className="relative z-20 bg-[#121212] py-32 px-4 md:px-12 min-h-screen flex items-center">
            <div className="max-w-7xl mx-auto w-full">
                <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center tracking-tight">Connect</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {links.map((link, index) => (
                        <motion.a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            key={index}
                            className="group relative p-8 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all hover:scale-105"
                        >
                            <div className={`absolute inset-0 bg-gradient-to-br ${link.color} opacity-0 group-hover:opacity-10 transition-opacity rounded-2xl`} />

                            <div className="flex flex-col items-center text-center space-y-4">
                                <div className="p-4 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors">
                                    <link.icon className="w-8 h-8 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold">{link.title}</h3>
                                    <p className="text-sm text-gray-400 mt-1">{link.description}</p>
                                </div>
                            </div>
                        </motion.a>
                    ))}
                </div>
            </div>
        </div>
    );
}
