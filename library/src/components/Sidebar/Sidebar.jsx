import React, { useState } from "react";

export const Sidebar = ({
    brand = "VirtualAI",
    items = [
        { id: "dashboard", label: "Dashboard", icon: "grid", badge: "" },
        { id: "projects", label: "Projects", icon: "folder", badge: "4" },
        { id: "analytics", label: "Analytics", icon: "chart", badge: "" },
        { id: "messages", label: "Messages", icon: "mail", badge: "12" },
        { id: "settings", label: "Settings", icon: "gear", badge: "" }
    ],
    userName = "Alex Morgan",
    userRole = "Product Designer",
    defaultActive = "dashboard",
    collapsible = true,
    defaultCollapsed = false,
    accent = "#6366f1",
    bg = "#0f172a",
    color = "#ffffff",
    height = "400px",
    onItemClick = () => { }
}) => {
    const [active, setActive] = useState(defaultActive);
    const [collapsed, setCollapsed] = useState(defaultCollapsed);
    const [hovered, setHovered] = useState(null);

    const alpha = (hex, op) => {
        const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
        return "rgba(" + r + "," + g + "," + b + "," + op + ")";
    };

    const renderIcon = (name, stroke) => {
        const common = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: stroke, strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };
        if (name === "grid") {
            return (
                <svg {...common}>
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                    <rect x="14" y="14" width="7" height="7" rx="1" />
                </svg>
            );
        }
        if (name === "folder") {
            return (
                <svg {...common}>
                    <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                </svg>
            );
        }
        if (name === "chart") {
            return (
                <svg {...common}>
                    <line x1="6" y1="20" x2="6" y2="12" />
                    <line x1="12" y1="20" x2="12" y2="5" />
                    <line x1="18" y1="20" x2="18" y2="9" />
                </svg>
            );
        }
        if (name === "mail") {
            return (
                <svg {...common}>
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <polyline points="3,7 12,13 21,7" />
                </svg>
            );
        }
        if (name === "gear") {
            return (
                <svg {...common}>
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" />
                </svg>
            );
        }
        return (
            <svg {...common}>
                <circle cx="12" cy="12" r="9" />
            </svg>
        );
    };

    const handleClick = (item) => {
        setActive(item.id);
        onItemClick(item);
    };

    return (
        <div
            style={{
                width: collapsed ? "76px" : "250px",
                height: height,
                boxSizing: "border-box",
                background: bg,
                color: color,
                borderRadius: "20px",
                border: "1px solid rgba(255,255,255,0.08)",
                boxShadow: "0 10px 40px rgba(0,0,0,0.4)",
                fontFamily: "system-ui, -apple-system, sans-serif",
                display: "flex",
                flexDirection: "column",
                padding: "16px 12px",
                position: "relative",
                overflow: "hidden",
                transition: "width 0.3s ease"
            }}
        >
            <div style={{ display: "flex", alignItems: "center", justifyContent: collapsed ? "center" : "space-between", padding: "0 6px 16px", borderBottom: "1px solid rgba(255,255,255,0.06)", marginBottom: "14px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <div style={{ width: "32px", height: "32px", flexShrink: 0, borderRadius: "10px", background: "linear-gradient(135deg, " + accent + ", " + alpha(accent, 0.55) + ")", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px", fontWeight: "800", color: "#fff", boxShadow: "0 4px 12px " + alpha(accent, 0.4) }}>
                        {brand[0]}
                    </div>
                    {!collapsed && <span style={{ fontSize: "16px", fontWeight: "800", whiteSpace: "nowrap" }}>{brand}</span>}
                </div>
                {collapsible && !collapsed && (
                    <button
                        onClick={() => setCollapsed(true)}
                        style={{ width: "28px", height: "28px", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.1)", background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", padding: 0 }}
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="15,6 9,12 15,18" />
                        </svg>
                    </button>
                )}
            </div>

            {collapsible && collapsed && (
                <button
                    onClick={() => setCollapsed(false)}
                    style={{ width: "100%", height: "30px", marginBottom: "10px", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.1)", background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", padding: 0 }}
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9,6 15,12 9,18" />
                    </svg>
                </button>
            )}

            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "4px", overflowY: "auto" }}>
                {items.map((item) => {
                    const isActive = active === item.id;
                    const isHovered = hovered === item.id;
                    const iconColor = isActive ? accent : isHovered ? "#fff" : "rgba(255,255,255,0.55)";
                    return (
                        <button
                            key={item.id}
                            onClick={() => handleClick(item)}
                            onMouseEnter={() => setHovered(item.id)}
                            onMouseLeave={() => setHovered(null)}
                            style={{
                                position: "relative",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: collapsed ? "center" : "flex-start",
                                gap: "12px",
                                width: "100%",
                                padding: collapsed ? "11px 0" : "11px 12px",
                                borderRadius: "12px",
                                border: "none",
                                background: isActive ? alpha(accent, 0.14) : isHovered ? "rgba(255,255,255,0.05)" : "transparent",
                                color: isActive ? accent : isHovered ? "#fff" : "rgba(255,255,255,0.6)",
                                fontSize: "14px",
                                fontWeight: isActive ? "700" : "500",
                                fontFamily: "inherit",
                                cursor: "pointer",
                                textAlign: "left",
                                transition: "background 0.2s, color 0.2s"
                            }}
                        >
                            {isActive && (
                                <div style={{ position: "absolute", left: 0, top: "20%", bottom: "20%", width: "3px", borderRadius: "0 3px 3px 0", background: accent }} />
                            )}
                            <span style={{ display: "flex", flexShrink: 0 }}>{renderIcon(item.icon, iconColor)}</span>
                            {!collapsed && <span style={{ flex: 1, whiteSpace: "nowrap" }}>{item.label}</span>}
                            {!collapsed && item.badge && (
                                <span style={{ padding: "2px 8px", borderRadius: "20px", background: isActive ? accent : "rgba(255,255,255,0.1)", color: "#fff", fontSize: "11px", fontWeight: "700" }}>
                                    {item.badge}
                                </span>
                            )}
                        </button>
                    );
                })}
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: collapsed ? "center" : "flex-start", gap: "10px", padding: "14px 6px 0", marginTop: "10px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <div style={{ width: "34px", height: "34px", flexShrink: 0, borderRadius: "50%", background: "linear-gradient(135deg, " + accent + ", " + alpha(accent, 0.5) + ")", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: "800", color: "#fff" }}>
                    {userName[0]}
                </div>
                {!collapsed && (
                    <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: "13px", fontWeight: "700", whiteSpace: "nowrap" }}>{userName}</div>
                        <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)", whiteSpace: "nowrap" }}>{userRole}</div>
                    </div>
                )}
            </div>
        </div>
    );
};