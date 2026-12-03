import React, { useState, useEffect, useRef } from "react";

export const ScrollArea = ({
    title = "Recent Activity",
    items = [
        { title: "New component generated", text: "Your Button component is ready to use in any React project.", time: "2m ago" },
        { title: "Team member joined", text: "Sarah Kim accepted your invite and joined the workspace.", time: "18m ago" },
        { title: "Deployment succeeded", text: "Version 2.4.1 was deployed to production without errors.", time: "1h ago" },
        { title: "Comment on Navbar", text: "Jordan left feedback about the mobile menu spacing.", time: "3h ago" },
        { title: "Plan upgraded", text: "Your workspace is now on the Pro plan with priority support.", time: "5h ago" },
        { title: "Weekly report ready", text: "Your usage summary for the past 7 days is available to view.", time: "Yesterday" },
        { title: "Theme updated", text: "The accent color was changed across 12 components.", time: "Yesterday" },
        { title: "Backup completed", text: "All project files were backed up successfully.", time: "2 days ago" }
    ],
    children = null,
    autoHide = true,
    showFades = true,
    accent = "#6366f1",
    bg = "#0f172a",
    color = "#ffffff",
    width = "400px",
    height = "340px"
}) => {
    const scrollRef = useRef(null);
    const dragRef = useRef({ startY: 0, startScroll: 0 });
    const timerRef = useRef(null);
    const [thumb, setThumb] = useState({ height: 0, top: 0, show: false });
    const [edges, setEdges] = useState({ atTop: true, atBottom: false });
    const [hovered, setHovered] = useState(false);
    const [scrolling, setScrolling] = useState(false);
    const [dragging, setDragging] = useState(false);
    const [thumbHovered, setThumbHovered] = useState(false);
    const [hoveredItem, setHoveredItem] = useState(null);

    const alpha = (hex, op) => {
        const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
        return "rgba(" + r + "," + g + "," + b + "," + op + ")";
    };

    const update = () => {
        const el = scrollRef.current;
        if (!el) return;
        const sh = el.scrollHeight;
        const ch = el.clientHeight;
        const st = el.scrollTop;
        if (sh <= ch) {
            setThumb({ height: 0, top: 0, show: false });
            setEdges({ atTop: true, atBottom: true });
            return;
        }
        const th = Math.max((ch / sh) * ch, 36);
        const maxTop = ch - th;
        const top = (st / (sh - ch)) * maxTop;
        setThumb({ height: th, top: top, show: true });
        setEdges({ atTop: st <= 1, atBottom: st >= sh - ch - 1 });
    };

    useEffect(() => {
        update();
        window.addEventListener("resize", update);
        return () => {
            window.removeEventListener("resize", update);
            if (timerRef.current) clearTimeout(timerRef.current);
        };
    }, [items, children, height]);

    const handleScroll = () => {
        update();
        setScrolling(true);
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => setScrolling(false), 900);
    };

    useEffect(() => {
        if (!dragging) return;
        const onMove = (e) => {
            const el = scrollRef.current;
            if (!el) return;
            const ch = el.clientHeight;
            const sh = el.scrollHeight;
            const th = Math.max((ch / sh) * ch, 36);
            const ratio = (sh - ch) / (ch - th);
            el.scrollTop = dragRef.current.startScroll + (e.clientY - dragRef.current.startY) * ratio;
        };
        const onUp = () => setDragging(false);
        window.addEventListener("mousemove", onMove);
        window.addEventListener("mouseup", onUp);
        return () => {
            window.removeEventListener("mousemove", onMove);
            window.removeEventListener("mouseup", onUp);
        };
    }, [dragging]);

    const startDrag = (e) => {
        e.preventDefault();
        dragRef.current = { startY: e.clientY, startScroll: scrollRef.current ? scrollRef.current.scrollTop : 0 };
        setDragging(true);
    };

    const visible = thumb.show && (!autoHide || hovered || scrolling || dragging);

    return (
        <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                width: width,
                maxWidth: "100%",
                boxSizing: "border-box",
                background: bg,
                color: color,
                borderRadius: "20px",
                border: "1px solid " + (hovered ? alpha(accent, 0.3) : "rgba(255,255,255,0.08)"),
                boxShadow: "0 10px 40px rgba(0,0,0,0.4)",
                fontFamily: "system-ui, -apple-system, sans-serif",
                overflow: "hidden",
                position: "relative",
                transition: "border 0.25s"
            }}
        >
            {title && (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: accent, boxShadow: "0 0 10px " + alpha(accent, 0.8) }} />
                        <span style={{ fontSize: "14px", fontWeight: "700" }}>{title}</span>
                    </div>
                    {!children && (
                        <span style={{ fontSize: "11px", fontWeight: "700", padding: "3px 10px", borderRadius: "20px", background: alpha(accent, 0.14), color: accent }}>
                            {items.length}
                        </span>
                    )}
                </div>
            )}

            <div style={{ position: "relative", height: height }}>
                <div
                    ref={scrollRef}
                    onScroll={handleScroll}
                    style={{
                        height: "100%",
                        overflowY: "auto",
                        overflowX: "hidden",
                        boxSizing: "border-box",
                        padding: "12px 18px 12px 12px",
                        scrollbarWidth: "none",
                        msOverflowStyle: "none"
                    }}
                >
                    {children ? (
                        children
                    ) : (
                        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                            {items.map((item, i) => (
                                <div
                                    key={i}
                                    onMouseEnter={() => setHoveredItem(i)}
                                    onMouseLeave={() => setHoveredItem(null)}
                                    style={{
                                        display: "flex",
                                        gap: "12px",
                                        padding: "12px",
                                        borderRadius: "12px",
                                        background: hoveredItem === i ? alpha(accent, 0.08) : "transparent",
                                        border: "1px solid " + (hoveredItem === i ? alpha(accent, 0.2) : "transparent"),
                                        transition: "background 0.2s, border 0.2s"
                                    }}
                                >
                                    <div style={{ width: "34px", height: "34px", flexShrink: 0, borderRadius: "10px", background: "linear-gradient(135deg, " + accent + ", " + alpha(accent, 0.5) + ")", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: "800", color: "#fff" }}>
                                        {item.title[0]}
                                    </div>
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <div style={{ display: "flex", justifyContent: "space-between", gap: "8px", marginBottom: "3px" }}>
                                            <span style={{ fontSize: "13px", fontWeight: "700" }}>{item.title}</span>
                                            <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.35)", whiteSpace: "nowrap" }}>{item.time}</span>
                                        </div>
                                        <div style={{ fontSize: "12px", lineHeight: 1.6, color: "rgba(255,255,255,0.5)" }}>{item.text}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {showFades && (
                    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "28px", pointerEvents: "none", background: "linear-gradient(to bottom, " + bg + ", transparent)", opacity: edges.atTop ? 0 : 1, transition: "opacity 0.25s" }} />
                )}
                {showFades && (
                    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "28px", pointerEvents: "none", background: "linear-gradient(to top, " + bg + ", transparent)", opacity: edges.atBottom ? 0 : 1, transition: "opacity 0.25s" }} />
                )}

                <div
                    style={{
                        position: "absolute",
                        top: "6px",
                        bottom: "6px",
                        right: "4px",
                        width: "8px",
                        opacity: visible ? 1 : 0,
                        pointerEvents: visible ? "auto" : "none",
                        transition: "opacity 0.3s"
                    }}
                >
                    <div
                        onMouseDown={startDrag}
                        onMouseEnter={() => setThumbHovered(true)}
                        onMouseLeave={() => setThumbHovered(false)}
                        style={{
                            position: "absolute",
                            top: thumb.top + "px",
                            left: 0,
                            width: "100%",
                            height: thumb.height + "px",
                            borderRadius: "10px",
                            cursor: "grab",
                            background: dragging || thumbHovered ? accent : alpha(accent, 0.55),
                            boxShadow: dragging || thumbHovered ? "0 0 12px " + alpha(accent, 0.6) : "none",
                            transition: "background 0.2s, box-shadow 0.2s"
                        }}
                    />
                </div>
            </div>
        </div>
    );
};