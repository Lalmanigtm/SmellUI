import React, { useState } from "react";

export const Button = ({
    text = "Get Started",
    accent = "#6366f1",
    color = "#ffffff",
    variant = "solid",
    size = "md",
    disabled = false,
    loading = false,
    fullWidth = false,
    onClick = () => { }
}) => {
    const [hovered, setHovered] = useState(false);
    const [pressed, setPressed] = useState(false);

    const alpha = (hex, op) => {
        const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
        return "rgba(" + r + "," + g + "," + b + "," + op + ")";
    };

    const sizes = {
        sm: { padding: "8px 16px", fontSize: "13px" },
        md: { padding: "11px 24px", fontSize: "15px" },
        lg: { padding: "14px 32px", fontSize: "17px" }
    };

    const isOff = disabled || loading;

    const variants = {
        solid: {
            background: "linear-gradient(135deg, " + accent + ", " + alpha(accent, 0.75) + ")",
            color: color,
            border: "1px solid transparent",
            boxShadow: hovered && !isOff ? "0 8px 24px " + alpha(accent, 0.55) : "0 4px 14px " + alpha(accent, 0.4)
        },
        outline: {
            background: hovered && !isOff ? alpha(accent, 0.12) : "transparent",
            color: accent,
            border: "1px solid " + alpha(accent, 0.6),
            boxShadow: "none"
        },
        ghost: {
            background: hovered && !isOff ? alpha(accent, 0.12) : "transparent",
            color: accent,
            border: "1px solid transparent",
            boxShadow: "none"
        }
    };

    const v = variants[variant] || variants.solid;
    const s = sizes[size] || sizes.md;

    return (
        <button
            onClick={onClick}
            disabled={isOff}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => { setHovered(false); setPressed(false); }}
            onMouseDown={() => setPressed(true)}
            onMouseUp={() => setPressed(false)}
            style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                width: fullWidth ? "100%" : "auto",
                padding: s.padding,
                fontSize: s.fontSize,
                fontWeight: "700",
                fontFamily: "system-ui, -apple-system, sans-serif",
                borderRadius: "10px",
                cursor: isOff ? "not-allowed" : "pointer",
                opacity: disabled ? 0.5 : 1,
                transform: pressed && !isOff ? "scale(0.97)" : hovered && !isOff ? "translateY(-2px)" : "translateY(0px)",
                transition: "transform 0.15s, box-shadow 0.2s, background 0.2s",
                background: v.background,
                color: v.color,
                border: v.border,
                boxShadow: v.boxShadow
            }}
        >
            {loading && (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                    <circle cx="12" cy="12" r="9" opacity="0.25" />
                    <path d="M21 12a9 9 0 0 0-9-9">
                        <animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="0.8s" repeatCount="indefinite" />
                    </path>
                </svg>
            )}
            {loading ? "Loading..." : text}
        </button>
    );
};