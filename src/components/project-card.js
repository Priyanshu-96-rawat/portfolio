"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Eye } from "lucide-react";

const ProjectCard = ({ project, onClick }) => {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            whileHover={{ y: -10 }}
            className="group relative bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl overflow-hidden shadow-[0_5px_15px_rgba(0,0,0,0.1)] hover:shadow-[0_10px_30px_rgba(22,199,255,0.15)] transition-shadow"
            onClick={() => onClick(project)}
        >
            {/* Image Placeholder */}
            <div className="h-48 bg-[var(--nav-bg)] relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] opacity-10 group-hover:opacity-20 transition-opacity" />
                <Eye className="text-[var(--text-muted)] w-12 h-12 opacity-50 group-hover:scale-110 transition-transform" />

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                    <span className="text-white font-medium border border-white px-4 py-2 rounded-full hover:bg-white hover:text-black transition-colors">
                        View Details
                    </span>
                </div>
            </div>

            <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold font-[family-name:var(--font-poppins)] text-[var(--foreground)] group-hover:text-[var(--primary)] transition-colors">
                        {project.title}
                    </h3>
                    <div className="flex gap-2">
                        {project.github && (
                            <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-[var(--text-muted)] hover:text-[var(--primary)]" onClick={(e) => e.stopPropagation()}>
                                <Github size={18} />
                            </a>
                        )}
                        {project.demo && (
                            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-[var(--text-muted)] hover:text-[var(--primary)]" onClick={(e) => e.stopPropagation()}>
                                <ExternalLink size={18} />
                            </a>
                        )}
                    </div>
                </div>

                <p className="text-[var(--text-muted)] text-sm mb-4 line-clamp-2">
                    {project.shortDescription}
                </p>

                <div className="flex flex-wrap gap-2">
                    {project.tech.slice(0, 3).map((t, i) => (
                        <span key={i} className="text-xs bg-[var(--nav-bg)] border border-[var(--card-border)] px-2 py-1 rounded text-[var(--text-muted)]">
                            {t}
                        </span>
                    ))}
                    {project.tech.length > 3 && (
                        <span className="text-xs text-[var(--text-muted)] px-1">+{project.tech.length - 3}</span>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

export default ProjectCard;
