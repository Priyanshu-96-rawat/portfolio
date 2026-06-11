"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const certifications = [
    { title: "Internet of Things (IoT)", org: "NPTEL", year: "2024", color: "var(--accent)" },
    { title: "Embedded Systems Basics", org: "Coursera", year: "2024", color: "var(--tertiary)" },
    { title: "PCB Design (KiCad)", org: "Udemy", year: "2023", color: "var(--pink)" },
    { title: "Python for Data Science", org: "NPTEL", year: "2023", color: "var(--gold)" },
    { title: "Arduino Workshop", org: "Robocon Club", year: "2022", color: "var(--accent)" },
];

const achievements = [
    { text: "Top 15% in NPTEL IoT certification exam", icon: "🏆" },
    { text: "Active member of University Robotics club", icon: "🤖" },
    { text: "Presented IoT project at national-level tech symposium", icon: "🎤" },
    { text: "Built and deployed 3 IoT prototypes for real-world use cases", icon: "⚡" },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 25, scale: 0.97 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { type: "spring", stiffness: 120, damping: 15 },
    },
};

export default function CertificationsSection() {
    const [hoveredCertIdx, setHoveredCertIdx] = useState(null);
    const [hoveredAchieveIdx, setHoveredAchieveIdx] = useState(null);
    return (
        <section id="certifications" style={{ paddingTop: "100px", paddingBottom: "100px", position: "relative" }}>
            <div className="container" style={{ position: "relative", zIndex: 1 }}>
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                    <div className="section-label">Credentials</div>
                    <h2 className="section-title">
                        Certifications &<br />Achievements<span style={{ color: "var(--accent)" }}>.</span>
                    </h2>
                    <p className="section-subtitle">
                        Academic and industry recognitions in IoT, embedded systems, and software engineering.
                    </p>
                </motion.div>

                {/* Certifications Cards Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                        gap: "24px",
                        marginTop: "60px",
                    }}
                    className="certs-grid"
                >
                    {certifications.map((cert, i) => (
                        <motion.div
                            key={i}
                            variants={itemVariants}
                            whileHover={{
                                y: -8,
                            }}
                            onMouseEnter={() => setHoveredCertIdx(i)}
                            onMouseLeave={() => setHoveredCertIdx(null)}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            style={{
                                padding: "28px 32px",
                                background: "var(--bg-secondary)",
                                border: "1px solid var(--border)",
                                borderColor: hoveredCertIdx === i ? cert.color : "var(--border)",
                                borderRadius: "16px",
                                boxShadow: hoveredCertIdx === i ? "0 20px 50px rgba(17, 16, 41, 0.08)" : "0 4px 20px rgba(17, 16, 41, 0.03)",
                                cursor: "default",
                                display: "flex",
                                flexDirection: "column",
                                gap: "16px",
                                position: "relative",
                                overflow: "hidden",
                                transition: "border-color 0.3s ease, box-shadow 0.3s ease",
                            }}
                        >
                            {/* Top accent bar */}
                            <div style={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                right: 0,
                                height: "3px",
                                background: cert.color,
                                opacity: 0.6,
                            }} />

                            {/* Header Row */}
                            <div style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "flex-start",
                                gap: "16px",
                            }}>
                                <div style={{ flex: 1 }}>
                                    <h3 style={{
                                        fontFamily: "var(--font-display)",
                                        fontSize: "1.15rem",
                                        fontWeight: 700,
                                        color: "var(--text-primary)",
                                        marginBottom: "6px",
                                        lineHeight: 1.3,
                                    }}>{cert.title}</h3>
                                    <p style={{
                                        fontSize: "0.85rem",
                                        color: "var(--text-tertiary)",
                                        fontFamily: "var(--font-mono)",
                                        fontWeight: 500,
                                    }}>{cert.org}</p>
                                </div>

                                <span style={{
                                    fontFamily: "var(--font-mono)",
                                    fontSize: "0.7rem",
                                    color: cert.color,
                                    border: `1px solid ${cert.color}25`,
                                    background: `${cert.color}08`,
                                    padding: "6px 14px",
                                    borderRadius: "20px",
                                    fontWeight: 600,
                                    whiteSpace: "nowrap",
                                    letterSpacing: "0.04em",
                                }}>{cert.year}</span>
                            </div>

                            {/* Color indicator dot */}
                            <div style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "8px",
                            }}>
                                <div style={{
                                    width: "6px",
                                    height: "6px",
                                    borderRadius: "50%",
                                    background: cert.color,
                                    boxShadow: `0 0 8px ${cert.color}40`,
                                }} />
                                <span style={{
                                    fontSize: "0.75rem",
                                    color: "var(--text-tertiary)",
                                    fontWeight: 400,
                                }}>Verified Credential</span>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Achievements Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    style={{ marginTop: "100px" }}
                >
                    <h3 style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.75rem",
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                        color: "var(--text-primary)",
                        marginBottom: "40px",
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                    }}>
                        <span style={{
                            display: "block",
                            width: "32px",
                            height: "2px",
                            background: "var(--accent)",
                            borderRadius: "2px",
                        }} />
                        Key Achievements
                    </h3>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-80px" }}
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                            gap: "20px",
                        }}
                        className="achievements-grid"
                    >
                        {achievements.map((item, i) => (
                            <motion.div
                                key={i}
                                variants={itemVariants}
                                whileHover={{
                                    y: -5,
                                }}
                                onMouseEnter={() => setHoveredAchieveIdx(i)}
                                onMouseLeave={() => setHoveredAchieveIdx(null)}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                style={{
                                    padding: "24px 28px",
                                    background: "var(--bg-secondary)",
                                    border: "1px solid var(--border)",
                                    borderColor: hoveredAchieveIdx === i ? "var(--accent)" : "var(--border)",
                                    borderRadius: "14px",
                                    display: "flex",
                                    alignItems: "flex-start",
                                    gap: "16px",
                                    fontSize: "0.92rem",
                                    color: "var(--text-secondary)",
                                    lineHeight: 1.7,
                                    cursor: "default",
                                    boxShadow: hoveredAchieveIdx === i ? "0 16px 40px rgba(17, 16, 41, 0.06)" : "0 4px 15px rgba(17, 16, 41, 0.02)",
                                    transition: "border-color 0.3s ease, box-shadow 0.3s ease",
                                }}
                            >
                                <span style={{
                                    fontSize: "1.3rem",
                                    flexShrink: 0,
                                    marginTop: "2px",
                                }}>
                                    {item.icon}
                                </span>
                                <span style={{ fontWeight: 400 }}>{item.text}</span>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>

            <style jsx>{`
                @media (max-width: 768px) {
                    .achievements-grid, .certs-grid {
                        grid-template-columns: 1fr !important;
                    }
                }
            `}</style>
        </section>
    );
}
