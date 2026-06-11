"use client";

import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Calendar } from "lucide-react";

const TimelineItem = ({ title, organization, date, percentage, type = "education", description, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            className="flex gap-4 relative pb-12 last:pb-0"
        >
            {/* Thread Line */}
            <div className="absolute left-[20px] top-0 bottom-0 w-[2px] bg-[var(--card-border)] last:hidden" />

            {/* Icon */}
            <div className="relative z-10 w-10 h-10 flex-shrink-0 bg-[var(--card-bg)] border border-[var(--primary)] rounded-full flex items-center justify-center text-[var(--primary)] shadow-[0_0_10px_rgba(22,199,255,0.2)]">
                {type === "education" ? <GraduationCap size={20} /> : <Briefcase size={20} />}
            </div>

            {/* Content Card */}
            <div className="flex-grow p-6 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl hover:border-[var(--primary)] transition-colors group">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-2">
                    <div>
                        <h3 className="text-xl font-bold font-[family-name:var(--font-poppins)] text-[var(--foreground)] group-hover:text-[var(--primary)] transition-colors">
                            {title}
                        </h3>
                        <p className="text-[var(--text-muted)] font-medium">{organization}</p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[var(--text-muted)] bg-[var(--nav-bg)] px-3 py-1 rounded-full border border-[var(--card-border)] w-fit">
                        <Calendar size={14} />
                        <span>{date}</span>
                    </div>
                </div>

                {percentage && (
                    <div className="mt-2 mb-3">
                        <div className="flex justify-between text-sm mb-1 text-[var(--text-muted)]">
                            <span>Score</span>
                            <span className="text-[var(--primary)] font-bold">{percentage}</span>
                        </div>
                        <div className="h-2 w-full bg-[var(--nav-bg)] rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: percentage }}
                                transition={{ duration: 1, delay: 0.5 }}
                                className="h-full bg-[var(--primary)] rounded-full"
                            />
                        </div>
                    </div>
                )}

                {description && (
                    <p className="text-[var(--text-muted)] text-sm leading-relaxed mt-2">
                        {description}
                    </p>
                )}
            </div>
        </motion.div>
    );
};

export default TimelineItem;
