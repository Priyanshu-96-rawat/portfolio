"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1, delayChildren: 0.2 },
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

export default function ContactSection() {
    const [formState, setFormState] = useState("idle");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");
    const [focusedField, setFocusedField] = useState(null);
    const [hoveredContactIdx, setHoveredContactIdx] = useState(null);
    const [hoveredSocialIdx, setHoveredSocialIdx] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormState("submitting");

        const to = "priyanshurawat655@gmail.com";
        const sub = encodeURIComponent(subject || "Portfolio Contact");
        const body = encodeURIComponent(
            `Hi Priyanshu,\n\n${message}\n\n---\nFrom: ${name}\nEmail: ${email}`
        );

        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${sub}&body=${body}`;
        window.open(gmailUrl, "_blank");

        setFormState("success");
        setTimeout(() => {
            setFormState("idle");
            setName(""); setEmail(""); setSubject(""); setMessage("");
        }, 3000);
    };

    const inputStyle = (fieldName) => ({
        width: "100%",
        background: "var(--bg-secondary)",
        border: `1.5px solid ${focusedField === fieldName ? "var(--accent)" : "var(--border)"}`,
        borderRadius: "12px",
        padding: "16px 20px",
        color: "var(--text-primary)",
        fontSize: "0.92rem",
        fontFamily: "var(--font-body)",
        outline: "none",
        transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
        fontWeight: 400,
        boxShadow: focusedField === fieldName ? "0 0 0 4px rgba(76, 64, 247, 0.08)" : "none",
    });

    const labelStyle = {
        display: "block",
        fontFamily: "var(--font-mono)",
        fontSize: "0.65rem",
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        color: "var(--text-secondary)",
        marginBottom: "10px",
        fontWeight: 600,
    };

    return (
        <section id="contact" style={{ paddingTop: "100px", paddingBottom: "100px", position: "relative" }}>
            {/* Decorative sensor pattern */}
            <div style={{
                position: "absolute",
                bottom: "5%",
                left: "-4%",
                width: "320px",
                height: "320px",
                opacity: 0.03,
                pointerEvents: "none",
                zIndex: 0,
                transform: "rotate(-20deg)",
            }}>
                <Image
                    src="/images/sensor-pattern.png"
                    alt=""
                    fill
                    style={{ objectFit: "contain" }}
                    sizes="320px"
                />
            </div>
            <div className="container" style={{ position: "relative", zIndex: 1 }}>
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                    <div className="section-label">Contact</div>
                    <h2 className="section-title">
                        Let's Work<br />Together<span style={{ color: "var(--accent)" }}>.</span>
                    </h2>
                    <p className="section-subtitle">
                        Have an exciting project or want to collaborate? Drop me a line.
                    </p>
                </motion.div>

                <div style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1.2fr",
                    gap: "64px",
                    alignItems: "start",
                    marginTop: "20px",
                }} className="contact-grid">
                    {/* Left: Contact Info */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
                            {[
                                { label: "Email", value: "priyanshurawat655@gmail.com", href: "mailto:priyanshurawat655@gmail.com", icon: "✉️" },
                                { label: "Phone", value: "+91-9628032027", href: "tel:+919628032027", icon: "📱" },
                                { label: "Location", value: "Lucknow, Uttar Pradesh, India", href: null, icon: "📍" },
                            ].map((contact, i) => (
                                <motion.div
                                    key={i}
                                    variants={itemVariants}
                                    whileHover={{ x: 6 }}
                                    onMouseEnter={() => setHoveredContactIdx(i)}
                                    onMouseLeave={() => setHoveredContactIdx(null)}
                                    style={{
                                        padding: "24px 28px",
                                        background: "var(--bg-secondary)",
                                        border: "1px solid var(--border)",
                                        borderColor: hoveredContactIdx === i ? "var(--accent)" : "var(--border)",
                                        borderRadius: "16px",
                                        boxShadow: "0 4px 15px rgba(17, 16, 41, 0.02)",
                                        cursor: "default",
                                        transition: "border-color 0.3s ease",
                                    }}
                                >
                                    <div style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "12px",
                                        marginBottom: "10px",
                                    }}>
                                        <span style={{ fontSize: "1.1rem" }}>{contact.icon}</span>
                                        <span style={{
                                            fontFamily: "var(--font-mono)",
                                            fontSize: "0.65rem",
                                            letterSpacing: "0.1em",
                                            textTransform: "uppercase",
                                            color: "var(--text-tertiary)",
                                            fontWeight: 600,
                                        }}>{contact.label}</span>
                                    </div>
                                    {contact.href ? (
                                        <a
                                            href={contact.href}
                                            style={{
                                                fontSize: "1.05rem",
                                                fontWeight: 600,
                                                color: "var(--text-primary)",
                                                textDecoration: "none",
                                                transition: "color 0.3s ease",
                                                wordBreak: "break-all",
                                            }}
                                        >{contact.value}</a>
                                    ) : (
                                        <p style={{ fontSize: "1.05rem", fontWeight: 600, color: "var(--text-primary)", wordBreak: "break-all" }}>{contact.value}</p>
                                    )}
                                </motion.div>
                            ))}
                        </div>

                        {/* Social Links */}
                        <motion.div
                            variants={itemVariants}
                            style={{ marginTop: "32px" }}
                        >
                            <div style={{
                                fontFamily: "var(--font-mono)",
                                fontSize: "0.65rem",
                                letterSpacing: "0.1em",
                                textTransform: "uppercase",
                                color: "var(--text-tertiary)",
                                marginBottom: "16px",
                                fontWeight: 600,
                             }}>Find me on</div>
                            <div style={{ display: "flex", gap: "12px" }}>
                                {[
                                    { label: "LinkedIn", url: "https://linkedin.com/in/priyanshu-rawat-a71863295" },
                                    { label: "GitHub", url: "https://github.com/Priyanshu-96-rawat" },
                                ].map((social, i) => (
                                    <motion.a
                                        key={i}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ scale: 1.05, y: -3 }}
                                        onMouseEnter={() => setHoveredSocialIdx(i)}
                                        onMouseLeave={() => setHoveredSocialIdx(null)}
                                        whileTap={{ scale: 0.98 }}
                                        style={{
                                            padding: "12px 24px",
                                            fontSize: "0.8rem",
                                            borderRadius: "12px",
                                            border: "1px solid var(--border)",
                                            borderColor: hoveredSocialIdx === i ? "var(--accent)" : "var(--border)",
                                            background: "var(--bg-secondary)",
                                            color: "var(--text-primary)",
                                            textDecoration: "none",
                                            fontWeight: 600,
                                            transition: "border-color 0.3s ease",
                                        }}
                                    >{social.label} ↗</motion.a>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right: Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div className="contact-form-card">
                            <h3 style={{
                                fontFamily: "var(--font-display)",
                                fontSize: "1.3rem",
                                fontWeight: 700,
                                color: "var(--text-primary)",
                                marginBottom: "28px",
                            }}>Send me a message</h3>

                            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }} className="contact-form-row">
                                    <div>
                                        <label style={labelStyle}>Name</label>
                                        <input
                                            type="text"
                                            required
                                            placeholder="Your name"
                                            style={inputStyle("name")}
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            onFocus={() => setFocusedField("name")}
                                            onBlur={() => setFocusedField(null)}
                                        />
                                    </div>
                                    <div>
                                        <label style={labelStyle}>Email</label>
                                        <input
                                            type="email"
                                            required
                                            placeholder="your@email.com"
                                            style={inputStyle("email")}
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            onFocus={() => setFocusedField("email")}
                                            onBlur={() => setFocusedField(null)}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label style={labelStyle}>Subject</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="Project Inquiry"
                                        style={inputStyle("subject")}
                                        value={subject}
                                        onChange={(e) => setSubject(e.target.value)}
                                        onFocus={() => setFocusedField("subject")}
                                        onBlur={() => setFocusedField(null)}
                                    />
                                </div>

                                <div>
                                    <label style={labelStyle}>Message</label>
                                    <textarea
                                        required
                                        rows="5"
                                        placeholder="Tell me about your project..."
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        style={{ ...inputStyle("message"), resize: "none" }}
                                        onFocus={() => setFocusedField("message")}
                                        onBlur={() => setFocusedField(null)}
                                    />
                                </div>

                                <motion.button
                                    type="submit"
                                    disabled={formState !== "idle"}
                                    whileHover={{ scale: 1.02, y: -2 }}
                                    whileTap={{ scale: 0.98 }}
                                    style={{
                                        width: "100%",
                                        padding: "16px",
                                        borderRadius: "12px",
                                        fontSize: "0.9rem",
                                        fontWeight: 700,
                                        letterSpacing: "0.03em",
                                        cursor: formState !== "idle" ? "default" : "pointer",
                                        transition: "all 0.3s ease",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        gap: "8px",
                                        marginTop: "8px",
                                        ...(formState === "success"
                                            ? {
                                                background: "var(--tertiary)",
                                                color: "#FFFFFF",
                                                border: "none",
                                                boxShadow: "0 8px 25px rgba(0, 191, 166, 0.3)",
                                            }
                                            : {
                                                background: "var(--accent)",
                                                color: "#FFFFFF",
                                                border: "none",
                                                boxShadow: "0 8px 25px rgba(76, 64, 247, 0.25)",
                                                opacity: formState === "submitting" ? 0.7 : 1,
                                            }),
                                    }}
                                >
                                    {formState === "idle" && (
                                        <>
                                            Send Message
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <line x1="5" y1="12" x2="19" y2="12" />
                                                <polyline points="12 5 19 12 12 19" />
                                            </svg>
                                        </>
                                    )}
                                    {formState === "submitting" && "Sending..."}
                                    {formState === "success" && "Message Sent! ✓"}
                                </motion.button>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </div>

            <style jsx global>{`
                .contact-form-card {
                    padding: 36px 40px;
                    background: var(--bg-secondary);
                    border: 1px solid var(--border);
                    border-radius: 20px;
                    box-shadow: 0 8px 30px rgba(17, 16, 41, 0.04);
                }
                @media (max-width: 768px) {
                    .contact-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
                    .contact-form-row { grid-template-columns: 1fr !important; gap: 20px !important; }
                }
                @media (max-width: 480px) {
                    .contact-form-card {
                        padding: 24px 20px !important;
                        border-radius: 16px !important;
                    }
                }
            `}</style>
        </section>
    );
}
