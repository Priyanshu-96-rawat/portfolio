"use client";

import { motion } from "framer-motion";

const SkillCard = ({ name, icon, percentage, category, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="bg-[var(--card-bg)] border border-[var(--card-border)] p-6 rounded-xl hover:shadow-[0_0_15px_rgba(22,199,255,0.2)] hover:border-[var(--primary)] transition-all group"
        >
            <div className="flex items-center gap-4 mb-4">
                <div className="text-3xl text-[var(--text-muted)] group-hover:text-[var(--primary)] transition-colors">
                    {icon}
                </div>
                <div>
                    <h4 className="font-bold text-lg font-[family-name:var(--font-poppins)]">{name}</h4>
                    <span className="text-xs text-[var(--text-muted)] uppercase tracking-wider">{category}</span>
                </div>
            </div>

            <div className="flex justify-between text-sm mb-1 text-[var(--text-muted)]">
                <span>Proficiency</span>
                <span className="font-bold text-[var(--primary)]">{percentage}%</span>
            </div>

            <div className="h-2 w-full bg-[var(--nav-bg)] rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${percentage}%` }}
                    transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                    className="h-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] rounded-full"
                />
            </div>
        </motion.div>
    );
};

export default SkillCard;
