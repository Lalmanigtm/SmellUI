import React, { useState } from "react";

export const Card = ({
    image = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
    tag = "Travel",
    title = "Discover the Hidden Peaks",
    description = "A breathtaking journey through untouched landscapes and snow-capped summits.",
    author = "Alex Morgan",
    date = "Dec 2, 2026",
    buttonText = "Read More",
    accent = "#6366f1",
    bg = "#0f172a",
    color = "#ffffff",
    width = "320px",
    showImage = true,
    onClick = () => { }
}) => {
    const [hovered, setHovered] = useState(false);
    const [liked, setLiked] = useState(false);

    const alpha = (hex, op) => {
        const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
        return "rgba(" + r + "," + g + "," + b + "," + op + ")";
    };

    return (
        <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                background: bg,
                color: color,
                width: width,
                borderRadius: "20px",
                overflow: "hidden",
                position: "relative",
                fontFamily: "system-ui, -apple-system, sans-serif",
                border: "1px solid " + (hovered ? alpha(accent, 0.35) : "rgba(255,255,255,0.08)"),
                boxShadow: hovered ? "0 16px 48px rgba(0,0,0,0.5)" : "0 10px 40px rgba(0,0,0,0.4)",
                transform: hovered ? "translateY(-4px)" : "translateY(0px)",
                transition: "transform 0.25s, box-shadow 0.25s, border 0.25s"
            }}
        >
            {showImage && (
                <div style={{ position: "relative", width: "100%", height: "180px", overflow: "hidden" }}>
                    <img
                        src={image}
                        alt={title}
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            display: "block",
                            transform: hovered ? "scale(1.06)" : "scale(1)",
                            transition: "transform 0.4s ease"
                        }}
                    />
                    <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 60%)" }} />
                    {tag && (
                        <div style={{ position: "absolute", top: "12px", left: "12px", padding: "4px 10px", borderRadius: "20px", background: alpha(accent, 0.85), fontSize: "10px", fontWeight: "700", color: "#fff", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                            {tag}
                        </div>
                    )}
                    <button
                        onClick={() => setLiked(!liked)}
                        style={{
                            position: "absolute",
                            top: "10px",
                            right: "10px",
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            border: "1px solid rgba(255,255,255,0.15)",
                            background: "rgba(0,0,0,0.4)",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            padding: 0
                        }}
                    >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill={liked ? "#e11d48" : "none"} stroke={liked ? "#e11d48" : "#fff"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
                        </svg>
                    </button>
                </div>
            )}

            <div style={{ padding: "18px" }}>
                <h3 style={{ fontSize: "16px", fontWeight: "700", margin: "0 0 8px", lineHeight: 1.4 }}>{title}</h3>
                <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.5)", lineHeight: 1.65, margin: "0 0 16px" }}>{description}</p>

                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                    <div style={{ width: "30px", height: "30px", borderRadius: "50%", background: "linear-gradient(135deg, " + accent + ", " + alpha(accent, 0.5) + ")", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: "800", color: "#fff" }}>
                        {author[0]}
                    </div>
                    <div>
                        <div style={{ fontSize: "12px", fontWeight: "600" }}>{author}</div>
                        <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)" }}>{date}</div>
                    </div>
                </div>

                <button
                    onClick={onClick}
                    style={{
                        width: "100%",
                        padding: "11px",
                        borderRadius: "10px",
                        border: "none",
                        background: "linear-gradient(135deg, " + accent + ", " + alpha(accent, 0.7) + ")",
                        color: "#fff",
                        fontSize: "13px",
                        fontWeight: "700",
                        cursor: "pointer",
                        fontFamily: "inherit",
                        boxShadow: hovered ? "0 6px 20px " + alpha(accent, 0.45) : "0 4px 14px " + alpha(accent, 0.25),
                        transition: "box-shadow 0.25s"
                    }}
                >
                    {buttonText}
                </button>
            </div>
        </div>
    );
};
