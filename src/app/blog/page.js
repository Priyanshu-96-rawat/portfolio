"use client";

import { motion } from "framer-motion";

const blogPosts = [
    {
        id: 1,
        title: "Building IoT Solutions with ESP32",
        excerpt: "A deep dive into why ESP32 is the go-to microcontroller for modern IoT applications.",
        date: "Oct 2025",
        readTime: "5 min",
        tags: ["IoT", "ESP32"],
    },
    {
        id: 2,
        title: "Introduction to Embedded C Programming",
        excerpt: "Understanding memory management, pointers, and hardware register manipulation.",
        date: "Sep 2025",
        readTime: "8 min",
        tags: ["C", "Firmware"],
    },
    {
        id: 3,
        title: "My Journey in Electronics Engineering",
        excerpt: "Reflecting on the challenges and milestones in the field of ECE.",
        date: "Aug 2025",
        readTime: "4 min",
        tags: ["Career", "Personal"],
    },
];

export default function Blog() {
    return (
        <div style={{ paddingTop: "120px" }}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="section-label">Insights</div>
                    <h2 className="section-title">
                        Articles &<br />Thoughts<span style={{ color: "var(--accent)" }}>.</span>
                    </h2>
                    <p className="section-subtitle" style={{ marginBottom: "60px" }}>
                        Sharing knowledge, project breakdowns, and perspectives on emerging tech.
                    </p>
                </motion.div>

                <div style={{ display: "flex", flexDirection: "column" }}>
                    {blogPosts.map((post, i) => (
                        <motion.article
                            key={post.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            style={{
                                display: "grid",
                                gridTemplateColumns: "120px 1fr auto",
                                alignItems: "start",
                                gap: "32px",
                                padding: "36px 0",
                                borderBottom: "1px solid var(--border)",
                                cursor: "pointer",
                                transition: "all 0.3s ease",
                            }}
                            className="blog-row"
                        >
                            <div style={{
                                fontFamily: "var(--font-mono)",
                                fontSize: "0.8rem",
                                color: "var(--text-tertiary)",
                            }}>
                                <div>{post.date}</div>
                                <div style={{ marginTop: "4px" }}>{post.readTime}</div>
                            </div>

                            <div>
                                <h3 style={{
                                    fontFamily: "var(--font-display)",
                                    fontSize: "1.5rem",
                                    fontWeight: 700,
                                    color: "var(--text-primary)",
                                    marginBottom: "8px",
                                    transition: "color 0.3s ease",
                                }}>{post.title}</h3>
                                <p style={{
                                    fontSize: "0.95rem",
                                    color: "var(--text-secondary)",
                                    fontWeight: 300,
                                    lineHeight: 1.6,
                                }}>{post.excerpt}</p>
                            </div>

                            <div style={{ display: "flex", gap: "8px", flexShrink: 0 }}>
                                {post.tags.map((tag) => (
                                    <span key={tag} style={{
                                        fontFamily: "var(--font-mono)",
                                        fontSize: "0.65rem",
                                        letterSpacing: "0.1em",
                                        textTransform: "uppercase",
                                        color: "var(--accent)",
                                        background: "var(--accent-subtle)",
                                        padding: "4px 10px",
                                        borderRadius: "4px",
                                    }}>{tag}</span>
                                ))}
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>

            <style jsx global>{`
        @media (max-width: 768px) {
          .blog-row { grid-template-columns: 1fr !important; gap: 12px !important; }
        }
      `}</style>
        </div>
    );
}
