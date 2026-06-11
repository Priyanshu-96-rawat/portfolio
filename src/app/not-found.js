"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function NotFound() {
    return (
        <div style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "40px",
        }}>
            <div>
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                    style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "clamp(6rem, 15vw, 12rem)",
                        fontWeight: 800,
                        lineHeight: 1,
                        color: "var(--border)",
                        letterSpacing: "-0.04em",
                        userSelect: "none",
                    }}
                >
                    404
                </motion.div>

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "2rem",
                        fontWeight: 700,
                        marginBottom: "16px",
                        marginTop: "-16px",
                    }}
                >
                    Signal <span style={{ color: "var(--accent)" }}>Lost</span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    style={{
                        color: "var(--text-secondary)",
                        fontSize: "1rem",
                        marginBottom: "32px",
                        maxWidth: "400px",
                        marginLeft: "auto",
                        marginRight: "auto",
                    }}
                >
                    The page you're looking for doesn't exist or has been moved.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                >
                    <Link href="/" className="btn-primary">
                        Return Home →
                    </Link>
                </motion.div>
            </div>
        </div>
    );
}
