"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Resume", href: "#resume" },
    { name: "Contact", href: "#contact" },
];

const Footer = () => {
    const [hoveredLinkedin, setHoveredLinkedin] = useState(false);
    const [hoveredGithub, setHoveredGithub] = useState(false);
    return (
        <footer style={{
            paddingTop: "80px",
            paddingBottom: "40px",
            marginTop: "var(--section-gap)",
            position: "relative",
            background: "var(--bg-primary)",
        }}>
            {/* Top Border with Gradient */}
            <div style={{
                position: "absolute",
                top: 0,
                left: "5%",
                right: "5%",
                height: "1px",
                background: "linear-gradient(90deg, transparent, var(--border), var(--accent)30, var(--border), transparent)",
            }} />

            <div className="container">
                {/* CTA Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                        textAlign: "center",
                        marginBottom: "80px",
                    }}
                >
                    <h2 style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "clamp(2rem, 5vw, 3.5rem)",
                        fontWeight: 800,
                        color: "var(--text-primary)",
                        lineHeight: 1.1,
                        marginBottom: "16px",
                        letterSpacing: "-0.02em",
                    }}>
                        Have a project in mind<span style={{ color: "var(--accent)" }}>?</span>
                    </h2>
                    <p style={{
                        fontSize: "1.05rem",
                        color: "var(--text-secondary)",
                        maxWidth: "500px",
                        margin: "0 auto 32px",
                        fontWeight: 400,
                        lineHeight: 1.7,
                    }}>
                        Let&apos;s work together to build something extraordinary.
                    </p>
                    <motion.div whileHover={{ scale: 1.03, y: -3 }} whileTap={{ scale: 0.98 }}>
                        <Link href="#contact" style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "10px",
                            background: "var(--accent)",
                            color: "#FFFFFF",
                            padding: "16px 36px",
                            borderRadius: "14px",
                            fontWeight: 700,
                            fontSize: "0.9rem",
                            letterSpacing: "0.03em",
                            textDecoration: "none",
                            boxShadow: "0 10px 30px rgba(76, 64, 247, 0.25)",
                            transition: "box-shadow 0.3s ease",
                        }}>
                            Contact Me
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="5" y1="12" x2="19" y2="12" />
                                <polyline points="12 5 19 12 12 19" />
                            </svg>
                        </Link>
                    </motion.div>
                </motion.div>

                {/* Footer Grid */}
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "1.5fr 1fr 1fr",
                    gap: "48px",
                    marginBottom: "60px",
                }} className="footer-grid">
                    {/* Brand */}
                    <div>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                                <div style={{ width: "6px", height: "18px", background: "var(--pink)", borderRadius: "1px" }} />
                                <div style={{ width: "12px", height: "12px", background: "var(--accent)", borderRadius: "50%" }} />
                            </div>
                            <h3 style={{
                                fontFamily: "var(--font-display)",
                                fontSize: "1.5rem",
                                fontWeight: 800,
                                letterSpacing: "0.04em",
                                textTransform: "uppercase",
                                color: "var(--text-primary)",
                            }}>
                                Priyanshu<span style={{ color: "var(--accent)" }}>.</span>
                            </h3>
                        </div>
                        <p style={{
                            color: "var(--text-secondary)",
                            fontSize: "0.9rem",
                            lineHeight: 1.7,
                            maxWidth: "320px",
                            fontWeight: 400,
                        }}>
                            Electronics & Communication Engineering Student building the future with IoT and Embedded Systems.
                        </p>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h4 style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.7rem",
                            letterSpacing: "0.12em",
                            textTransform: "uppercase",
                            color: "var(--accent)",
                            marginBottom: "24px",
                            fontWeight: 700,
                        }}>Navigation</h4>
                        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                            {navLinks.map(item => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    style={{
                                        color: "var(--text-secondary)",
                                        fontSize: "0.88rem",
                                        transition: "all 0.3s ease",
                                        fontWeight: 400,
                                        textDecoration: "none",
                                    }}
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.7rem",
                            letterSpacing: "0.12em",
                            textTransform: "uppercase",
                            color: "var(--accent)",
                            marginBottom: "24px",
                            fontWeight: 700,
                        }}>Contact</h4>
                        <div style={{ display: "flex", flexDirection: "column", gap: "12px", color: "var(--text-secondary)", fontSize: "0.88rem", fontWeight: 400 }}>
                            <a href="mailto:priyanshurawat655@gmail.com" style={{ textDecoration: "none", color: "inherit", transition: "color 0.3s" }}>
                                priyanshurawat655@gmail.com
                            </a>
                            <a href="tel:+919628032027" style={{ textDecoration: "none", color: "inherit", transition: "color 0.3s" }}>
                                +91-9628032027
                            </a>
                            <span>Lucknow, Uttar Pradesh, India</span>
                        </div>

                        <div style={{ display: "flex", gap: "12px", marginTop: "24px" }}>
                            <motion.a
                                href="https://www.linkedin.com/in/priyanshu-rawat-a71863295"
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.1, y: -2 }}
                                onMouseEnter={() => setHoveredLinkedin(true)}
                                onMouseLeave={() => setHoveredLinkedin(false)}
                                style={{
                                    width: "40px", height: "40px", borderRadius: "10px",
                                    border: "1px solid var(--border)",
                                    borderColor: hoveredLinkedin ? "var(--accent)" : "var(--border)",
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    color: "var(--text-secondary)",
                                    transition: "all 0.3s ease",
                                    background: "var(--bg-secondary)",
                                }}
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                            </motion.a>
                            <motion.a
                                href="https://github.com/Priyanshu-96-rawat"
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.1, y: -2 }}
                                onMouseEnter={() => setHoveredGithub(true)}
                                onMouseLeave={() => setHoveredGithub(false)}
                                style={{
                                    width: "40px", height: "40px", borderRadius: "10px",
                                    border: "1px solid var(--border)",
                                    borderColor: hoveredGithub ? "var(--accent)" : "var(--border)",
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    color: "var(--text-secondary)",
                                    transition: "all 0.3s ease",
                                    background: "var(--bg-secondary)",
                                }}
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>
                            </motion.a>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div style={{
                    borderTop: "1px solid var(--border)",
                    paddingTop: "24px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "12px",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.72rem",
                    letterSpacing: "0.04em",
                    color: "var(--text-tertiary)",
                }}>
                    <span>© {new Date().getFullYear()} Priyanshu. All rights reserved.</span>
                    <span>Designed & Built with Next.js</span>
                </div>
            </div>

            <style jsx global>{`
                @media (max-width: 768px) {
                    .footer-grid {
                        grid-template-columns: 1fr !important;
                        gap: 40px !important;
                    }
                }
            `}</style>
        </footer>
    );
};

export default Footer;
