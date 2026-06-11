"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
    const [isLoading, setIsLoading] = useState(true);
    const [count, setCount] = useState(0);

    useEffect(() => {
        document.body.style.overflow = "hidden";

        const interval = setInterval(() => {
            setCount(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(() => {
                        setIsLoading(false);
                        document.body.style.overflow = "auto";
                    }, 300);
                    return 100;
                }
                return prev + Math.floor(Math.random() * 12) + 3;
            });
        }, 60);

        return () => {
            clearInterval(interval);
            document.body.style.overflow = "auto";
        };
    }, []);

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    key="preloader"
                    exit={{ y: "-100%" }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                        position: "fixed",
                        inset: 0,
                        zIndex: 9999,
                        background: "var(--bg-primary)",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        style={{ textAlign: "center" }}
                    >
                        {/* Folio Logo Mark */}
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.5 }}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: "6px",
                                marginBottom: "32px",
                            }}
                        >
                            <div style={{ width: "8px", height: "24px", background: "var(--pink)", borderRadius: "2px" }} />
                            <div style={{ width: "18px", height: "18px", background: "var(--accent)", borderRadius: "50%" }} />
                        </motion.div>

                        {/* Counter */}
                        <div style={{
                            fontFamily: "var(--font-display)",
                            fontSize: "clamp(4rem, 10vw, 8rem)",
                            fontWeight: 800,
                            lineHeight: 1,
                            color: "var(--text-primary)",
                            letterSpacing: "-0.04em",
                        }}>
                            {Math.min(count, 100)}
                        </div>

                        <div style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.72rem",
                            letterSpacing: "0.25em",
                            textTransform: "uppercase",
                            color: "var(--text-tertiary)",
                            marginTop: "16px",
                            fontWeight: 500,
                        }}>
                            Loading Portfolio
                        </div>

                        {/* Progress Bar */}
                        <div style={{
                            width: "200px",
                            height: "3px",
                            background: "rgba(17, 16, 41, 0.06)",
                            marginTop: "28px",
                            position: "relative",
                            overflow: "hidden",
                            borderRadius: "2px",
                        }}>
                            <motion.div
                                style={{
                                    height: "100%",
                                    background: "var(--accent)",
                                    boxShadow: "0 0 12px rgba(76, 64, 247, 0.4)",
                                    width: `${Math.min(count, 100)}%`,
                                    transition: "width 0.1s ease",
                                    borderRadius: "2px",
                                }}
                            />
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
