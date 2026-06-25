"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";

const roles = [
    "IoT Innovator",
    "Embedded Systems Engineer",
    "Hardware Enthusiast",
    "ECE Student",
];

const heroImages = [
    { src: "/images/hero/esp32.png", label: "ESP32" },
    { src: "/images/hero/arduino.png", label: "Arduino" },
    { src: "/images/hero/pcb.png", label: "PCB Design" },
    { src: "/images/hero/sensors.png", label: "IoT Sensors" },
    { src: "/images/hero/raspberrypi.png", label: "Raspberry Pi" },
    { src: "/images/hero/iot-setup.png", label: "IoT Prototype" },
];

const Hero = () => {
    const [roleIndex, setRoleIndex] = useState(0);
    const [displayText, setDisplayText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const [counters, setCounters] = useState([0, 0, 0]);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const statsRef = useRef(null);
    const hasAnimated = useRef(false);

    // Typewriter effect
    useEffect(() => {
        const current = roles[roleIndex];
        let timeout;

        if (!isDeleting && displayText === current) {
            timeout = setTimeout(() => setIsDeleting(true), 2000);
        } else if (isDeleting && displayText === "") {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
        } else {
            timeout = setTimeout(() => {
                setDisplayText(
                    isDeleting
                        ? current.slice(0, displayText.length - 1)
                        : current.slice(0, displayText.length + 1)
                );
            }, isDeleting ? 30 : 60);
        }

        return () => clearTimeout(timeout);
    }, [displayText, isDeleting, roleIndex]);

    // Auto-cycle hero images every 1.5 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
        }, 1500);
        return () => clearInterval(interval);
    }, []);

    // Counter animation
    useEffect(() => {
        const targets = [5, 10, 2026];
        const durations = [2000, 2000, 2500];

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && !hasAnimated.current) {
                    hasAnimated.current = true;
                    targets.forEach((target, idx) => {
                        const startTime = Date.now();
                        const duration = durations[idx];
                        const animate = () => {
                            const elapsed = Date.now() - startTime;
                            const progress = Math.min(elapsed / duration, 1);
                            const eased = 1 - Math.pow(1 - progress, 3);
                            const value = Math.floor(eased * target);
                            setCounters((prev) => {
                                const next = [...prev];
                                next[idx] = value;
                                return next;
                            });
                            if (progress < 1) requestAnimationFrame(animate);
                        };
                        requestAnimationFrame(animate);
                    });
                }
            },
            { threshold: 0.5 }
        );

        if (statsRef.current) observer.observe(statsRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section id="home" style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "stretch",
            position: "relative",
            overflow: "hidden",
            background: "var(--bg-primary)",
        }}>
            {/* Technical grid blueprint background */}
            <div className="grid-bg" />

            <div style={{
                display: "grid",
                gridTemplateColumns: "1.2fr 1fr",
                width: "100%",
                minHeight: "100vh",
            }} className="hero-split-grid">

                {/* Left Column - Content (Light background) */}
                <div style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    padding: "160px 8% 80px 10%",
                    position: "relative",
                    zIndex: 2,
                }} className="hero-left-col">

                    {/* Profile Photo Badge + Tag */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        style={{
                            marginBottom: "24px",
                            display: "flex",
                            alignItems: "center",
                            gap: "16px",
                        }}
                    >
                        {/* Profile Photo Circle */}
                        <motion.div
                            animate={{ boxShadow: ["0 0 0 3px rgba(76,64,247,0.3)", "0 0 0 6px rgba(76,64,247,0.15)", "0 0 0 3px rgba(76,64,247,0.3)"] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                            style={{
                                width: "48px",
                                height: "48px",
                                borderRadius: "50%",
                                overflow: "hidden",
                                border: "2px solid var(--accent)",
                                flexShrink: 0,
                                position: "relative",
                            }}
                        >
                            <Image
                                src="/images/profile/priyanshu.jpg"
                                alt="Priyanshu"
                                fill
                                style={{ objectFit: "cover" }}
                                sizes="48px"
                                priority
                            />
                        </motion.div>
                        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                            <div style={{ width: "32px", height: "2px", background: "var(--accent)" }} />
                            <span style={{
                                fontFamily: "var(--font-display)",
                                fontSize: "0.85rem",
                                fontWeight: 700,
                                letterSpacing: "0.08em",
                                textTransform: "uppercase",
                                color: "var(--accent)",
                            }}>
                                Priyanshu Rawat
                            </span>
                        </div>
                    </motion.div>

                    {/* Main Heading */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                            fontSize: "clamp(2.5rem, 5.5vw, 4.8rem)",
                            fontWeight: 800,
                            lineHeight: 1.1,
                            letterSpacing: "-0.02em",
                            marginBottom: "20px",
                            color: "var(--text-primary)",
                        }}
                    >
                        Hello, my name's Priyanshu. I'm an{" "}
                        <span style={{ color: "var(--accent)", display: "inline-block" }}>
                            {displayText}
                            <span className="animate-blink" style={{ color: "var(--accent)", marginLeft: "2px" }}>|</span>
                        </span>
                    </motion.h1>

                    {/* Description */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.9 }}
                        style={{
                            fontSize: "1.05rem",
                            color: "var(--text-secondary)",
                            lineHeight: 1.7,
                            maxWidth: "580px",
                            marginBottom: "40px",
                            fontWeight: 400,
                        }}
                    >
                        Electronics & Communication Engineering student passionate about designing custom printed circuit boards,
                        programming microcontrollers, and building smart hardware integrations.
                    </motion.p>

                    {/* CTAs */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 1.1 }}
                        style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginBottom: "60px" }}
                    >
                        <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.98 }} transition={{ type: "spring", stiffness: 400, damping: 15 }}>
                            <Link href="#projects" className="btn-primary">
                                View Projects
                                <span style={{ fontSize: "1rem" }}>→</span>
                            </Link>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.98 }} transition={{ type: "spring", stiffness: 400, damping: 15 }}>
                            <Link href="#contact" className="btn-outline">
                                Contact Me
                            </Link>
                        </motion.div>
                    </motion.div>


                    {/* Stats Row */}
                    <motion.div
                        ref={statsRef}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={{
                            hidden: { opacity: 0 },
                            visible: {
                                opacity: 1,
                                transition: { staggerChildren: 0.15, delayChildren: 1.2 }
                            }
                        }}
                        style={{
                            display: "flex",
                            gap: "48px",
                            paddingTop: "32px",
                            borderTop: "1px solid var(--border)",
                            flexWrap: "wrap",
                        }}
                    >
                        {[
                            { number: counters[0], suffix: "+", label: "Projects Completed", color: "var(--accent)" },
                            { number: counters[1], suffix: "+", label: "Technologies", color: "var(--tertiary)" },
                            { number: counters[2], suffix: "", label: "Graduation", color: "var(--pink)" },
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                variants={{
                                    hidden: { opacity: 0, y: 15 },
                                    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
                                }}
                                whileHover={{ y: -3 }}
                                style={{ cursor: "default" }}
                            >
                                <div style={{
                                    fontFamily: "var(--font-display)",
                                    fontSize: "2.2rem",
                                    fontWeight: 800,
                                    color: stat.color,
                                    lineHeight: 1,
                                    letterSpacing: "-0.02em",
                                    marginBottom: "6px"
                                }}>
                                    {stat.number}{stat.suffix}
                                </div>
                                <div style={{
                                    fontFamily: "var(--font-mono)",
                                    fontSize: "0.65rem",
                                    color: "var(--text-tertiary)",
                                    letterSpacing: "0.08em",
                                    textTransform: "uppercase",
                                    fontWeight: 600
                                }}>
                                    {stat.label}
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>

                {/* Right Column - Image Slideshow (Navy/Indigo background) */}
                <div style={{
                    background: "var(--secondary)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    overflow: "hidden",
                    padding: "60px",
                }} className="hero-right-col">

                    {/* Subtle profile image watermark in the background */}
                    <div style={{
                        position: "absolute",
                        inset: 0,
                        zIndex: 0,
                        opacity: 0.06,
                        overflow: "hidden",
                    }}>
                        <Image
                            src="/images/profile/priyanshu.jpg"
                            alt=""
                            fill
                            style={{ objectFit: "cover", filter: "grayscale(100%) contrast(1.2)" }}
                            sizes="50vw"
                            priority
                        />
                    </div>

                    <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        
                        {/* Animated Grid Lines backdrop */}
                        <svg width="400" height="400" viewBox="0 0 400 400" fill="none" style={{ position: "absolute", zIndex: 0, opacity: 0.15 }}>
                            <motion.path
                                d="M 50 100 L 150 100 L 200 150 L 200 250 L 250 300 L 350 300"
                                stroke="var(--accent)"
                                strokeWidth="2"
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                            />
                            <motion.path
                                d="M 350 100 L 250 100 L 200 150 M 200 250 L 150 300 L 50 300"
                                stroke="var(--pink)"
                                strokeWidth="2"
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{ duration: 4, repeat: Infinity, ease: "linear", delay: 1 }}
                            />
                            <circle cx="50" cy="100" r="4" fill="var(--accent)" />
                            <circle cx="350" cy="300" r="4" fill="var(--accent)" />
                            <circle cx="350" cy="100" r="4" fill="var(--pink)" />
                            <circle cx="50" cy="300" r="4" fill="var(--pink)" />
                        </svg>

                        {/* Central Image Slideshow */}
                        <motion.div
                            style={{
                                width: "280px",
                                height: "280px",
                                borderRadius: "24px",
                                overflow: "hidden",
                                position: "relative",
                                zIndex: 2,
                                border: "2px solid rgba(255, 255, 255, 0.15)",
                                boxShadow: "0 30px 60px rgba(0,0,0,0.4), 0 0 40px rgba(76, 64, 247, 0.15)",
                            }}
                            animate={{ y: [-8, 8] }}
                            transition={{ duration: 4, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                        >
                            {/* Image Crossfade */}
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={currentImageIndex}
                                    initial={{ opacity: 0, scale: 1.1 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ duration: 0.6, ease: "easeInOut" }}
                                    style={{
                                        position: "absolute",
                                        inset: 0,
                                    }}
                                >
                                    <Image
                                        src={heroImages[currentImageIndex].src}
                                        alt={heroImages[currentImageIndex].label}
                                        fill
                                        style={{ objectFit: "cover" }}
                                        sizes="280px"
                                        priority
                                    />
                                </motion.div>
                            </AnimatePresence>

                            {/* Overlay gradient */}
                            <div style={{
                                position: "absolute",
                                inset: 0,
                                background: "linear-gradient(to top, rgba(0,17,59,0.7) 0%, transparent 50%)",
                                zIndex: 3,
                                pointerEvents: "none",
                            }} />

                            {/* Label */}
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={`label-${currentImageIndex}`}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.4 }}
                                    style={{
                                        position: "absolute",
                                        bottom: "16px",
                                        left: "16px",
                                        right: "16px",
                                        zIndex: 4,
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "flex-end",
                                    }}
                                >
                                    <div>
                                        <div style={{
                                            fontFamily: "var(--font-mono)",
                                            color: "rgba(255,255,255,0.5)",
                                            fontSize: "0.6rem",
                                            letterSpacing: "0.15em",
                                            textTransform: "uppercase",
                                            marginBottom: "4px",
                                        }}>Hardware</div>
                                        <div style={{
                                            fontFamily: "var(--font-display)",
                                            color: "#ffffff",
                                            fontSize: "1.2rem",
                                            fontWeight: 700,
                                        }}>{heroImages[currentImageIndex].label}</div>
                                    </div>
                                    {/* Dot indicators */}
                                    <div style={{ display: "flex", gap: "4px", marginBottom: "4px" }}>
                                        {heroImages.map((_, idx) => (
                                            <div key={idx} style={{
                                                width: idx === currentImageIndex ? "16px" : "4px",
                                                height: "4px",
                                                borderRadius: "2px",
                                                background: idx === currentImageIndex ? "var(--accent)" : "rgba(255,255,255,0.3)",
                                                transition: "all 0.3s ease",
                                            }} />
                                        ))}
                                    </div>
                                </motion.div>
                            </AnimatePresence>

                            {/* Glowing LED indicator */}
                            <div style={{
                                position: "absolute",
                                top: "16px",
                                right: "16px",
                                width: "8px",
                                height: "8px",
                                borderRadius: "50%",
                                background: "var(--tertiary)",
                                boxShadow: "0 0 12px var(--tertiary)",
                                zIndex: 4,
                            }} />
                        </motion.div>

                        {/* Floating geometric 3D-like blocks */}
                        {/* Pink Cube Block */}
                        <motion.div
                            style={{
                                position: "absolute",
                                top: "12%",
                                left: "10%",
                                width: "55px",
                                height: "55px",
                                background: "linear-gradient(135deg, var(--pink) 0%, #ff0055 100%)",
                                borderRadius: "12px",
                                boxShadow: "0 15px 35px rgba(255, 0, 127, 0.3)",
                                zIndex: 3,
                            }}
                            animate={{ y: [-12, 12], rotate: [0, 45, 0] }}
                            transition={{ duration: 5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                        />

                        {/* Purple Cube Block */}
                        <motion.div
                            style={{
                                position: "absolute",
                                bottom: "12%",
                                right: "10%",
                                width: "75px",
                                height: "75px",
                                background: "linear-gradient(135deg, var(--accent) 0%, #3b30e0 100%)",
                                borderRadius: "18px",
                                boxShadow: "0 20px 40px rgba(76, 64, 247, 0.35)",
                                zIndex: 3,
                            }}
                            animate={{ y: [12, -12], rotate: [45, 0, 45] }}
                            transition={{ duration: 6, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                        />

                        {/* Gold Sphere Block */}
                        <motion.div
                            style={{
                                position: "absolute",
                                top: "18%",
                                right: "15%",
                                width: "36px",
                                height: "36px",
                                background: "radial-gradient(circle at 30% 30%, #ffc107, var(--gold))",
                                borderRadius: "50%",
                                boxShadow: "0 15px 30px rgba(255, 160, 0, 0.3)",
                                zIndex: 1,
                            }}
                            animate={{ y: [10, -10], x: [-8, 8] }}
                            transition={{ duration: 4.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                        />
                    </div>
                </div>
            </div>

            <style jsx global>{`
                .hero-split-grid {
                    width: 100%;
                }
                @media (max-width: 1024px) {
                    .hero-split-grid {
                        grid-template-columns: 1fr !important;
                    }
                    .hero-right-col {
                        display: none !important;
                    }
                    .hero-left-col {
                        padding: 140px 40px 60px 40px !important;
                        justify-content: center !important;
                    }
                }
                @media (max-width: 480px) {
                    .hero-left-col {
                        padding: 120px 20px 40px 20px !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default Hero;
