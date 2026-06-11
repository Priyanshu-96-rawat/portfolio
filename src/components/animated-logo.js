"use client";

import { motion } from "framer-motion";

const AnimatedLogo = () => {
    const pathVariants = {
        hidden: { pathLength: 0, opacity: 0 },
        visible: {
            pathLength: 1,
            opacity: 1,
            transition: {
                duration: 2,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "reverse",
                repeatDelay: 1
            }
        }
    };

    return (
        <motion.div
            className="relative w-48 h-48 md:w-64 md:h-64 flex items-center justify-center"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
        >
            <div className="absolute inset-0 bg-white opacity-[0.02] blur-3xl rounded-full" />
            <svg
                viewBox="0 0 200 200"
                className="w-full h-full"
            >
                {/* Circuit Board Outer Ring */}
                <motion.circle
                    cx="100"
                    cy="100"
                    r="90"
                    fill="none"
                    stroke="var(--text-secondary)"
                    strokeWidth="1.5"
                    strokeDasharray="8 8"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    opacity="0.2"
                />

                {/* Inner Ring Reverse */}
                <motion.circle
                    cx="100"
                    cy="100"
                    r="75"
                    fill="none"
                    stroke="var(--text-secondary)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    opacity="0.15"
                />

                {/* Letters P and R joined like a circuit path */}
                <motion.path
                    d="M 60 140 L 60 60 L 100 60 C 120 60 120 100 100 100 L 60 100"
                    fill="none"
                    stroke="var(--text-primary)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    variants={pathVariants}
                    initial="hidden"
                    animate="visible"
                />
                <motion.path
                    d="M 100 100 L 130 140"
                    fill="none"
                    stroke="var(--text-primary)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    variants={pathVariants}
                    initial="hidden"
                    animate="visible"
                />

                {/* Circuit Nodes */}
                <circle cx="60" cy="60" r="4.5" fill="var(--text-primary)" />
                <circle cx="60" cy="140" r="4.5" fill="var(--text-primary)" />
                <circle cx="130" cy="140" r="4.5" fill="var(--text-primary)" />

            </svg>
        </motion.div>
    );
};

export default AnimatedLogo;
