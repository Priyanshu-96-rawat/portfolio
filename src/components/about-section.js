"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const educationData = [
    {
        title: "B.Tech in ECE",
        org: "R.R. Institute of Modern Technology",
        date: "2022 — 2026",
        score: "78.17%",
        desc: "Specializing in Embedded Systems and IoT. Active member of the Robotics Club.",
        color: "#ffffff",
    },
    {
        title: "12th Grade",
        org: "Cosmopolitan Inter College",
        date: "2022",
        score: "63%",
        desc: "Focus on Physics, Chemistry, and Mathematics.",
        color: "#a0a0a0",
    },
    {
        title: "10th Grade",
        org: "Cosmopolitan Inter College",
        date: "2020",
        score: "82%",
        desc: "Achieved distinction in Science and Mathematics.",
        color: "#888888",
    },
];

const interests = [
    { icon: "⚡", label: "IoT Solutions", color: "var(--accent)", shadow: "rgba(0, 240, 255, 0.2)" },
    { icon: "🔧", label: "Embedded Systems", color: "var(--secondary)", shadow: "rgba(157, 0, 255, 0.2)" },
    { icon: "💻", label: "Hardware Design", color: "var(--tertiary)", shadow: "rgba(0, 255, 170, 0.2)" },
    { icon: "🤖", label: "Machine Learning", color: "var(--pink)", shadow: "rgba(255, 0, 127, 0.2)" },
];

const fadeUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
};

export default function AboutSection() {
    const [hoveredInterestIdx, setHoveredInterestIdx] = useState(null);
    const [hoveredEduIdx, setHoveredEduIdx] = useState(null);
    return (
        <section id="about" style={{ paddingTop: "100px", paddingBottom: "100px", position: "relative" }}>
            {/* Background Grid Pattern */}
            <div className="grid-bg" />

            {/* Decorative circuit pattern overlay */}
            <div style={{
                position: "absolute",
                top: "5%",
                right: "-5%",
                width: "400px",
                height: "400px",
                opacity: 0.04,
                pointerEvents: "none",
                zIndex: 0,
                transform: "rotate(15deg)",
            }}>
                <Image
                    src="/images/circuit-pattern.png"
                    alt=""
                    fill
                    style={{ objectFit: "contain" }}
                    sizes="400px"
                />
            </div>

            <div className="container" style={{ position: "relative", zIndex: 1 }}>
                {/* Header */}
                <motion.div {...fadeUp} transition={{ duration: 0.6 }}>
                    <div className="section-label">About Me</div>
                    <h2 className="section-title">
                        Bridging Hardware<br />& Software.
                    </h2>
                </motion.div>

                {/* Profile Photo Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                        display: "flex",
                        justifyContent: "center",
                        marginTop: "40px",
                        marginBottom: "20px",
                    }}
                >
                    <div style={{
                        position: "relative",
                        width: "180px",
                        height: "180px",
                        borderRadius: "24px",
                        overflow: "hidden",
                        border: "3px solid var(--border)",
                        boxShadow: "0 20px 50px rgba(17, 16, 41, 0.08), 0 0 0 6px rgba(76, 64, 247, 0.06)",
                    }}>
                        <Image
                            src="/images/profile/priyanshu.jpg"
                            alt="Priyanshu"
                            fill
                            style={{ objectFit: "cover" }}
                            sizes="180px"
                        />
                        {/* Accent corner decorations */}
                        <div style={{
                            position: "absolute",
                            bottom: 0,
                            left: 0,
                            right: 0,
                            height: "40%",
                            background: "linear-gradient(to top, rgba(76, 64, 247, 0.15), transparent)",
                            pointerEvents: "none",
                        }} />
                    </div>
                </motion.div>

                {/* Bio Grid */}
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "80px",
                    marginTop: "60px",
                    alignItems: "start",
                }} className="about-grid">
                    <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.2 }}>
                        <p style={{
                            fontSize: "1.05rem",
                            color: "var(--text-secondary)",
                            lineHeight: 1.8,
                            fontWeight: 300,
                            marginBottom: "24px",
                        }}>
                            I'm <strong style={{ color: "var(--text-primary)", fontWeight: 600 }}>Priyanshu</strong>, a passionate
                            Electronics & Communication Engineering student based in Lucknow. My journey began with a curiosity
                            about how devices communicate—which led me into the world of
                            <strong style={{ color: "var(--text-primary)", fontWeight: 600 }}> Internet of Things</strong> and
                            <strong style={{ color: "var(--text-primary)", fontWeight: 600 }}> Embedded Systems</strong>.
                        </p>
                        <p style={{
                            fontSize: "1.05rem",
                            color: "var(--text-secondary)",
                            lineHeight: 1.8,
                            fontWeight: 300,
                        }}>
                            I love building end-to-end solutions—from PCB design, to programming
                            microcontrollers, to visualizing data on the cloud. I'm constantly exploring
                            AI/ML to make my hardware projects smarter.
                        </p>

                        {/* Interest Tags */}
                        <div style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "12px",
                            marginTop: "40px",
                        }}>
                            {interests.map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 15, scale: 0.95 }}
                                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ type: "spring", stiffness: 300, damping: 20, delay: i * 0.08 }}
                                    whileHover={{ scale: 1.05, y: -3 }}
                                    onMouseEnter={() => setHoveredInterestIdx(i)}
                                    onMouseLeave={() => setHoveredInterestIdx(null)}
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "8px",
                                        cursor: "default",
                                        fontWeight: 600,
                                        borderRadius: "8px",
                                        padding: "10px 20px",
                                        border: "1px solid var(--border)",
                                        borderColor: hoveredInterestIdx === i ? item.color : "var(--border)",
                                        background: "var(--bg-secondary)",
                                        boxShadow: hoveredInterestIdx === i ? `0 10px 25px ${item.shadow}15` : "0 4px 15px rgba(17, 16, 41, 0.02)",
                                        color: item.color,
                                        fontFamily: "var(--font-mono)",
                                        fontSize: "0.8rem",
                                        letterSpacing: "0.02em",
                                        textTransform: "uppercase",
                                        transition: "border-color 0.3s ease, color 0.3s, background-color 0.3s, box-shadow 0.3s ease",
                                    }}
                                >
                                    <span>{item.icon}</span>
                                    {item.label}
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Education */}
                    <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.4 }}>
                        <h3 style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.75rem",
                            letterSpacing: "0.15em",
                            textTransform: "uppercase",
                            color: "var(--text-primary)",
                            marginBottom: "32px",
                            display: "flex",
                            alignItems: "center",
                            gap: "12px",
                        }}>
                            <span style={{ display: "block", width: "24px", height: "1px", background: "var(--text-primary)", borderRadius: "1px" }} />
                            Education
                        </h3>

                        <div style={{ 
                            display: "flex", 
                            flexDirection: "column", 
                            gap: "0",
                            position: "relative",
                            paddingLeft: "24px",
                            borderLeft: "1px solid var(--border)",
                        }}>
                            {educationData.map((edu, i) => {
                                const colors = ["var(--accent)", "var(--tertiary)", "var(--pink)"];
                                const itemColor = colors[i % colors.length];
                                return (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ type: "spring", stiffness: 100, damping: 15, delay: i * 0.15 }}
                                        whileHover={{ y: -4, x: 2 }}
                                        onMouseEnter={() => setHoveredEduIdx(i)}
                                        onMouseLeave={() => setHoveredEduIdx(null)}
                                        style={{
                                            padding: "24px",
                                            background: "var(--bg-secondary)",
                                            border: "1px solid var(--border)",
                                            borderColor: hoveredEduIdx === i ? itemColor : "var(--border)",
                                            borderRadius: "12px",
                                            marginBottom: "20px",
                                            boxShadow: hoveredEduIdx === i ? "0 10px 30px rgba(17, 16, 41, 0.04)" : "0 4px 15px rgba(17, 16, 41, 0.02)",
                                            cursor: "default",
                                            position: "relative",
                                            transition: "all 0.3s ease",
                                        }}
                                    >
                                        {/* Color accent dot */}
                                        <motion.div 
                                            whileHover={{ scale: 1.5 }}
                                            style={{
                                                position: "absolute",
                                                left: "-29px",
                                                top: "32px",
                                                width: "8px",
                                                height: "8px",
                                                borderRadius: "50%",
                                                background: itemColor,
                                                boxShadow: `0 0 10px ${itemColor}`,
                                                zIndex: 2,
                                                transition: "transform 0.2s ease",
                                            }} 
                                        />
                                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px", flexWrap: "wrap", gap: "10px" }}>
                                            <h4 style={{
                                                fontFamily: "var(--font-display)",
                                                fontSize: "1.15rem",
                                                fontWeight: 700,
                                                color: "var(--text-primary)",
                                            }}>{edu.title}</h4>
                                            <span style={{
                                                fontFamily: "var(--font-mono)",
                                                fontSize: "0.75rem",
                                                color: itemColor,
                                                border: `1px solid ${itemColor}20`,
                                                background: `${itemColor}05`,
                                                padding: "3px 10px",
                                                borderRadius: "4px",
                                                whiteSpace: "nowrap",
                                                fontWeight: 600,
                                                boxShadow: `0 2px 8px ${itemColor}0a`,
                                            }}>{edu.score}</span>
                                        </div>
                                        <p style={{
                                            fontSize: "0.85rem",
                                            color: "var(--text-tertiary)",
                                            marginBottom: "12px",
                                            fontWeight: 500
                                        }}>{edu.org} · {edu.date}</p>
                                        <p style={{
                                            fontSize: "0.9rem",
                                            color: "var(--text-secondary)",
                                            lineHeight: 1.7,
                                            fontWeight: 400,
                                        }}>{edu.desc}</p>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.div>
                </div>
            </div>

            <style jsx global>{`
                @media (max-width: 768px) {
                    .about-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
                }
            `}</style>
        </section>
    );
}
