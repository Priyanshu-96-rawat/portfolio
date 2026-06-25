"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const projectsData = [
    {
        id: 1,
        title: "Smart Shoes with IoT",
        category: "IoT",
        brief: "Safety & Guidance for Visually Impaired",
        description: "Designed IoT-enabled smart shoes using ESP32, HC-SR04 ultrasonic sensors, and MPU6050 accelerometer to detect obstacles and trigger vibration alerts. Integrates GSM for real-time emergency panic alerts, body temperature monitoring, and step/fall detection via G-force thresholds, logging vitals to a live dashboard.",
        tech: ["ESP32", "HC-SR04", "MPU6050", "DS18B20", "DHT11", "GSM Module", "C++"],
        metrics: ["90% detection accuracy", "Real-time vibration alerts", "G-Force fall detection", "Live Web Dashboard"],
        date: "2025 — 2026",
        images: [
            "/images/extracted/page_3_img_1.jpeg",
            "/images/extracted/page_5_img_1.jpeg",
            "/images/extracted/page_6_img_1.jpeg",
            "/images/extracted/page_7_img_1.jpeg"
        ],
        color: "var(--accent)",
    },
    {
        id: 2,
        title: "IoT Health Monitoring",
        category: "IoT",
        brief: "Remote Patient Vitals Tracking",
        description: "A comprehensive health monitoring system transmitting vital signs to Firebase. Doctors can monitor patients remotely with real-time heart rate, SpO2, and temperature data with 95% accuracy.",
        tech: ["ESP32", "Heart Rate Sensor", "SpO2 Sensor", "DS18B20", "Firebase"],
        metrics: ["95% vitals accuracy", "24/7 continuous tracking", "Firebase cloud dashboard"],
        date: "2024 — 2025",
        images: [
            "/images/extracted/page_18_img_1.jpeg",
            "/images/extracted/page_19_img_1.jpeg"
        ],
        color: "var(--tertiary)",
    },
    {
        id: 3,
        title: "Smart Autonomous Cart",
        category: "IoT",
        brief: "Self-Following & Automated Billing Cart",
        description: "An autonomous shopping cart that follows the user using 3 ultrasonic sensors with proportional speed control, obstacle avoidance, and emergency reverse. Features RFID-based auto-billing, LCD screen display, and IR sensor triggered item removal.",
        tech: ["Arduino UNO", "ESP8266 NodeMCU", "MFRC522 RFID", "LiquidCrystal_I2C", "IR Sensor", "L298N", "HC-SR04"],
        metrics: ["Proportional speed control", "RFID auto-billing", "IR item removal", "Hosted JSON API & Dashboard"],
        date: "2025 — 2026",
        images: [
            "/images/extracted/page_8_img_1.jpeg",
            "/images/extracted/page_9_img_1.jpeg",
            "/images/extracted/page_10_img_1.jpeg",
            "/images/extracted/page_11_img_1.jpeg",
            "/images/extracted/page_14_img_1.jpeg",
            "/images/extracted/page_16_img_1.jpeg",
            "/images/extracted/page_17_img_1.jpeg",
            "/images/extracted/page_20_img_1.jpeg",
            "/images/extracted/page_24_img_1.jpeg"
        ],
        color: "var(--pink)",
    },
    {
        id: 4,
        title: "Smart Notice Board",
        category: "Embedded",
        brief: "Wireless LED Matrix Display",
        description: "Digital LED matrix notice board controlled via an Android app over Bluetooth. Allows instant wireless updates without physical intervention, improving communication efficiency by 60% with a 10m wireless range.",
        tech: ["Arduino", "HC-05 Bluetooth", "LED Matrix", "Android App"],
        metrics: ["60% communication improvement", "~10m wireless range", "Instant wireless updates"],
        date: "2022 — 2023",
        images: [
            "/images/projects/notice-board-ai.png",
            "/images/projects/notice-board-real.jpeg",
            "/images/projects/notice-board.png"
        ],
        color: "var(--gold)",
    },
    {
        id: 5,
        title: "Smart Parking System",
        category: "Embedded",
        brief: "Automated Parking Gate & Occupancy Sensor",
        description: "Automated parking gate system using ESP32. Opens gate via servo motor when a car is detected by IR sensors, closes after a 3-second delay, and manages green/red LED status. Exposes live slot count and occupancy via a fast JSON API.",
        tech: ["ESP32", "Servo Motor", "IR Sensors", "LEDs"],
        metrics: ["Automated servo gate entry", "Red/Green status indicators", "Live slot occupancy JSON API"],
        date: "2025",
        images: [
            "/images/projects/smart-parking-ai.png",
            "/images/projects/smart-parking-real.jpeg",
            "/images/projects/smart-parking.png"
        ],
        color: "var(--accent)",
    },
    {
        id: 7,
        title: "SongDB — Music App",
        category: "Web",
        brief: "Music Streaming & Database Platform",
        description: "A full-stack music streaming and database application built with TypeScript. Features include browsing songs, creating playlists, and a sleek modern UI with real-time playback.",
        tech: ["TypeScript", "Next.js", "React", "SQL Database"],
        metrics: ["Full-stack web application", "Modern dark UI", "Real-time playback"],
        date: "2025",
        github: "https://github.com/Priyanshu-96-rawat/songDB",
        images: ["/images/projects/songdb.png"],
        color: "var(--secondary)",
    },
    {
        id: 8,
        title: "News Bookmarker",
        category: "Web",
        brief: "Bookmark & Organize News Articles",
        description: "A news bookmarking web application that lets users save, categorize, and organize articles from around the web. Built with TypeScript for a clean, responsive experience.",
        tech: ["TypeScript", "React", "Next.js", "API Integration"],
        metrics: ["Category filtering", "Responsive design", "Bookmark management"],
        date: "2025",
        github: "https://github.com/Priyanshu-96-rawat/news-bookmarker",
        images: ["/images/projects/news-bookmarker.png"],
        color: "var(--pink)",
    },
];

const categories = ["All", "IoT", "Embedded", "Web"];

const ImageSlider = ({ images, title }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    if (!images || !Array.isArray(images) || images.length === 0) return null;

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", width: "100%", marginTop: "12px" }}>
            <div style={{
                position: "relative",
                width: "100%",
                height: "320px",
                background: "var(--bg-elevated)",
                borderRadius: "12px",
                overflow: "hidden",
                border: "1px solid var(--border)"
            }}>
                <Image
                    src={images[currentIndex]}
                    alt={`${title} view ${currentIndex + 1}`}
                    fill
                    style={{ objectFit: "contain", padding: "10px" }}
                    sizes="(max-width: 768px) 100vw, 600px"
                    priority
                />
                
                {images.length > 1 && (
                    <>
                        {/* Navigation Arrows */}
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
                            }}
                            style={{
                                position: "absolute",
                                left: "12px",
                                top: "50%",
                                transform: "translateY(-50%)",
                                background: "rgba(17, 16, 41, 0.6)",
                                color: "#fff",
                                width: "36px",
                                height: "36px",
                                borderRadius: "50%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                cursor: "pointer",
                                transition: "all 0.2s",
                                zIndex: 5,
                                fontSize: "1.2rem",
                                fontWeight: "bold"
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.background = "var(--accent)"}
                            onMouseLeave={(e) => e.currentTarget.style.background = "rgba(17, 16, 41, 0.6)"}
                        >
                            ‹
                        </button>
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
                            }}
                            style={{
                                position: "absolute",
                                right: "12px",
                                top: "50%",
                                transform: "translateY(-50%)",
                                background: "rgba(17, 16, 41, 0.6)",
                                color: "#fff",
                                width: "36px",
                                height: "36px",
                                borderRadius: "50%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                cursor: "pointer",
                                transition: "all 0.2s",
                                zIndex: 5,
                                fontSize: "1.2rem",
                                fontWeight: "bold"
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.background = "var(--accent)"}
                            onMouseLeave={(e) => e.currentTarget.style.background = "rgba(17, 16, 41, 0.6)"}
                        >
                            ›
                        </button>
                        {/* Bullet indicators */}
                        <div style={{
                            position: "absolute",
                            bottom: "12px",
                            left: "50%",
                            transform: "translateX(-50%)",
                            display: "flex",
                            gap: "6px",
                            zIndex: 5
                        }}>
                            {images.map((_, idx) => (
                                <div
                                    key={idx}
                                    style={{
                                        width: "6px",
                                        height: "6px",
                                        borderRadius: "50%",
                                        background: idx === currentIndex ? "var(--accent)" : "rgba(255,255,255,0.4)"
                                    }}
                                />
                            ))}
                        </div>
                    </>
                )}
            </div>
            {/* Thumbnails Row */}
            {images.length > 1 && (
                <div style={{ display: "flex", gap: "8px", overflowX: "auto", paddingBottom: "8px" }} className="scrollbar-thin">
                    {images.map((img, idx) => (
                        <div
                            key={idx}
                            onClick={(e) => {
                                e.stopPropagation();
                                setCurrentIndex(idx);
                            }}
                            style={{
                                position: "relative",
                                width: "70px",
                                height: "50px",
                                borderRadius: "6px",
                                overflow: "hidden",
                                cursor: "pointer",
                                border: `2px solid ${idx === currentIndex ? "var(--accent)" : "transparent"}`,
                                flexShrink: 0,
                                opacity: idx === currentIndex ? 1 : 0.6,
                                transition: "opacity 0.2s, border-color 0.2s"
                            }}
                        >
                            <Image
                                src={img}
                                alt="Thumbnail"
                                fill
                                style={{ objectFit: "cover" }}
                                sizes="70px"
                            />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default function ProjectsSection() {
    const [filter, setFilter] = useState("All");
    const [expandedId, setExpandedId] = useState(null);
    const [hoveredProjectId, setHoveredProjectId] = useState(null);
    const containerRef = useRef(null);

    const filtered = filter === "All" ? projectsData : projectsData.filter((p) => p.category === filter);

    return (
        <section id="projects" style={{ paddingTop: "100px", paddingBottom: "100px", position: "relative" }} ref={containerRef}>
            {/* Background Grid Pattern */}
            <div className="grid-bg" />

            <div className="container" style={{ position: "relative", zIndex: 1 }}>
                {/* Headers */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <div className="section-label">Selected Projects</div>
                    <h2 className="section-title">
                        Selected<br />Works.
                    </h2>
                    <p className="section-subtitle">
                        A retrospective of end-to-end IoT prototypes, embedded circuits, and full-stack web platforms.
                    </p>
                </motion.div>

                {/* Filter Tabs (Minimal Text Design) */}
                <div style={{ display: "flex", gap: "24px", marginBottom: "64px", borderBottom: "1px solid var(--border)", paddingBottom: "16px", overflowX: "auto" }}>
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => {
                                setFilter(cat);
                                setExpandedId(null); // Close expanded project on filter change
                            }}
                            style={{
                                padding: "8px 0",
                                fontSize: "0.75rem",
                                fontFamily: "var(--font-mono)",
                                letterSpacing: "0.1em",
                                textTransform: "uppercase",
                                cursor: "pointer",
                                transition: "all 0.3s ease",
                                color: filter === cat ? "var(--text-primary)" : "var(--text-secondary)",
                                borderBottom: filter === cat ? "1px solid var(--text-primary)" : "1px solid transparent",
                                fontWeight: filter === cat ? 600 : 400,
                            }}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* 2-Column Grid Layout */}
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(min(350px, 100%), 1fr))",
                    gap: "32px",
                    marginTop: "40px",
                    alignItems: "start",
                }} className="projects-grid">
                    {filtered.map((project, idx) => {
                        const isExpanded = expandedId === project.id;
                        const mainImage = project.images && project.images[0] ? project.images[0] : "/images/projects/placeholder.png";

                        return (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.08, duration: 0.6 }}
                                whileHover={{ y: -6 }}
                                onMouseEnter={() => setHoveredProjectId(project.id)}
                                onMouseLeave={() => setHoveredProjectId(null)}
                                style={{
                                    display: "flex",
                                    flexDirection: "column",
                                    background: "var(--bg-secondary)",
                                    border: "1px solid var(--border)",
                                    borderColor: hoveredProjectId === project.id ? "var(--accent)" : "var(--border)",
                                    borderRadius: "16px",
                                    overflow: "hidden",
                                    cursor: "pointer",
                                    boxShadow: hoveredProjectId === project.id ? "0 20px 40px rgba(17, 16, 41, 0.06)" : "0 4px 15px rgba(17, 16, 41, 0.02)",
                                    transition: "border-color 0.3s, box-shadow 0.3s, transform 0.3s",
                                }}
                                onClick={() => setExpandedId(isExpanded ? null : project.id)}
                            >
                                {/* Cover Mockup Image */}
                                <div style={{
                                    position: "relative",
                                    width: "100%",
                                    height: "240px",
                                    background: "var(--bg-elevated)",
                                    overflow: "hidden",
                                    borderBottom: "1px solid var(--border)",
                                }}>
                                    <motion.div
                                        whileHover={{ scale: 1.04 }}
                                        transition={{ duration: 0.4 }}
                                        style={{ width: "100%", height: "100%", position: "relative" }}
                                    >
                                        <Image
                                            src={mainImage}
                                            alt={project.title}
                                            fill
                                            style={{ objectFit: "cover" }}
                                            sizes="(max-width: 768px) 100vw, 500px"
                                        />
                                    </motion.div>
                                </div>

                                {/* Card Text Content */}
                                <div style={{ padding: "28px", display: "flex", flexDirection: "column", flex: 1 }}>
                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "12px" }}>
                                        <span style={{
                                            fontSize: "0.75rem",
                                            fontFamily: "var(--font-mono)",
                                            textTransform: "uppercase",
                                            letterSpacing: "0.1em",
                                            color: project.color,
                                            fontWeight: 700,
                                        }}>{project.category}</span>
                                        <span style={{ fontSize: "0.8rem", color: "var(--text-tertiary)", fontWeight: 500 }}>{project.date}</span>
                                    </div>

                                    <h3 style={{
                                        fontFamily: "var(--font-display)",
                                        fontSize: "1.35rem",
                                        fontWeight: 700,
                                        color: "var(--text-primary)",
                                        lineHeight: 1.25,
                                        marginBottom: "8px",
                                    }}>{project.title}</h3>

                                    <p style={{
                                        fontSize: "0.85rem",
                                        color: "var(--text-secondary)",
                                        fontWeight: 400,
                                        lineHeight: 1.5,
                                        marginBottom: "8px",
                                    }}>{project.brief}</p>

                                    {/* Expanded Specifications Details */}
                                    <AnimatePresence initial={false}>
                                        {isExpanded && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                                                style={{ overflow: "hidden" }}
                                            >
                                                <div style={{
                                                    borderTop: "1px solid var(--border)",
                                                    marginTop: "20px",
                                                    paddingTop: "20px",
                                                    display: "flex",
                                                    flexDirection: "column",
                                                    gap: "20px",
                                                }}>
                                                    {/* Description */}
                                                    <p style={{
                                                        fontSize: "0.85rem",
                                                        color: "var(--text-secondary)",
                                                        lineHeight: 1.6,
                                                        fontWeight: 400,
                                                    }}>
                                                        {project.description}
                                                    </p>

                                                    {/* Dynamic Slider Carousel Component */}
                                                    {project.images && project.images.length > 0 && (
                                                        <div>
                                                            <h4 style={{
                                                                fontSize: "0.7rem",
                                                                fontFamily: "var(--font-mono)",
                                                                textTransform: "uppercase",
                                                                letterSpacing: "0.08em",
                                                                color: "var(--text-primary)",
                                                                marginBottom: "8px",
                                                                fontWeight: 700,
                                                            }}>Project Media Showcase</h4>
                                                            <ImageSlider images={project.images} title={project.title} />
                                                        </div>
                                                    )}

                                                    {/* Key Metrics */}
                                                    <div>
                                                        <h4 style={{
                                                            fontSize: "0.7rem",
                                                            fontFamily: "var(--font-mono)",
                                                            textTransform: "uppercase",
                                                            letterSpacing: "0.08em",
                                                            color: "var(--text-primary)",
                                                            marginBottom: "8px",
                                                            fontWeight: 700,
                                                        }}>Key Metrics</h4>
                                                        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                                                            {project.metrics.map((m, mIdx) => (
                                                                <div key={mIdx} style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                                                                    <span style={{ color: project.color }}>↳</span>
                                                                    {m}
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>

                                                    {/* Tech Chips */}
                                                    <div>
                                                        <h4 style={{
                                                            fontSize: "0.7rem",
                                                            fontFamily: "var(--font-mono)",
                                                            textTransform: "uppercase",
                                                            letterSpacing: "0.08em",
                                                            color: "var(--text-primary)",
                                                            marginBottom: "8px",
                                                            fontWeight: 700,
                                                        }}>System Architecture</h4>
                                                        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                                                            {project.tech.map((t, tIdx) => (
                                                                <span key={tIdx} style={{
                                                                    fontSize: "0.7rem",
                                                                    fontFamily: "var(--font-mono)",
                                                                    border: "1px solid var(--border)",
                                                                    padding: "4px 10px",
                                                                    borderRadius: "4px",
                                                                    color: "var(--text-secondary)",
                                                                    background: "var(--bg-primary)",
                                                                    fontWeight: 500,
                                                                }}>{t}</span>
                                                            ))}
                                                        </div>
                                                    </div>

                                                    {project.github && (
                                                        <a
                                                            href={project.github}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            onClick={(e) => e.stopPropagation()}
                                                            className="btn-outline"
                                                            style={{ padding: "10px 16px", fontSize: "0.75rem", display: "inline-flex", width: "fit-content" }}
                                                        >
                                                            Repository Code ↗
                                                        </a>
                                                    )}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                <style jsx global>{`
                    @media (max-width: 768px) {
                        .projects-grid {
                            grid-template-columns: 1fr !important;
                            gap: 24px !important;
                        }
                    }
                    @media (max-width: 480px) {
                        .projects-grid {
                            gap: 16px !important;
                        }
                    }
                    .scrollbar-thin::-webkit-scrollbar {
                        height: 4px;
                    }
                    .scrollbar-thin::-webkit-scrollbar-thumb {
                        background: rgba(17, 16, 41, 0.1);
                        border-radius: 2px;
                    }
                `}</style>
            </div>
        </section>
    );
}
