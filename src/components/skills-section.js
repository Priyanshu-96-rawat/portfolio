"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Code2, Cpu, Cloud, Settings, Terminal, Layers, Wifi, GitBranch } from "lucide-react";

const skillCategories = [
    {
        title: "Programming",
        icon: Code2,
        color: "var(--accent)",
        shadow: "rgba(76, 64, 247, 0.15)",
        skills: [
            { name: "C / C++", level: 90, icon: Terminal },
            { name: "Python", level: 85, icon: Code2 },
            { name: "Embedded C", level: 88, icon: Terminal },
            { name: "HTML/CSS/JS", level: 80, icon: Code2 },
        ],
    },
    {
        title: "Hardware",
        icon: Cpu,
        color: "var(--secondary)",
        shadow: "rgba(0, 17, 59, 0.15)",
        skills: [
            { name: "Arduino", level: 95, icon: Cpu },
            { name: "Raspberry Pi", level: 85, icon: Cpu },
            { name: "ESP32 / ESP8266", level: 92, icon: Cpu },
            { name: "PCB Design", level: 75, icon: Layers },
        ],
    },
    {
        title: "IoT & Cloud",
        icon: Cloud,
        color: "var(--tertiary)",
        shadow: "rgba(0, 191, 166, 0.15)",
        skills: [
            { name: "ThingSpeak", level: 85, icon: Wifi },
            { name: "Google Cloud IoT", level: 70, icon: Cloud },
            { name: "Firebase", level: 80, icon: Cloud },
            { name: "Blynk", level: 90, icon: Wifi },
        ],
    },
    {
        title: "Protocols & Tools",
        icon: Settings,
        color: "var(--pink)",
        shadow: "rgba(255, 0, 127, 0.15)",
        skills: [
            { name: "I2C / SPI / UART", level: 90, icon: GitBranch },
            { name: "MQTT / HTTP", level: 85, icon: Wifi },
            { name: "MATLAB", level: 75, icon: Settings },
            { name: "Git / VS Code", level: 85, icon: GitBranch },
        ],
    },
];

export default function SkillsSection() {
    const [hoveredIdx, setHoveredIdx] = useState(null);
    return (
        <section id="skills" style={{ paddingTop: "100px", paddingBottom: "100px", position: "relative" }}>
            {/* Background Grid Pattern */}
            <div className="grid-bg" />

            {/* Decorative sensor pattern */}
            <div style={{
                position: "absolute",
                bottom: "0%",
                left: "-5%",
                width: "350px",
                height: "350px",
                opacity: 0.035,
                pointerEvents: "none",
                zIndex: 0,
                transform: "rotate(-10deg)",
            }}>
                <Image
                    src="/images/sensor-pattern.png"
                    alt=""
                    fill
                    style={{ objectFit: "contain" }}
                    sizes="350px"
                />
            </div>
            <div className="container" style={{ position: "relative", zIndex: 1 }}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="section-label">Expertise</div>
                    <h2 className="section-title">
                        Technical<br />Skills.
                    </h2>
                    <p className="section-subtitle">
                        A comprehensive toolkit spanning hardware design, firmware programming,
                        and cloud integration.
                    </p>
                </motion.div>

                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))",
                    gap: "28px",
                }} className="skills-grid">
                    {skillCategories.map((cat, catIndex) => {
                        const CategoryIcon = cat.icon;
                        return (
                            <motion.div
                                key={catIndex}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: catIndex * 0.1, duration: 0.6 }}
                                whileHover={{ 
                                    y: -6, 
                                }}
                                onMouseEnter={() => setHoveredIdx(catIndex)}
                                onMouseLeave={() => setHoveredIdx(null)}
                                style={{
                                    padding: "28px",
                                    background: hoveredIdx === catIndex ? "var(--bg-card-hover)" : "var(--bg-card)",
                                    border: "1px solid var(--border)",
                                    borderColor: hoveredIdx === catIndex ? cat.color : "var(--border)",
                                    borderRadius: "16px",
                                    position: "relative",
                                    overflow: "hidden",
                                    boxShadow: hoveredIdx === catIndex ? `0 12px 30px ${cat.shadow}` : "none",
                                    transition: "border-color 0.3s, background-color 0.3s, box-shadow 0.3s",
                                }}
                            >
                                <h3 style={{
                                    fontFamily: "var(--font-mono)",
                                    fontSize: "0.75rem",
                                    letterSpacing: "0.15em",
                                    textTransform: "uppercase",
                                    color: "var(--text-primary)",
                                    marginBottom: "28px",
                                    position: "relative",
                                    zIndex: 1,
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "10px",
                                    fontWeight: 700,
                                }}>
                                    <span style={{
                                        width: "28px",
                                        height: "28px",
                                        borderRadius: "8px",
                                        background: `${cat.color}10`,
                                        color: cat.color,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                    }}>
                                        <CategoryIcon size={16} />
                                    </span>
                                    {cat.title}
                                </h3>

                                <div style={{ display: "flex", flexDirection: "column", gap: "20px", position: "relative", zIndex: 1 }}>
                                    {cat.skills.map((skill, i) => {
                                        const SkillIcon = skill.icon;
                                        return (
                                            <div key={i}>
                                                <div style={{
                                                    display: "flex",
                                                    justifyContent: "space-between",
                                                    alignItems: "center",
                                                    marginBottom: "8px",
                                                }}>
                                                    <span style={{ 
                                                        fontSize: "0.85rem", 
                                                        fontWeight: 500, 
                                                        color: "var(--text-secondary)",
                                                        display: "flex",
                                                        alignItems: "center",
                                                        gap: "6px"
                                                    }}>
                                                        <SkillIcon size={12} style={{ color: cat.color, opacity: 0.8 }} />
                                                        {skill.name}
                                                    </span>
                                                    <span style={{
                                                        fontFamily: "var(--font-mono)",
                                                        fontSize: "0.75rem",
                                                        color: "var(--text-secondary)",
                                                        fontWeight: 500,
                                                    }}>{skill.level}%</span>
                                                </div>
                                                <div style={{
                                                    height: "6px",
                                                    background: "rgba(17, 16, 41, 0.05)",
                                                    borderRadius: "3px",
                                                    overflow: "hidden",
                                                    position: "relative",
                                                }}>
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        whileInView={{ width: `${skill.level}%` }}
                                                        viewport={{ once: true }}
                                                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 + i * 0.08 }}
                                                        style={{
                                                            height: "100%",
                                                            background: cat.color,
                                                            boxShadow: `0 2px 6px ${cat.color}50`,
                                                            borderRadius: "3px",
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
