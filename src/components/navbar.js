"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Resume", href: "#resume" },
    { name: "Contact", href: "#contact" },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("home");

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);

            // Determine active section based on scroll position
            const sections = navLinks.map(l => l.href.replace("#", ""));
            let currentActive = "home";
            for (const section of sections) {
                const el = document.getElementById(section);
                if (el) {
                    const rect = el.getBoundingClientRect();
                    // If the section is scrolled past the top 200px and occupies the viewport center, mark active
                    if (rect.top <= 250 && rect.bottom >= 250) {
                        currentActive = section;
                    }
                }
            }
            setActiveSection(currentActive);
        };

        window.addEventListener("scroll", handleScroll);
        // Run initially to set the correct active state on load
        setTimeout(handleScroll, 100);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <nav
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    right: 0,
                    zIndex: 100,
                    padding: scrolled ? "16px 0" : "32px 0",
                    background: scrolled ? "var(--nav-bg)" : "transparent",
                    backdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
                    borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
                    transition: "all 0.4s var(--ease-out-expo)",
                }}
            >
                <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    {/* Logo */}
                    <Link href="#home" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                            <div style={{ width: "6px", height: "18px", background: "var(--pink)", borderRadius: "1px" }} />
                            <div style={{ width: "12px", height: "12px", background: "var(--accent)", borderRadius: "50%" }} />
                        </div>
                        <span style={{
                            fontFamily: "var(--font-display)",
                            fontSize: "1.2rem",
                            fontWeight: 800,
                            letterSpacing: "0.05em",
                            textTransform: "uppercase",
                            color: "var(--text-primary)",
                        }}>
                            Priyanshu.
                        </span>
                    </Link>

                    {/* Center Social Links (Desktop Only) */}
                    <div style={{ display: "flex", gap: "24px" }} className="desktop-socials">
                        <a href="https://github.com/Priyanshu-96-rawat" target="_blank" rel="noopener noreferrer" style={{
                            fontSize: "0.8rem",
                            fontFamily: "var(--font-display)",
                            color: "var(--text-secondary)",
                            display: "flex",
                            alignItems: "center",
                            gap: "6px",
                            transition: "color 0.3s ease",
                        }}
                           onMouseEnter={(e) => e.currentTarget.style.color = "var(--accent)"}
                           onMouseLeave={(e) => e.currentTarget.style.color = "var(--text-secondary)"}
                        >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                            GitHub
                        </a>
                        <a href="https://linkedin.com/in/priyanshu-rawat-a71863295" target="_blank" rel="noopener noreferrer" style={{
                            fontSize: "0.8rem",
                            fontFamily: "var(--font-display)",
                            color: "var(--text-secondary)",
                            display: "flex",
                            alignItems: "center",
                            gap: "6px",
                            transition: "color 0.3s ease",
                        }}
                           onMouseEnter={(e) => e.currentTarget.style.color = "var(--accent)"}
                           onMouseLeave={(e) => e.currentTarget.style.color = "var(--text-secondary)"}
                        >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                            LinkedIn
                        </a>
                    </div>

                    {/* Menu Toggle Trigger (Hamburger 2-Lines) */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "flex-end",
                            gap: "6px",
                            padding: "8px",
                            zIndex: 110,
                            cursor: "pointer",
                            width: "36px",
                            height: "36px",
                        }}
                        aria-label="Toggle Menu"
                    >
                        <motion.span
                            animate={isOpen ? { rotate: 45, y: 4, width: "24px" } : { rotate: 0, y: 0, width: "24px" }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            style={{ display: "block", height: "2px", background: "var(--text-primary)", transformOrigin: "center" }}
                        />
                        <motion.span
                            animate={isOpen ? { rotate: -45, y: -4, width: "24px" } : { rotate: 0, y: 0, width: "16px" }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            style={{ display: "block", height: "2px", background: "var(--text-primary)", transformOrigin: "center" }}
                        />
                    </button>
                </div>
            </nav>

            {/* Fullscreen Overlay Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                            position: "fixed",
                            inset: 0,
                            zIndex: 99,
                            background: "var(--bg-primary)",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            padding: "40px",
                        }}
                    >
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" }}>
                            {navLinks.map((link, i) => {
                                const isCurrent = activeSection === link.href.replace("#", "");
                                return (
                                    <motion.div
                                        key={link.name}
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 30 }}
                                        transition={{ delay: i * 0.05, duration: 0.5, ease: "easeOut" }}
                                    >
                                        <Link
                                            href={link.href}
                                            onClick={() => setIsOpen(false)}
                                            style={{
                                                fontFamily: "var(--font-display)",
                                                fontSize: "2.5rem",
                                                fontWeight: 800,
                                                color: isCurrent ? "var(--accent)" : "var(--text-primary)",
                                                transition: "color 0.3s ease",
                                                display: "inline-block",
                                            }}
                                            onMouseEnter={(e) => e.currentTarget.style.color = "var(--accent)"}
                                            onMouseLeave={(e) => {
                                                if (!isCurrent) e.currentTarget.style.color = "var(--text-primary)";
                                            }}
                                        >
                                            {link.name}
                                        </Link>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <style jsx global>{`
                @media (max-width: 768px) {
                    .desktop-socials { display: none !important; }
                }
            `}</style>
        </>
    );
};

export default Navbar;
