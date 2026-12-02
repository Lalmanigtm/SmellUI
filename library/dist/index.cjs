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
  Button: () => Button,
  Card: () => Card,
  Navbar: () => Navbar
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Button,
  Card,
  Navbar
});
//# sourceMappingURL=index.cjs.map