"use client";

import { motion } from "framer-motion";
import { X, CheckCircle } from "lucide-react";

const ProjectModal = ({ project, onClose }) => {
    if (!project) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                onClick={onClose}
            />

            <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                className="relative bg-[var(--card-bg)] border border-[var(--card-border)] w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl p-6 md:p-8 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 rounded-full hover:bg-[var(--nav-bg)] text-[var(--text-muted)] hover:text-white transition-colors"
                >
                    <X size={24} />
                </button>

                <h2 className="text-3xl font-bold font-[family-name:var(--font-poppins)] mb-2 text-gradient">
                    {project.title}
                </h2>

                <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((t, i) => (
                        <span key={i} className="text-sm bg-[var(--primary)]/10 text-[var(--primary)] border border-[var(--primary)]/20 px-3 py-1 rounded-full">
                            {t}
                        </span>
                    ))}
                </div>

                <div className="space-y-6">
                    <div>
                        <h4 className="text-lg font-semibold text-[var(--foreground)] mb-2">Description</h4>
                        <p className="text-[var(--text-muted)] leading-relaxed">
                            {project.fullDescription || project.shortDescription}
                        </p>
                    </div>

                    {project.metrics && (
                        <div>
                            <h4 className="text-lg font-semibold text-[var(--foreground)] mb-2">Key Metrics</h4>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {project.metrics.map((m, i) => (
                                    <li key={i} className="flex items-start gap-2 text-[var(--text-muted)]">
                                        <CheckCircle className="text-[var(--primary)] w-5 h-5 flex-shrink-0 mt-0.5" />
                                        <span>{m}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <div className="pt-4 flex gap-4">
                        {project.github && (
                            <a href={project.github} target="_blank" rel="noopener noreferrer" className="bg-[var(--card-bg)] border border-[var(--card-border)] text-white px-6 py-2 rounded-lg hover:bg-[var(--primary)] hover:border-[var(--primary)] transition-all">
                                View Code
                            </a>
                        )}
                        {project.demo && (
                            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="bg-[var(--primary)] text-white px-6 py-2 rounded-lg hover:bg-[var(--secondary)] transition-all">
                                Live Demo
                            </a>
                        )}
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default ProjectModal;
