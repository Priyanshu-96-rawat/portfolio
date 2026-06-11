"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const fadeUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
};

const resumeData = {
    name: "Priyanshu",
    title: "IoT Innovator & Embedded Systems Engineer",
    email: "priyanshurawat655@gmail.com",
    phone: "+91-9628032027",
    location: "Lucknow, Uttar Pradesh, India",
    linkedin: "https://linkedin.com/in/priyanshu-rawat-a71863295",
    github: "https://github.com/Priyanshu-96-rawat",
    summary: "Passionate Electronics & Communication Engineering student with hands-on experience in IoT systems, embedded programming, and hardware design. Proven ability to design end-to-end smart solutions from concept to deployment. Seeking opportunities in embedded systems and IoT development.",
    education: [
        { degree: "B.Tech in Electronics & Communication Engineering", school: "R.R. Institute of Modern Technology", year: "2022 — 2026", score: "74%" },
        { degree: "12th Grade (CBSE)", school: "Cosmopolitan Inter College", year: "2022", score: "63%" },
        { degree: "10th Grade (CBSE)", school: "Cosmopolitan Inter College", year: "2020", score: "82%" },
    ],
    skills: {
        "Programming": ["C/C++", "Python", "Embedded C", "HTML/CSS/JS"],
        "Hardware": ["Arduino", "Raspberry Pi", "ESP32/ESP8266", "PCB Design"],
        "IoT & Cloud": ["ThingSpeak", "Firebase", "Blynk", "Google Cloud IoT"],
        "Protocols": ["I2C", "SPI", "UART", "MQTT", "HTTP"],
    },
    projects: [
        { name: "Smart Shoes with IoT", desc: "ESP32-based obstacle detection for visually impaired using ultrasonic sensors and GSM alerts." },
        { name: "Smart Autonomous Shopping Cart", desc: "Autonomous self-following cart with proportional speed control, RFID billing, and IR item removal." },
        { name: "IoT Health Monitoring", desc: "Remote patient vital signs tracking with heart rate, SpO2, and Firebase cloud dashboard." },
        { name: "Smart Parking System", desc: "ESP32 parking gate servo automation with IR occupancy detection and live JSON API." },
        { name: "Smart Notice Board", desc: "Bluetooth-controlled LED matrix display with Arduino and Android companion app." },
        { name: "SongDB", desc: "Full-stack music streaming web application built with TypeScript." },
        { name: "News Bookmarker", desc: "Web app for saving and organizing news articles." },
    ],
    certifications: [
        "Internet of Things (IoT) — NPTEL (2024)",
        "Embedded Systems Basics — Coursera (2024)",
        "PCB Design (KiCad) — Udemy (2023)",
        "Python for Data Science — NPTEL (2023)",
        "Arduino Workshop — Robocon Club (2022)",
    ],
};

const skillColors = ["var(--accent)", "var(--tertiary)", "var(--pink)", "var(--gold)"];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.08, delayChildren: 0.2 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { type: "spring", stiffness: 120, damping: 15 },
    },
};

export default function ResumeSection() {
    const [hoveredEduIdx, setHoveredEduIdx] = useState(null);
    const [hoveredCertIdx, setHoveredCertIdx] = useState(null);
    const [hoveredProjectIdx, setHoveredProjectIdx] = useState(null);
    return (
        <section id="resume" style={{ paddingTop: "100px", paddingBottom: "100px", position: "relative" }}>
            <div className="container" style={{ position: "relative", zIndex: 1 }}>
                {/* Header */}
                <motion.div {...fadeUp} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
                    <div className="section-label">Resume</div>
                    <h2 className="section-title">
                        My<br />Resume<span style={{ color: "var(--accent)" }}>.</span>
                    </h2>
                </motion.div>

                {/* Download & Contact Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    style={{ marginBottom: "60px", display: "flex", gap: "16px", flexWrap: "wrap" }}
                >
                    <motion.a
                        href="/Priyanshu_Resume_Updated.pdf"
                        download
                        whileHover={{ scale: 1.03, y: -3 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ type: "spring", stiffness: 400, damping: 15 }}
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "10px",
                            background: "var(--accent)",
                            color: "#FFFFFF",
                            padding: "14px 28px",
                            borderRadius: "12px",
                            fontWeight: 600,
                            fontSize: "0.85rem",
                            letterSpacing: "0.03em",
                            textDecoration: "none",
                            boxShadow: "0 8px 25px rgba(76, 64, 247, 0.25)",
                            transition: "box-shadow 0.3s ease",
                        }}
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="7 10 12 15 17 10" />
                            <line x1="12" y1="15" x2="12" y2="3" />
                        </svg>
                        Download Resume PDF
                    </motion.a>
                    <motion.div whileHover={{ scale: 1.03, y: -3 }} whileTap={{ scale: 0.98 }} transition={{ type: "spring", stiffness: 400, damping: 15 }}>
                        <Link href="#contact" style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "10px",
                            background: "transparent",
                            color: "var(--text-primary)",
                            padding: "14px 28px",
                            borderRadius: "12px",
                            fontWeight: 600,
                            fontSize: "0.85rem",
                            letterSpacing: "0.03em",
                            textDecoration: "none",
                            border: "1px solid var(--border)",
                            transition: "border-color 0.3s ease",
                        }}>
                            Contact Me →
                        </Link>
                    </motion.div>
                </motion.div>

                {/* 2-Column Grid */}
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "48px",
                    alignItems: "start",
                }} className="resume-grid">

                    {/* Left Column */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>

                        {/* Summary Card */}
                        <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.1 }}>
                            <div style={{
                                padding: "28px 32px",
                                background: "var(--bg-secondary)",
                                borderRadius: "16px",
                                border: "1px solid var(--border)",
                                boxShadow: "0 4px 20px rgba(17, 16, 41, 0.03)",
                                position: "relative",
                                overflow: "hidden",
                            }}>
                                <div style={{
                                    position: "absolute",
                                    top: 0,
                                    left: 0,
                                    right: 0,
                                    height: "3px",
                                    background: "var(--gradient-primary)",
                                    opacity: 0.5,
                                }} />
                                <h3 style={{
                                    fontFamily: "var(--font-mono)",
                                    fontSize: "0.7rem",
                                    letterSpacing: "0.12em",
                                    textTransform: "uppercase",
                                    color: "var(--accent)",
                                    marginBottom: "16px",
                                    fontWeight: 600,
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "8px",
                                }}>
                                    <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--accent)", display: "inline-block" }} />
                                    Professional Summary
                                </h3>
                                <p style={{
                                    fontSize: "0.95rem",
                                    color: "var(--text-secondary)",
                                    lineHeight: 1.8,
                                    fontWeight: 400,
                                }}>{resumeData.summary}</p>
                            </div>
                        </motion.div>

                        {/* Education */}
                        <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.2 }}>
                            <h3 style={{
                                fontFamily: "var(--font-mono)",
                                fontSize: "0.75rem",
                                letterSpacing: "0.12em",
                                textTransform: "uppercase",
                                color: "var(--text-primary)",
                                marginBottom: "24px",
                                display: "flex",
                                alignItems: "center",
                                gap: "12px",
                                fontWeight: 600,
                            }}>
                                <span style={{ width: "24px", height: "2px", background: "var(--accent)", display: "block", borderRadius: "2px" }} />
                                Education
                            </h3>
                            <motion.div
                                variants={containerVariants}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                            >
                                {resumeData.education.map((edu, i) => (
                                    <motion.div
                                        key={i}
                                        variants={itemVariants}
                                        whileHover={{ x: 4 }}
                                        onMouseEnter={() => setHoveredEduIdx(i)}
                                        onMouseLeave={() => setHoveredEduIdx(null)}
                                        style={{
                                            padding: "20px 0",
                                            borderBottom: "1px solid var(--border)",
                                            borderBottomColor: hoveredEduIdx === i ? "var(--accent)" : "var(--border)",
                                            transition: "border-color 0.3s ease",
                                        }}
                                    >
                                        <div style={{ display: "flex", justifycontent: "space-between", alignItems: "center", marginBottom: "4px", flexWrap: "wrap", gap: "8px" }}>
                                            <h4 style={{ fontSize: "1rem", fontWeight: 600, color: "var(--text-primary)" }}>{edu.degree}</h4>
                                            <span style={{
                                                fontFamily: "var(--font-mono)",
                                                fontSize: "0.7rem",
                                                color: "var(--accent)",
                                                border: "1px solid rgba(76, 64, 247, 0.2)",
                                                background: "rgba(76, 64, 247, 0.06)",
                                                padding: "4px 12px",
                                                borderRadius: "20px",
                                                fontWeight: 600,
                                            }}>{edu.score}</span>
                                        </div>
                                        <p style={{ fontSize: "0.85rem", color: "var(--text-tertiary)", fontWeight: 400 }}>{edu.school} · {edu.year}</p>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </motion.div>

                        {/* Certifications */}
                        <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.3 }}>
                            <h3 style={{
                                fontFamily: "var(--font-mono)",
                                fontSize: "0.75rem",
                                letterSpacing: "0.12em",
                                textTransform: "uppercase",
                                color: "var(--text-primary)",
                                marginBottom: "24px",
                                display: "flex",
                                alignItems: "center",
                                gap: "12px",
                                fontWeight: 600,
                            }}>
                                <span style={{ width: "24px", height: "2px", background: "var(--pink)", display: "block", borderRadius: "2px" }} />
                                Certifications
                            </h3>
                            <motion.div
                                variants={containerVariants}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                style={{ display: "flex", flexDirection: "column", gap: "10px" }}
                            >
                                {resumeData.certifications.map((cert, i) => (
                                    <motion.div
                                        key={i}
                                        variants={itemVariants}
                                        whileHover={{ x: 4 }}
                                        onMouseEnter={() => setHoveredCertIdx(i)}
                                        onMouseLeave={() => setHoveredCertIdx(null)}
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "12px",
                                            fontSize: "0.85rem",
                                            color: "var(--text-secondary)",
                                            padding: "14px 18px",
                                            borderRadius: "12px",
                                            background: "var(--bg-secondary)",
                                            border: "1px solid var(--border)",
                                            borderColor: hoveredCertIdx === i ? "var(--pink)" : "var(--border)",
                                            boxShadow: hoveredCertIdx === i ? "0 6px 20px rgba(17, 16, 41, 0.04)" : "none",
                                            fontWeight: 400,
                                            transition: "border-color 0.3s ease, box-shadow 0.3s ease",
                                        }}
                                    >
                                        <span style={{
                                            width: "5px",
                                            height: "5px",
                                            borderRadius: "50%",
                                            background: "var(--pink)",
                                            flexShrink: 0,
                                        }} />
                                        {cert}
                                    </motion.div>
                                ))}
                            </motion.div>
                        </motion.div>
                    </div>

                    {/* Right Column */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>

                        {/* Contact Card */}
                        <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.15 }}>
                            <div style={{
                                padding: "28px 32px",
                                background: "var(--bg-secondary)",
                                borderRadius: "16px",
                                border: "1px solid var(--border)",
                                boxShadow: "0 4px 20px rgba(17, 16, 41, 0.03)",
                                position: "relative",
                                overflow: "hidden",
                            }}>
                                <div style={{
                                    position: "absolute",
                                    top: 0,
                                    left: 0,
                                    right: 0,
                                    height: "3px",
                                    background: "var(--tertiary)",
                                    opacity: 0.5,
                                }} />
                                <h3 style={{
                                    fontFamily: "var(--font-mono)",
                                    fontSize: "0.7rem",
                                    letterSpacing: "0.12em",
                                    textTransform: "uppercase",
                                    color: "var(--tertiary)",
                                    marginBottom: "20px",
                                    fontWeight: 600,
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "8px",
                                }}>
                                    <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--tertiary)", display: "inline-block" }} />
                                    Contact Details
                                </h3>
                                <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                                    {[
                                        { label: "Email", value: resumeData.email },
                                        { label: "Phone", value: resumeData.phone },
                                        { label: "Location", value: resumeData.location },
                                    ].map((item, i) => (
                                        <div key={i}>
                                            <div style={{
                                                fontFamily: "var(--font-mono)",
                                                fontSize: "0.6rem",
                                                letterSpacing: "0.1em",
                                                textTransform: "uppercase",
                                                color: "var(--text-tertiary)",
                                                marginBottom: "4px",
                                                fontWeight: 500,
                                            }}>{item.label}</div>
                                            <div style={{ fontSize: "0.92rem", color: "var(--text-primary)", fontWeight: 500 }}>{item.value}</div>
                                        </div>
                                    ))}
                                    <div style={{ display: "flex", gap: "12px", marginTop: "8px" }}>
                                        <motion.a
                                            href={resumeData.linkedin}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            whileHover={{ scale: 1.03, y: -2 }}
                                            style={{
                                                padding: "10px 18px",
                                                fontSize: "0.75rem",
                                                borderRadius: "10px",
                                                border: "1px solid var(--border)",
                                                color: "var(--text-primary)",
                                                textDecoration: "none",
                                                fontWeight: 500,
                                                transition: "border-color 0.3s ease",
                                            }}
                                        >
                                            LinkedIn ↗
                                        </motion.a>
                                        <motion.a
                                            href={resumeData.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            whileHover={{ scale: 1.03, y: -2 }}
                                            style={{
                                                padding: "10px 18px",
                                                fontSize: "0.75rem",
                                                borderRadius: "10px",
                                                border: "1px solid var(--border)",
                                                color: "var(--text-primary)",
                                                textDecoration: "none",
                                                fontWeight: 500,
                                                transition: "border-color 0.3s ease",
                                            }}
                                        >
                                            GitHub ↗
                                        </motion.a>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Skills */}
                        <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.25 }}>
                            <h3 style={{
                                fontFamily: "var(--font-mono)",
                                fontSize: "0.75rem",
                                letterSpacing: "0.12em",
                                textTransform: "uppercase",
                                color: "var(--text-primary)",
                                marginBottom: "24px",
                                display: "flex",
                                alignItems: "center",
                                gap: "12px",
                                fontWeight: 600,
                            }}>
                                <span style={{ width: "24px", height: "2px", background: "var(--tertiary)", display: "block", borderRadius: "2px" }} />
                                Technical Skills
                            </h3>
                            <motion.div
                                variants={containerVariants}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                style={{ display: "flex", flexDirection: "column", gap: "20px" }}
                            >
                                {Object.entries(resumeData.skills).map(([category, skills], i) => (
                                    <motion.div key={category} variants={itemVariants}>
                                        <div style={{
                                            fontFamily: "var(--font-mono)",
                                            fontSize: "0.65rem",
                                            letterSpacing: "0.08em",
                                            textTransform: "uppercase",
                                            color: skillColors[i % skillColors.length],
                                            marginBottom: "10px",
                                            fontWeight: 600,
                                        }}>{category}</div>
                                        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                                            {skills.map((skill, j) => (
                                                <motion.span
                                                    key={j}
                                                    whileHover={{ scale: 1.05, y: -2 }}
                                                    style={{
                                                        fontSize: "0.75rem",
                                                        fontWeight: 500,
                                                        padding: "6px 14px",
                                                        borderRadius: "10px",
                                                        border: "1px solid var(--border)",
                                                        background: "var(--bg-primary)",
                                                        color: "var(--text-secondary)",
                                                        cursor: "default",
                                                        transition: "border-color 0.3s ease",
                                                    }}
                                                >{skill}</motion.span>
                                            ))}
                                        </div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </motion.div>

                        {/* Projects Summary */}
                        <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.35 }}>
                            <h3 style={{
                                fontFamily: "var(--font-mono)",
                                fontSize: "0.75rem",
                                letterSpacing: "0.12em",
                                textTransform: "uppercase",
                                color: "var(--text-primary)",
                                marginBottom: "24px",
                                display: "flex",
                                alignItems: "center",
                                gap: "12px",
                                fontWeight: 600,
                            }}>
                                <span style={{ width: "24px", height: "2px", background: "var(--gold)", display: "block", borderRadius: "2px" }} />
                                Key Projects
                            </h3>
                            <motion.div
                                variants={containerVariants}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                style={{ display: "flex", flexDirection: "column", gap: "10px" }}
                            >
                                {resumeData.projects.map((project, i) => (
                                    <motion.div
                                        key={i}
                                        variants={itemVariants}
                                        whileHover={{
                                            x: 6,
                                        }}
                                        onMouseEnter={() => setHoveredProjectIdx(i)}
                                        onMouseLeave={() => setHoveredProjectIdx(null)}
                                        style={{
                                            padding: "16px 20px",
                                            borderRadius: "12px",
                                            background: "var(--bg-secondary)",
                                            border: "1px solid var(--border)",
                                            borderColor: hoveredProjectIdx === i ? "var(--gold)" : "var(--border)",
                                            boxShadow: hoveredProjectIdx === i ? "0 6px 20px rgba(17, 16, 41, 0.04)" : "none",
                                            transition: "border-color 0.3s ease, box-shadow 0.3s ease",
                                        }}
                                    >
                                        <h4 style={{
                                            fontSize: "0.92rem",
                                            fontWeight: 600,
                                            color: "var(--text-primary)",
                                            marginBottom: "4px",
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "8px",
                                        }}>
                                            <span style={{
                                                width: "5px",
                                                height: "5px",
                                                borderRadius: "50%",
                                                background: "var(--gold)",
                                                display: "inline-block",
                                            }} />
                                            {project.name}
                                        </h4>
                                        <p style={{
                                            fontSize: "0.82rem",
                                            color: "var(--text-secondary)",
                                            lineHeight: 1.6,
                                            paddingLeft: "13px",
                                            fontWeight: 400,
                                        }}>{project.desc}</p>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </div>

            <style jsx global>{`
                @media (max-width: 768px) {
                    .resume-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
                }
            `}</style>
        </section>
    );
}
