import React, { useState, useEffect } from "react";

export const Navbar = ({
    logo = "VirtualAI",
    links = ["Home", "Features", "Pricing", "Blog"],
    ctaText = "Get Started",
    accent = "#6366f1",
    bg = "#0f172a",
    color = "#ffffff",
    onCtaClick = () => { },
    onLinkClick = () => { }
}) => {
    const [active, setActive] = useState(links[0]);
    const [hoveredLink, setHoveredLink] = useState(null);
    const [ctaHovered, setCtaHovered] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    const alpha = (hex, op) => {
        const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
        return "rgba(" + r + "," + g + "," + b + "," + op + ")";
    };

    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 640);
        check();
        window.addEventListener("resize", check);
        return () => window.removeEventListener("resize", check);
    }, []);

    const handleLink = (link) => {
        setActive(link);
        setMenuOpen(false);
        onLinkClick(link);
    };

    return (
        <nav
            style={{
                background: bg,
                color: color,
                width: "100%",
                maxWidth: "720px",
                boxSizing: "border-box",
                borderRadius: "16px",
                border: "1px solid rgba(255,255,255,0.08)",
                boxShadow: "0 10px 40px rgba(0,0,0,0.4)",
                fontFamily: "system-ui, -apple-system, sans-serif",
                position: "relative"
            }}
        >
            <div style={{ padding: "0 20px", height: "64px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}>
                    <div style={{ width: "30px", height: "30px", borderRadius: "9px", background: "linear-gradient(135deg, " + accent + ", " + alpha(accent, 0.55) + ")", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px", fontWeight: "800", color: "#fff", boxShadow: "0 4px 12px " + alpha(accent, 0.4) }}>
                        {logo[0]}
                    </div>
                    <span style={{ fontSize: "16px", fontWeight: "800" }}>{logo}</span>
                </div>

                {!isMobile && (
                    <div style={{ display: "flex", gap: "4px" }}>
                        {links.map((link) => (
                            <button
                                key={link}
                                onClick={() => handleLink(link)}
                                onMouseEnter={() => setHoveredLink(link)}
                                onMouseLeave={() => setHoveredLink(null)}
                                style={{
                                    background: active === link ? alpha(accent, 0.14) : hoveredLink === link ? "rgba(255,255,255,0.05)" : "transparent",
                                    border: "none",
                                    padding: "8px 14px",
                                    borderRadius: "9px",
                                    fontSize: "14px",
                                    fontWeight: active === link ? "700" : "500",
                                    color: active === link ? accent : hoveredLink === link ? "#fff" : "rgba(255,255,255,0.55)",
                                    cursor: "pointer",
                                    fontFamily: "inherit",
                                    transition: "background 0.2s, color 0.2s"
                                }}
                            >
                                {link}
                            </button>
                        ))}
                    </div>
                )}

                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    {!isMobile && (
                        <button
                            onClick={onCtaClick}
                            onMouseEnter={() => setCtaHovered(true)}
                            onMouseLeave={() => setCtaHovered(false)}
                            style={{
                                padding: "9px 18px",
                                borderRadius: "10px",
                                border: "none",
                                background: "linear-gradient(135deg, " + accent + ", " + alpha(accent, 0.75) + ")",
                                color: "#fff",
                                fontSize: "13px",
                                fontWeight: "700",
                                cursor: "pointer",
                                fontFamily: "inherit",
                                transform: ctaHovered ? "translateY(-1px)" : "translateY(0px)",
                                boxShadow: ctaHovered ? "0 8px 20px " + alpha(accent, 0.5) : "0 4px 14px " + alpha(accent, 0.3),
                                transition: "transform 0.2s, box-shadow 0.2s"
                            }}
                        >
                            {ctaText}
                        </button>
                    )}

                    {isMobile && (
                        <button
                            onClick={() => setMenuOpen(!menuOpen)}
                            style={{ width: "38px", height: "38px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.1)", background: menuOpen ? alpha(accent, 0.14) : "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", padding: 0 }}
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={menuOpen ? accent : "#fff"} strokeWidth="2" strokeLinecap="round">
                                {menuOpen ? (
                                    <g>
                                        <line x1="6" y1="6" x2="18" y2="18" />
                                        <line x1="18" y1="6" x2="6" y2="18" />
                                    </g>
                                ) : (
                                    <g>
                                        <line x1="4" y1="7" x2="20" y2="7" />
                                        <line x1="4" y1="12" x2="20" y2="12" />
                                        <line x1="4" y1="17" x2="20" y2="17" />
                                    </g>
                                )}
                            </svg>
                        </button>
                    )}
                </div>
            </div>

            {isMobile && menuOpen && (
                <div style={{ padding: "8px 16px 16px", borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", flexDirection: "column", gap: "4px" }}>
                    {links.map((link) => (
                        <button
                            key={link}
                            onClick={() => handleLink(link)}
                            style={{ textAlign: "left", background: active === link ? alpha(accent, 0.14) : "transparent", border: "none", padding: "11px 14px", borderRadius: "9px", fontSize: "14px", fontWeight: active === link ? "700" : "500", color: active === link ? accent : "rgba(255,255,255,0.6)", cursor: "pointer", fontFamily: "inherit" }}
                        >
                            {link}
                        </button>
                    ))}
                    <button
                        onClick={onCtaClick}
                        style={{ marginTop: "8px", padding: "12px", borderRadius: "10px", border: "none", background: "linear-gradient(135deg, " + accent + ", " + alpha(accent, 0.75) + ")", color: "#fff", fontSize: "13px", fontWeight: "700", cursor: "pointer", fontFamily: "inherit" }}
                    >
                        {ctaText}
                    </button>
                </div>
            )}
        </nav>
    );
};