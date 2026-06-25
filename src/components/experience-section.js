"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const timeline = [
    {
        year: "2026",
        title: "B.Tech Graduation",
        org: "R.R. Institute of Modern Technology",
        desc: "Final year student in Electronics & Communication Engineering. Specializing in Embedded Systems and IoT architecture.",
        type: "academic",
        icon: "🎓",
    },
    {
        year: "2025 — 2026",
        title: "Smart Autonomous Shopping Cart",
        org: "Autonomous Systems Project",
        desc: "Prototyped a self-following Arduino UNO cart using 3 ultrasonic sensors with proportional speed control and built RFID billing.",
        type: "project",
        icon: "🛒",
    },
    {
        year: "2025 — 2026",
        title: "Smart Shoes for Visually Impaired",
        org: "IoT Capstone Project",
        desc: "Designed and prototyped IoT-enabled shoes using ESP32, HC-SR04, and MPU6050 for fall detection and obstacle guidance.",
        type: "project",
        icon: "👟",
    },
    {
        year: "2025",
        title: "Smart Parking System",
        org: "Embedded Project",
        desc: "Built an ESP32 automated parking gate utilizing IR sensors and a servo motor, exposing availability via a JSON API.",
        type: "project",
        icon: "🅿️",
    },
    {
        year: "2024",
        title: "IoT Health Monitoring System",
        org: "IoT Academic Project",
        desc: "Built a remote patient vitals dashboard collecting heart rate, SpO2, and body temperature using Firebase cloud.",
        type: "project",
        icon: "❤️",
    },
    {
        year: "2023",
        title: "Smart Notice Board",
        org: "Embedded Project",
        desc: "Developed a Bluetooth-controlled LED matrix display with Arduino and an Android companion app.",
        type: "project",
        icon: "📋",
    },
    {
        year: "2022",
        title: "Started B.Tech in ECE",
        org: "R.R. Institute of Modern Technology",
        desc: "Began formal education in ECE. Joined Robotics Club and started experimenting with microcontrollers.",
        type: "academic",
        icon: "🚀",
    },
];

const accentColors = [
    "var(--accent)",
    "var(--pink)",
    "var(--tertiary)",
    "var(--gold)",
    "var(--accent)",
    "var(--pink)",
    "var(--tertiary)",
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.12, delayChildren: 0.3 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.96 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { type: "spring", stiffness: 100, damping: 15 },
    },
};

export default function ExperienceSection() {
    const [hoveredIdx, setHoveredIdx] = useState(null);
    return (
        <section id="experience" style={{ paddingTop: "100px", paddingBottom: "100px", position: "relative" }}>
            {/* Decorative circuit pattern */}
            <div style={{
                position: "absolute",
                top: "10%",
                right: "-3%",
                width: "300px",
                height: "300px",
                opacity: 0.03,
                pointerEvents: "none",
                zIndex: 0,
                transform: "rotate(25deg)",
            }}>
                <Image
                    src="/images/circuit-pattern.png"
                    alt=""
                    fill
                    style={{ objectFit: "contain" }}
                    sizes="300px"
                />
            </div>
            <div className="container" style={{ position: "relative", zIndex: 1 }}>
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                    <div className="section-label">Journey</div>
                    <h2 className="section-title">
                        Experience &<br />Timeline.
                    </h2>
                    <p className="section-subtitle">
                        A chronological look at my academic path and hands-on projects in IoT & Embedded Systems.
                    </p>
                </motion.div>

                {/* Timeline */}
                <div
                    className="timeline-container"
                >
                    {/* Animated Vertical Line */}
                    <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: "100%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
                        className="timeline-line"
                        style={{
                            background: "linear-gradient(to bottom, var(--accent), var(--pink), var(--tertiary))",
                        }}
                    />

                    {timeline.map((item, i) => {
                        const color = accentColors[i % accentColors.length];
                        return (
                            <motion.div
                                key={i}
                                variants={itemVariants}
                                style={{
                                    position: "relative",
                                    marginBottom: i < timeline.length - 1 ? "32px" : "0",
                                }}
                            >
                                {/* Glowing Dot on Timeline */}
                                <motion.div
                                    initial={{ scale: 0 }}
                                    whileInView={{ scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.08, type: "spring", stiffness: 400, damping: 15 }}
                                    className="timeline-dot"
                                    style={{
                                        background: color,
                                        boxShadow: `0 0 12px ${color}, 0 0 24px ${color}30`,
                                    }}
                                />

                                {/* Card */}
                                <motion.div
                                    whileHover={{
                                        y: -6,
                                    }}
                                    onMouseEnter={() => setHoveredIdx(i)}
                                    onMouseLeave={() => setHoveredIdx(null)}
                                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                    className="experience-card"
                                    style={{
                                        borderColor: hoveredIdx === i ? color : "var(--border)",
                                        boxShadow: hoveredIdx === i ? "0 20px 50px rgba(17, 16, 41, 0.08)" : "0 4px 20px rgba(17, 16, 41, 0.03)",
                                    }}
                                >
                                    {/* Top Row: Year + Type Tag */}
                                    <div style={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                        marginBottom: "16px",
                                        flexWrap: "wrap",
                                        gap: "12px",
                                    }}>
                                        <span style={{
                                            fontFamily: "var(--font-mono)",
                                            fontSize: "0.75rem",
                                            letterSpacing: "0.08em",
                                            color: color,
                                            fontWeight: 600,
                                        }}>{item.year}</span>

                                        <span style={{
                                            padding: "4px 14px",
                                            borderRadius: "20px",
                                            fontSize: "0.65rem",
                                            fontFamily: "var(--font-mono)",
                                            textTransform: "uppercase",
                                            letterSpacing: "0.08em",
                                            fontWeight: 600,
                                            background: item.type === "academic"
                                                ? "rgba(76, 64, 247, 0.08)"
                                                : "rgba(0, 191, 166, 0.08)",
                                            color: item.type === "academic"
                                                ? "var(--accent)"
                                                : "var(--tertiary)",
                                            border: `1px solid ${item.type === "academic"
                                                ? "rgba(76, 64, 247, 0.15)"
                                                : "rgba(0, 191, 166, 0.15)"}`,
                                        }}>{item.type}</span>
                                    </div>

                                    {/* Title */}
                                    <h3 style={{
                                        fontFamily: "var(--font-display)",
                                        fontSize: "1.35rem",
                                        fontWeight: 700,
                                        color: "var(--text-primary)",
                                        marginBottom: "6px",
                                        lineHeight: 1.3,
                                    }}>{item.title}</h3>

                                    {/* Organization */}
                                    <p style={{
                                        fontSize: "0.85rem",
                                        color: "var(--text-tertiary)",
                                        marginBottom: "12px",
                                        fontWeight: 500,
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "8px",
                                    }}>
                                        <span style={{ fontSize: "1rem" }}>{item.icon}</span>
                                        {item.org}
                                    </p>

                                    {/* Description */}
                                    <p style={{
                                        fontSize: "0.92rem",
                                        color: "var(--text-secondary)",
                                        lineHeight: 1.7,
                                        fontWeight: 400,
                                    }}>{item.desc}</p>
                                </motion.div>
                            </motion.div>
                        );
                    })}
                </div>

                <style jsx>{`
                    .timeline-container {
                        position: relative;
                        padding-left: 48px;
                        margin-top: 60px;
                    }
                    .timeline-line {
                        position: absolute;
                        left: 19px;
                        top: 0;
                        width: 2px;
                        border-radius: 2px;
                    }
                    .timeline-dot {
                        position: absolute;
                        left: -34px;
                        top: 28px;
                        width: 12px;
                        height: 12px;
                        border-radius: 50%;
                        border: 2px solid var(--bg-primary);
                        z-index: 2;
                    }
                    .experience-card {
                        background: var(--bg-secondary);
                        border: 1px solid var(--border);
                        border-radius: 16px;
                        padding: 28px 32px;
                        cursor: default;
                        transition: border-color 0.3s ease, box-shadow 0.3s ease;
                    }

                    @media (max-width: 768px) {
                        .timeline-container {
                            padding-left: 32px;
                        }
                        .timeline-line {
                            left: 14px;
                        }
                        .timeline-dot {
                            left: -22px;
                            top: 24px;
                            width: 10px;
                            height: 10px;
                        }
                        .experience-card {
                            padding: 20px 24px;
                        }
                    }

                    @media (max-width: 480px) {
                        .timeline-container {
                            padding-left: 20px;
                        }
                        .timeline-line {
                            left: 9px;
                        }
                        .timeline-dot {
                            left: -14px;
                            top: 20px;
                            width: 8px;
                            height: 8px;
                        }
                        .experience-card {
                            padding: 16px 18px;
                        }
                    }
                `}</style>
            </div>
        </section>
    );
}
