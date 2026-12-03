var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.js
var index_exports = {};
__export(index_exports, {
  Accordion: () => Accordion,
  Button: () => Button,
  Card: () => Card,
  Navbar: () => Navbar,
  ScrollArea: () => ScrollArea,
  Sidebar: () => Sidebar
});
module.exports = __toCommonJS(index_exports);

// src/components/Card/Card.jsx
var import_react = __toESM(require("react"), 1);
var import_jsx_runtime = require("react/jsx-runtime");
var Card = ({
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
  onClick = () => {
  }
}) => {
  const [hovered, setHovered] = (0, import_react.useState)(false);
  const [liked, setLiked] = (0, import_react.useState)(false);
  const alpha = (hex, op) => {
    const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    return "rgba(" + r + "," + g + "," + b + "," + op + ")";
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "div",
    {
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
      style: {
        background: bg,
        color,
        width,
        borderRadius: "20px",
        overflow: "hidden",
        position: "relative",
        fontFamily: "system-ui, -apple-system, sans-serif",
        border: "1px solid " + (hovered ? alpha(accent, 0.35) : "rgba(255,255,255,0.08)"),
        boxShadow: hovered ? "0 16px 48px rgba(0,0,0,0.5)" : "0 10px 40px rgba(0,0,0,0.4)",
        transform: hovered ? "translateY(-4px)" : "translateY(0px)",
        transition: "transform 0.25s, box-shadow 0.25s, border 0.25s"
      },
      children: [
        showImage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { position: "relative", width: "100%", height: "180px", overflow: "hidden" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "img",
            {
              src: image,
              alt: title,
              style: {
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
                transform: hovered ? "scale(1.06)" : "scale(1)",
                transition: "transform 0.4s ease"
              }
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 60%)" } }),
          tag && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { position: "absolute", top: "12px", left: "12px", padding: "4px 10px", borderRadius: "20px", background: alpha(accent, 0.85), fontSize: "10px", fontWeight: "700", color: "#fff", textTransform: "uppercase", letterSpacing: "0.5px" }, children: tag }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => setLiked(!liked),
              style: {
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
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: "15", height: "15", viewBox: "0 0 24 24", fill: liked ? "#e11d48" : "none", stroke: liked ? "#e11d48" : "#fff", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" }) })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { padding: "18px" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { style: { fontSize: "16px", fontWeight: "700", margin: "0 0 8px", lineHeight: 1.4 }, children: title }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { fontSize: "13px", color: "rgba(255,255,255,0.5)", lineHeight: 1.65, margin: "0 0 16px" }, children: description }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { width: "30px", height: "30px", borderRadius: "50%", background: "linear-gradient(135deg, " + accent + ", " + alpha(accent, 0.5) + ")", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: "800", color: "#fff" }, children: author[0] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: "12px", fontWeight: "600" }, children: author }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: "11px", color: "rgba(255,255,255,0.4)" }, children: date })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick,
              style: {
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
              },
              children: buttonText
            }
          )
        ] })
      ]
    }
  );
};

// src/components/Navbar/Navbar.jsx
var import_react2 = __toESM(require("react"), 1);
var import_jsx_runtime2 = require("react/jsx-runtime");
var Navbar = ({
  logo = "VirtualAI",
  links = ["Home", "Features", "Pricing", "Blog"],
  ctaText = "Get Started",
  accent = "#6366f1",
  bg = "#0f172a",
  color = "#ffffff",
  onCtaClick = () => {
  },
  onLinkClick = () => {
  }
}) => {
  const [active, setActive] = (0, import_react2.useState)(links[0]);
  const [hoveredLink, setHoveredLink] = (0, import_react2.useState)(null);
  const [ctaHovered, setCtaHovered] = (0, import_react2.useState)(false);
  const [menuOpen, setMenuOpen] = (0, import_react2.useState)(false);
  const [isMobile, setIsMobile] = (0, import_react2.useState)(false);
  const alpha = (hex, op) => {
    const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    return "rgba(" + r + "," + g + "," + b + "," + op + ")";
  };
  (0, import_react2.useEffect)(() => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    "nav",
    {
      style: {
        background: bg,
        color,
        width: "100%",
        maxWidth: "720px",
        boxSizing: "border-box",
        borderRadius: "16px",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "0 10px 40px rgba(0,0,0,0.4)",
        fontFamily: "system-ui, -apple-system, sans-serif",
        position: "relative"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { padding: "0 20px", height: "64px", display: "flex", alignItems: "center", justifyContent: "space-between" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { width: "30px", height: "30px", borderRadius: "9px", background: "linear-gradient(135deg, " + accent + ", " + alpha(accent, 0.55) + ")", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px", fontWeight: "800", color: "#fff", boxShadow: "0 4px 12px " + alpha(accent, 0.4) }, children: logo[0] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { fontSize: "16px", fontWeight: "800" }, children: logo })
          ] }),
          !isMobile && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { display: "flex", gap: "4px" }, children: links.map((link) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              onClick: () => handleLink(link),
              onMouseEnter: () => setHoveredLink(link),
              onMouseLeave: () => setHoveredLink(null),
              style: {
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
              },
              children: link
            },
            link
          )) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: "10px" }, children: [
            !isMobile && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "button",
              {
                onClick: onCtaClick,
                onMouseEnter: () => setCtaHovered(true),
                onMouseLeave: () => setCtaHovered(false),
                style: {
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
                },
                children: ctaText
              }
            ),
            isMobile && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "button",
              {
                onClick: () => setMenuOpen(!menuOpen),
                style: { width: "38px", height: "38px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.1)", background: menuOpen ? alpha(accent, 0.14) : "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", padding: 0 },
                children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: menuOpen ? accent : "#fff", strokeWidth: "2", strokeLinecap: "round", children: menuOpen ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("g", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("line", { x1: "6", y1: "6", x2: "18", y2: "18" }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("line", { x1: "18", y1: "6", x2: "6", y2: "18" })
                ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("g", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("line", { x1: "4", y1: "7", x2: "20", y2: "7" }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("line", { x1: "4", y1: "12", x2: "20", y2: "12" }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("line", { x1: "4", y1: "17", x2: "20", y2: "17" })
                ] }) })
              }
            )
          ] })
        ] }),
        isMobile && menuOpen && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { padding: "8px 16px 16px", borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", flexDirection: "column", gap: "4px" }, children: [
          links.map((link) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              onClick: () => handleLink(link),
              style: { textAlign: "left", background: active === link ? alpha(accent, 0.14) : "transparent", border: "none", padding: "11px 14px", borderRadius: "9px", fontSize: "14px", fontWeight: active === link ? "700" : "500", color: active === link ? accent : "rgba(255,255,255,0.6)", cursor: "pointer", fontFamily: "inherit" },
              children: link
            },
            link
          )),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              onClick: onCtaClick,
              style: { marginTop: "8px", padding: "12px", borderRadius: "10px", border: "none", background: "linear-gradient(135deg, " + accent + ", " + alpha(accent, 0.75) + ")", color: "#fff", fontSize: "13px", fontWeight: "700", cursor: "pointer", fontFamily: "inherit" },
              children: ctaText
            }
          )
        ] })
      ]
    }
  );
};

// src/components/Button/Button.jsx
var import_react3 = __toESM(require("react"), 1);
var import_jsx_runtime3 = require("react/jsx-runtime");
var Button = ({
  text = "Get Started",
  accent = "#6366f1",
  color = "#ffffff",
  variant = "solid",
  size = "md",
  disabled = false,
  loading = false,
  fullWidth = false,
  onClick = () => {
  }
}) => {
  const [hovered, setHovered] = (0, import_react3.useState)(false);
  const [pressed, setPressed] = (0, import_react3.useState)(false);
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
      color,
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
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
    "button",
    {
      onClick,
      disabled: isOff,
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => {
        setHovered(false);
        setPressed(false);
      },
      onMouseDown: () => setPressed(true),
      onMouseUp: () => setPressed(false),
      style: {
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
      },
      children: [
        loading && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "3", strokeLinecap: "round", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("circle", { cx: "12", cy: "12", r: "9", opacity: "0.25" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M21 12a9 9 0 0 0-9-9", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("animateTransform", { attributeName: "transform", type: "rotate", from: "0 12 12", to: "360 12 12", dur: "0.8s", repeatCount: "indefinite" }) })
        ] }),
        loading ? "Loading..." : text
      ]
    }
  );
};

// src/components/Accordion/Accordion.jsx
var import_react4 = __toESM(require("react"), 1);
var import_jsx_runtime4 = require("react/jsx-runtime");
var Accordion = ({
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
  const [openItems, setOpenItems] = (0, import_react4.useState)(defaultOpen === null || defaultOpen === void 0 ? [] : [defaultOpen]);
  const [hovered, setHovered] = (0, import_react4.useState)(null);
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
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
    "div",
    {
      style: {
        width,
        maxWidth: "100%",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        fontFamily: "system-ui, -apple-system, sans-serif",
        color
      },
      children: items.map((item, i) => {
        const isOpen = openItems.includes(i);
        const isHovered = hovered === i;
        return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
          "div",
          {
            onMouseEnter: () => setHovered(i),
            onMouseLeave: () => setHovered(null),
            style: {
              background: bg,
              borderRadius: "16px",
              overflow: "hidden",
              border: "1px solid " + (isOpen ? alpha(accent, 0.4) : isHovered ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.08)"),
              boxShadow: isOpen ? "0 10px 40px rgba(0,0,0,0.4)" : "0 4px 16px rgba(0,0,0,0.25)",
              transition: "border 0.25s, box-shadow 0.25s"
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
                "button",
                {
                  onClick: () => toggle(i),
                  style: {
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
                  },
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: item.title }),
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                      "span",
                      {
                        style: {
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
                        },
                        children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: isOpen ? accent : "#fff", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("polyline", { points: "6,9 12,15 18,9" }) })
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                "div",
                {
                  style: {
                    maxHeight: isOpen ? "300px" : "0px",
                    opacity: isOpen ? 1 : 0,
                    overflow: "hidden",
                    transition: "max-height 0.35s ease, opacity 0.3s ease"
                  },
                  children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                    "div",
                    {
                      style: {
                        padding: "4px 20px 20px",
                        fontSize: "14px",
                        lineHeight: 1.7,
                        color: "rgba(255,255,255,0.6)"
                      },
                      children: item.content
                    }
                  )
                }
              )
            ]
          },
          i
        );
      })
    }
  );
};

// src/components/ScrollArea/ScrollArea.jsx
var import_react5 = __toESM(require("react"), 1);
var import_jsx_runtime5 = require("react/jsx-runtime");
var ScrollArea = ({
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
  const scrollRef = (0, import_react5.useRef)(null);
  const dragRef = (0, import_react5.useRef)({ startY: 0, startScroll: 0 });
  const timerRef = (0, import_react5.useRef)(null);
  const [thumb, setThumb] = (0, import_react5.useState)({ height: 0, top: 0, show: false });
  const [edges, setEdges] = (0, import_react5.useState)({ atTop: true, atBottom: false });
  const [hovered, setHovered] = (0, import_react5.useState)(false);
  const [scrolling, setScrolling] = (0, import_react5.useState)(false);
  const [dragging, setDragging] = (0, import_react5.useState)(false);
  const [thumbHovered, setThumbHovered] = (0, import_react5.useState)(false);
  const [hoveredItem, setHoveredItem] = (0, import_react5.useState)(null);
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
    const th = Math.max(ch / sh * ch, 36);
    const maxTop = ch - th;
    const top = st / (sh - ch) * maxTop;
    setThumb({ height: th, top, show: true });
    setEdges({ atTop: st <= 1, atBottom: st >= sh - ch - 1 });
  };
  (0, import_react5.useEffect)(() => {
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
  (0, import_react5.useEffect)(() => {
    if (!dragging) return;
    const onMove = (e) => {
      const el = scrollRef.current;
      if (!el) return;
      const ch = el.clientHeight;
      const sh = el.scrollHeight;
      const th = Math.max(ch / sh * ch, 36);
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
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
    "div",
    {
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
      style: {
        width,
        maxWidth: "100%",
        boxSizing: "border-box",
        background: bg,
        color,
        borderRadius: "20px",
        border: "1px solid " + (hovered ? alpha(accent, 0.3) : "rgba(255,255,255,0.08)"),
        boxShadow: "0 10px 40px rgba(0,0,0,0.4)",
        fontFamily: "system-ui, -apple-system, sans-serif",
        overflow: "hidden",
        position: "relative",
        transition: "border 0.25s"
      },
      children: [
        title && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", borderBottom: "1px solid rgba(255,255,255,0.06)" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: "10px" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { style: { width: "8px", height: "8px", borderRadius: "50%", background: accent, boxShadow: "0 0 10px " + alpha(accent, 0.8) } }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { style: { fontSize: "14px", fontWeight: "700" }, children: title })
          ] }),
          !children && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { style: { fontSize: "11px", fontWeight: "700", padding: "3px 10px", borderRadius: "20px", background: alpha(accent, 0.14), color: accent }, children: items.length })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: { position: "relative", height }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "div",
            {
              ref: scrollRef,
              onScroll: handleScroll,
              style: {
                height: "100%",
                overflowY: "auto",
                overflowX: "hidden",
                boxSizing: "border-box",
                padding: "12px 18px 12px 12px",
                scrollbarWidth: "none",
                msOverflowStyle: "none"
              },
              children: children ? children : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { style: { display: "flex", flexDirection: "column", gap: "6px" }, children: items.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
                "div",
                {
                  onMouseEnter: () => setHoveredItem(i),
                  onMouseLeave: () => setHoveredItem(null),
                  style: {
                    display: "flex",
                    gap: "12px",
                    padding: "12px",
                    borderRadius: "12px",
                    background: hoveredItem === i ? alpha(accent, 0.08) : "transparent",
                    border: "1px solid " + (hoveredItem === i ? alpha(accent, 0.2) : "transparent"),
                    transition: "background 0.2s, border 0.2s"
                  },
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { style: { width: "34px", height: "34px", flexShrink: 0, borderRadius: "10px", background: "linear-gradient(135deg, " + accent + ", " + alpha(accent, 0.5) + ")", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: "800", color: "#fff" }, children: item.title[0] }),
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: { flex: 1, minWidth: 0 }, children: [
                      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", gap: "8px", marginBottom: "3px" }, children: [
                        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { style: { fontSize: "13px", fontWeight: "700" }, children: item.title }),
                        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { style: { fontSize: "11px", color: "rgba(255,255,255,0.35)", whiteSpace: "nowrap" }, children: item.time })
                      ] }),
                      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { style: { fontSize: "12px", lineHeight: 1.6, color: "rgba(255,255,255,0.5)" }, children: item.text })
                    ] })
                  ]
                },
                i
              )) })
            }
          ),
          showFades && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { style: { position: "absolute", top: 0, left: 0, right: 0, height: "28px", pointerEvents: "none", background: "linear-gradient(to bottom, " + bg + ", transparent)", opacity: edges.atTop ? 0 : 1, transition: "opacity 0.25s" } }),
          showFades && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { style: { position: "absolute", bottom: 0, left: 0, right: 0, height: "28px", pointerEvents: "none", background: "linear-gradient(to top, " + bg + ", transparent)", opacity: edges.atBottom ? 0 : 1, transition: "opacity 0.25s" } }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "div",
            {
              style: {
                position: "absolute",
                top: "6px",
                bottom: "6px",
                right: "4px",
                width: "8px",
                opacity: visible ? 1 : 0,
                pointerEvents: visible ? "auto" : "none",
                transition: "opacity 0.3s"
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "div",
                {
                  onMouseDown: startDrag,
                  onMouseEnter: () => setThumbHovered(true),
                  onMouseLeave: () => setThumbHovered(false),
                  style: {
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
                  }
                }
              )
            }
          )
        ] })
      ]
    }
  );
};

// src/components/Sidebar/Sidebar.jsx
var import_react6 = __toESM(require("react"), 1);
var import_jsx_runtime6 = require("react/jsx-runtime");
var Sidebar = ({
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
  onItemClick = () => {
  }
}) => {
  const [active, setActive] = (0, import_react6.useState)(defaultActive);
  const [collapsed, setCollapsed] = (0, import_react6.useState)(defaultCollapsed);
  const [hovered, setHovered] = (0, import_react6.useState)(null);
  const alpha = (hex, op) => {
    const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    return "rgba(" + r + "," + g + "," + b + "," + op + ")";
  };
  const renderIcon = (name, stroke) => {
    const common = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke, strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };
    if (name === "grid") {
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("svg", { ...common, children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("rect", { x: "3", y: "3", width: "7", height: "7", rx: "1" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("rect", { x: "14", y: "3", width: "7", height: "7", rx: "1" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("rect", { x: "3", y: "14", width: "7", height: "7", rx: "1" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("rect", { x: "14", y: "14", width: "7", height: "7", rx: "1" })
      ] });
    }
    if (name === "folder") {
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("svg", { ...common, children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" }) });
    }
    if (name === "chart") {
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("svg", { ...common, children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("line", { x1: "6", y1: "20", x2: "6", y2: "12" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("line", { x1: "12", y1: "20", x2: "12", y2: "5" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("line", { x1: "18", y1: "20", x2: "18", y2: "9" })
      ] });
    }
    if (name === "mail") {
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("svg", { ...common, children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("rect", { x: "3", y: "5", width: "18", height: "14", rx: "2" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("polyline", { points: "3,7 12,13 21,7" })
      ] });
    }
    if (name === "gear") {
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("svg", { ...common, children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("circle", { cx: "12", cy: "12", r: "3" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: "M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" })
      ] });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("svg", { ...common, children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("circle", { cx: "12", cy: "12", r: "9" }) });
  };
  const handleClick = (item) => {
    setActive(item.id);
    onItemClick(item);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
    "div",
    {
      style: {
        width: collapsed ? "76px" : "250px",
        height,
        boxSizing: "border-box",
        background: bg,
        color,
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
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { style: { display: "flex", alignItems: "center", justifyContent: collapsed ? "center" : "space-between", padding: "0 6px 16px", borderBottom: "1px solid rgba(255,255,255,0.06)", marginBottom: "14px" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: "10px" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { style: { width: "32px", height: "32px", flexShrink: 0, borderRadius: "10px", background: "linear-gradient(135deg, " + accent + ", " + alpha(accent, 0.55) + ")", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px", fontWeight: "800", color: "#fff", boxShadow: "0 4px 12px " + alpha(accent, 0.4) }, children: brand[0] }),
            !collapsed && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { style: { fontSize: "16px", fontWeight: "800", whiteSpace: "nowrap" }, children: brand })
          ] }),
          collapsible && !collapsed && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "button",
            {
              onClick: () => setCollapsed(true),
              style: { width: "28px", height: "28px", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.1)", background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", padding: 0 },
              children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "#fff", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("polyline", { points: "15,6 9,12 15,18" }) })
            }
          )
        ] }),
        collapsible && collapsed && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          "button",
          {
            onClick: () => setCollapsed(false),
            style: { width: "100%", height: "30px", marginBottom: "10px", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.1)", background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", padding: 0 },
            children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "#fff", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("polyline", { points: "9,6 15,12 9,18" }) })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { style: { flex: 1, display: "flex", flexDirection: "column", gap: "4px", overflowY: "auto" }, children: items.map((item) => {
          const isActive = active === item.id;
          const isHovered = hovered === item.id;
          const iconColor = isActive ? accent : isHovered ? "#fff" : "rgba(255,255,255,0.55)";
          return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
            "button",
            {
              onClick: () => handleClick(item),
              onMouseEnter: () => setHovered(item.id),
              onMouseLeave: () => setHovered(null),
              style: {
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
              },
              children: [
                isActive && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { style: { position: "absolute", left: 0, top: "20%", bottom: "20%", width: "3px", borderRadius: "0 3px 3px 0", background: accent } }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { style: { display: "flex", flexShrink: 0 }, children: renderIcon(item.icon, iconColor) }),
                !collapsed && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { style: { flex: 1, whiteSpace: "nowrap" }, children: item.label }),
                !collapsed && item.badge && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { style: { padding: "2px 8px", borderRadius: "20px", background: isActive ? accent : "rgba(255,255,255,0.1)", color: "#fff", fontSize: "11px", fontWeight: "700" }, children: item.badge })
              ]
            },
            item.id
          );
        }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { style: { display: "flex", alignItems: "center", justifyContent: collapsed ? "center" : "flex-start", gap: "10px", padding: "14px 6px 0", marginTop: "10px", borderTop: "1px solid rgba(255,255,255,0.06)" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { style: { width: "34px", height: "34px", flexShrink: 0, borderRadius: "50%", background: "linear-gradient(135deg, " + accent + ", " + alpha(accent, 0.5) + ")", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: "800", color: "#fff" }, children: userName[0] }),
          !collapsed && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { style: { minWidth: 0 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { style: { fontSize: "13px", fontWeight: "700", whiteSpace: "nowrap" }, children: userName }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { style: { fontSize: "11px", color: "rgba(255,255,255,0.4)", whiteSpace: "nowrap" }, children: userRole })
          ] })
        ] })
      ]
    }
  );
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Accordion,
  Button,
  Card,
  Navbar,
  ScrollArea,
  Sidebar
});
//# sourceMappingURL=index.cjs.map