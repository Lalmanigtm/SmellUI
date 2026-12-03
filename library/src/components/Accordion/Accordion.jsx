import React, { useState } from "react";

export const Accordion = ({
    items = [
        { title: "What is VirtualAI?", content: "VirtualAI is a platform that helps you generate polished UI components in seconds, ready to drop into any React project." },
        { title: "How does pricing work?", content: "Choose a plan that fits your team. You can upgrade, downgrade, or cancel at any time with no hidden fees." },
        { title: "Can I customize components?", content: "Yes. Every component accepts props for colors, text, and size, so you can match your brand without touching the code." },
        { title: "Is support included?", content: "All plans include email support, and Pro plans get priority responses within a few hours." }
    ],
    allowMultiple = false,
    defaultOpen = 0,
    accent = "#6366f1",
    bg = "#0f172a",
    color = "#ffffff",
    width = "560px"
}) => {
    const [openItems, setOpenItems] = useState(defaultOpen === null || defaultOpen === undefined ? [] : [defaultOpen]);
    const [hovered, setHovered] = useState(null);

    const alpha = (hex, op) => {
        const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
        return "rgba(" + r + "," + g + "," + b + "," + op + ")";
    };

    const toggle = (i) => {
        if (openItems.includes(i)) {
            setOpenItems(openItems.filter((x) => x !== i));
        } else if (allowMultiple) {
            setOpenItems(openItems.concat([i]));
        } else {
            setOpenItems([i]);
        }
    };

    return (
        <div
            style={{
                width: width,
                maxWidth: "100%",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                fontFamily: "system-ui, -apple-system, sans-serif",
                color: color
            }}
        >
            {items.map((item, i) => {
                const isOpen = openItems.includes(i);
                const isHovered = hovered === i;
                return (
                    <div
                        key={i}
                        onMouseEnter={() => setHovered(i)}
                        onMouseLeave={() => setHovered(null)}
                        style={{
                            background: bg,
                            borderRadius: "16px",
                            overflow: "hidden",
                            border: "1px solid " + (isOpen ? alpha(accent, 0.4) : isHovered ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.08)"),
                            boxShadow: isOpen ? "0 10px 40px rgba(0,0,0,0.4)" : "0 4px 16px rgba(0,0,0,0.25)",
                            transition: "border 0.25s, box-shadow 0.25s"
                        }}
                    >
                        <button
                            onClick={() => toggle(i)}
                            style={{
                                width: "100%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: "12px",
                                padding: "18px 20px",
                                background: isOpen ? alpha(accent, 0.08) : "transparent",
                                border: "none",
                                cursor: "pointer",
                                textAlign: "left",
                                fontFamily: "inherit",
                                fontSize: "15px",
                                fontWeight: "700",
                                color: isOpen ? accent : color,
                                transition: "background 0.25s, color 0.25s"
                            }}
                        >
                            <span>{item.title}</span>
                            <span
                                style={{
                                    flexShrink: 0,
                                    width: "28px",
                                    height: "28px",
                                    borderRadius: "50%",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    background: isOpen ? alpha(accent, 0.18) : "rgba(255,255,255,0.06)",
                                    transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                                    transition: "transform 0.3s, background 0.25s"
                                }}
                            >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={isOpen ? accent : "#fff"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="6,9 12,15 18,9" />
                                </svg>
                            </span>
                        </button>

                        <div
                            style={{
                                maxHeight: isOpen ? "300px" : "0px",
                                opacity: isOpen ? 1 : 0,
                                overflow: "hidden",
                                transition: "max-height 0.35s ease, opacity 0.3s ease"
                            }}
                        >
                            <div
                                style={{
                                    padding: "4px 20px 20px",
                                    fontSize: "14px",
                                    lineHeight: 1.7,
                                    color: "rgba(255,255,255,0.6)"
                                }}
                            >
                                {item.content}
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};