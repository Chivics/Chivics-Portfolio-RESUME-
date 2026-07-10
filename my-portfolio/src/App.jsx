import { useState, useEffect } from "react";
import {
  Code2, Globe, Briefcase, Mail, MapPin, Monitor, Terminal,
  Layers, Database, Wrench, MessageSquare, ArrowRight, Menu, X,
  Award, BookOpen, ExternalLink, CheckCircle2, GraduationCap,
  Phone, Clock,
} from "lucide-react";

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const C = "#22d3ee"; // cyan accent
const A = "#fbbf24"; // amber accent
const bg = ["#020617", "#030712", "#0a0f1e", "#0f172a"]; // bg[0]=darkest
const bd = ["#1e293b", "#334155"]; // borders
const tx = ["#f1f5f9", "#cbd5e1", "#94a3b8", "#64748b", "#475569", "#334155"]; // text

// ─── NAVIGATION ───────────────────────────────────────────────────────────────
const LINKS = ["about", "skills", "projects", "experience", "certifications", "contact"];

// ─── TYPEWRITER ROLES ─────────────────────────────────────────────────────────
const ROLES = ["Full Stack Developer", "Web Manager", "Freelancer", "CS Student"];

// ─── SKILLS DATA ──────────────────────────────────────────────────────────────
const SKILLS = {
  frontend: [
    { n: "HTML5 & CSS3", v: 88, I: Monitor },
    { n: "Tailwind CSS", v: 82, I: Layers },
    { n: "JavaScript", v: 65, I: Terminal },
    { n: "React.js", v: 55, I: Code2 },
  ],
  tools: [
    { n: "Web Management", v: 90, I: Globe },
    { n: "WordPress / CMS", v: 75, I: Database },
    { n: "Google Workspace", v: 88, I: Wrench },
    { n: "DNS · SSL · Domains", v: 80, I: Globe },
  ],
  professional: [
    { n: "Community Management", v: 85, I: MessageSquare },
    { n: "Customer Service", v: 88, I: Phone },
    { n: "Admin Support", v: 85, I: Briefcase },
    { n: "Technical Docs", v: 70, I: BookOpen },
  ],
};

// ─── PROJECTS DATA ────────────────────────────────────────────────────────────
const PROJECTS = [
  {
    id: 1,
    title: "ND3 Services Website",
    desc: "Complete 9-page static rebuild using HTML5 and Tailwind CSS for an LA-based care services company. Sunrise-themed design, shared asset architecture, and domain reputation restoration from 14 VirusTotal vendor flags.",
    tags: ["HTML5", "Tailwind CSS", "Web Design", "Domain Repair"],
    type: "freelance",
    feat: true,
    yr: "2025",
  },
  {
    id: 2,
    title: "New Day Services Platform",
    desc: "Ongoing web infrastructure management — DNS/SSL, WordPress maintenance, malware remediation, content updates, and admin support for a California care services company.",
    tags: ["Web Management", "DNS/SSL", "WordPress"],
    type: "freelance",
    feat: false,
    yr: "2025",
  },
  {
    id: 3,
    title: "Tailwind CSS Calculator",
    desc: "Functional calculator built entirely with Tailwind utility classes, demonstrating responsive UI architecture and clean component design from Speedlink Academy training.",
    tags: ["HTML5", "Tailwind CSS", "UI Design"],
    type: "training",
    feat: false,
    yr: "2026",
  },
  {
    id: 4,
    title: "Insurance Landing Page",
    desc: "Responsive product landing page with mobile-first Tailwind CSS — custom navbar, hero section, features grid, testimonials, and call-to-action components.",
    tags: ["HTML5", "Tailwind CSS", "Responsive Design"],
    type: "training",
    feat: false,
    yr: "2026",
  },
];

// ─── EXPERIENCE DATA ──────────────────────────────────────────────────────────
const EXPS = [
  {
    role: "Administrative Support Assistant",
    co: "New Day Services ILS & SLS",
    loc: "Los Angeles, CA · Remote",
    pd: "2025 – Present",
    desc: "Manage web infrastructure, provide technical troubleshooting, and support admin operations for a California care services company. Rebuilt nd3services.com and resolved critical domain reputation issues.",
    I: Briefcase,
  },
  {
    role: "Marketing Team Lead",
    co: "New Day Feeds",
    loc: "Owerri, Nigeria  · Remote",
    pd: "2025 – Present",
    desc: "Assisted in customer engagement and relationship-building activities, Supported campaigns to increase product awareness and customer satisfaction.",
    I: Briefcase,
  },

  {
    role: "SIWES Industrial Trainee",
    co: "Speedlink Academy",
    loc: "Port Harcourt, Nigeria",
    pd: "2026",
    desc: "Full Stack Web Development programme: HTML5, CSS3, JavaScript, React, back-end development, database management, and software development principles.",
    I: GraduationCap,
  },
  {
    role: "Community Moderator",
    co: "GOMU · Web3 Project",
    loc: "Remote",
    pd: "2024",
    desc: "Managed a large online community on Discord and Telegram. Handled support, conflict resolution, and onboarding. Contributed to growth from ~$50K to over $4M market cap.",
    I: MessageSquare,
  },
  {
    role: "Community Moderator",
    co: "Baby Angel Dust · Web3 Project",
    loc: "Remote",
    pd: "2023",
    desc: "Moderated a large user community majorly resolving inquiries, handled inbound support requests , delivered accurate timely responses, and maintained community standards encouraging productive interactions between users and project leadership teams.  ",
    I: MessageSquare,
  },
];

// ─── CERTIFICATIONS DATA ──────────────────────────────────────────────────────
const CERTS = [
  {
    title: "10X Business Program",
    org: "Cardone Ventures Global Business School",
    by: "Brandon Dawson & Grant Cardone",
    yr: "2025",
    areas: ["Business Growth", "Customer Acquisition", "Marketing Systems", "Leadership", "Retention", "Operational Efficiency"],
    I: Award,
    ca: "a", // amber
  },
  {
    title: "Full Stack Web Development",
    org: "Speedlink Academy",
    by: "Industrial Training · SIWES",
    yr: "2026",
    areas: ["HTML5 & CSS3", "JavaScript & React", "Back-End Dev", "Database Mgmt", "Software Principles"],
    I: Code2,
    ca: "c", // cyan
  },
];

// ─── SECTION HEADER COMPONENT ─────────────────────────────────────────────────
function SHdr({ tag, title, center = false }) {
  return (
    <div className={center ? "text-center" : ""}>
      <div className={`flex items-center gap-3 mb-2${center ? " justify-center" : ""}`}>
        <span style={{ height: 1, width: 28, background: C, display: "block" }} />
        <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.5px", color: C, textTransform: "uppercase" }}>
          {tag}
        </span>
        <span style={{ height: 1, width: 28, background: C, display: "block" }} />
      </div>
      <h2
        className="font-black text-slate-100"
        style={{ fontSize: "clamp(28px,4vw,40px)", letterSpacing: "-1.5px", margin: 0 }}
      >
        {title}
      </h2>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  // ── State ──────────────────────────────────────────────────────────────────
  const [mOpen, setMOpen] = useState(false);
  const [act, setAct] = useState("home");
  const [sc, setSc] = useState(false);
  const [tab, setTab] = useState("frontend");
  const [fil, setFil] = useState("all");
  const [ri, setRi] = useState(0);
  const [dis, setDis] = useState("");
  const [typ, setTyp] = useState(true);

  // ── Load Montserrat Font ───────────────────────────────────────────────────
  useEffect(() => {
    const l = document.createElement("link");
    l.href =
      "https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&display=swap";
    l.rel = "stylesheet";
    document.head.appendChild(l);
  }, []);

  // ── Scroll State (for glassmorphic nav) ───────────────────────────────────
  useEffect(() => {
    const h = () => setSc(window.scrollY > 80);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  // ── Active Section Detection ───────────────────────────────────────────────
  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setAct(e.target.id); }),
      { threshold: 0.25, rootMargin: "-80px 0px 0px 0px" }
    );
    document.querySelectorAll("section[id]").forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  // ── Typewriter Effect ──────────────────────────────────────────────────────
  useEffect(() => {
    const w = ROLES[ri];
    if (typ) {
      if (dis.length < w.length) {
        const t = setTimeout(() => setDis(w.slice(0, dis.length + 1)), 85);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTyp(false), 2200);
        return () => clearTimeout(t);
      }
    } else {
      if (dis.length > 0) {
        const t = setTimeout(() => setDis(dis.slice(0, -1)), 45);
        return () => clearTimeout(t);
      } else {
        setRi((i) => (i + 1) % ROLES.length);
        setTyp(true);
      }
    }
  }, [dis, typ, ri]);

  // ── Helpers ────────────────────────────────────────────────────────────────
  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMOpen(false);
  };
  const prj = fil === "all" ? PROJECTS : PROJECTS.filter((p) => p.type === fil);
  const skl = SKILLS[tab];

  // ── Shared Style Factories ─────────────────────────────────────────────────
  const card = {
    borderRadius: 14,
    padding: 20,
    border: `1px solid ${bd[0]}`,
    background: bg[2],
    transition: "border-color 0.2s",
  };
  const tBtn = (active) => ({
    padding: "8px 18px",
    fontSize: 11,
    fontWeight: 700,
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
    transition: "all 0.2s",
    background: active ? C : "transparent",
    color: active ? bg[0] : tx[3],
    letterSpacing: "0.03em",
  });

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div
      className="text-slate-100"
      style={{ fontFamily: "'Montserrat', sans-serif", background: bg[0], minHeight: "100vh" }}
    >
      {/* Global Styles */}
      <style>{`
        @keyframes blink { 0%,100% { opacity:1 } 50% { opacity:0 } }
        @keyframes dpulse { 0%,100% { opacity:1 } 50% { opacity:.3 } }
        ::-webkit-scrollbar { width: 3px }
        ::-webkit-scrollbar-thumb { background: ${C}; border-radius: 2px }
        html { scroll-behavior: smooth }
      `}</style>

      {/* ── NAVIGATION ───────────────────────────────────────────────────── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backdropFilter: sc ? "blur(16px)" : "none",
          background: sc ? "rgba(2,6,23,0.93)" : "transparent",
          borderBottom: `1px solid ${sc ? bd[0] : "transparent"}`,
        }}
      >
        <div
          className="flex items-center justify-between"
          style={{ maxWidth: 1100, margin: "0 auto", padding: "14px 24px" }}
        >
          {/* Logo */}
          <button
            onClick={() => go("home")}
            style={{ fontWeight: 900, fontSize: 20, background: "none", border: "none", cursor: "pointer", letterSpacing: "-1px" }}
          >
            <span style={{ color: C }}>C</span>
            <span className="text-slate-100">V.</span>
          </button>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center" style={{ gap: 24 }}>
            {LINKS.map((l) => (
              <button
                key={l}
                onClick={() => go(l)}
                style={{
                  position: "relative",
                  fontWeight: 700,
                  fontSize: 10,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: act === l ? C : tx[2],
                  transition: "color 0.2s",
                  padding: "4px 0",
                }}
              >
                {l}
                {act === l && (
                  <span
                    style={{
                      position: "absolute",
                      bottom: -2,
                      left: 0,
                      right: 0,
                      height: 2,
                      background: C,
                      borderRadius: 99,
                    }}
                  />
                )}
              </button>
            ))}
            <button
              onClick={() => go("contact")}
              style={{
                background: C,
                color: bg[0],
                border: "none",
                padding: "8px 18px",
                borderRadius: 8,
                fontWeight: 800,
                fontSize: 11,
                cursor: "pointer",
                letterSpacing: "0.06em",
              }}
            >
              Hire Me
            </button>
          </div>

          {/* Hamburger */}
          <button
            className="lg:hidden"
            onClick={() => setMOpen(!mOpen)}
            style={{ background: "none", border: "none", cursor: "pointer", color: tx[2] }}
          >
            {mOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mOpen && (
          <div
            className="lg:hidden"
            style={{
              background: "rgba(2,6,23,0.98)",
              borderTop: `1px solid ${bd[0]}`,
              padding: "8px 24px 16px",
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            {LINKS.map((l) => (
              <button
                key={l}
                onClick={() => go(l)}
                style={{
                  fontWeight: 600,
                  fontSize: 13,
                  textTransform: "capitalize",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: act === l ? C : tx[2],
                  textAlign: "left",
                  padding: "9px 0",
                  transition: "color 0.2s",
                }}
              >
                {l}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section
        id="home"
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          paddingTop: 64,
          position: "relative",
          overflow: "hidden",
          background: bg[0],
        }}
      >
        {/* Background glows */}
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              top: "20%",
              right: "10%",
              width: 480,
              height: 480,
              borderRadius: "50%",
              background: "radial-gradient(circle,rgba(34,211,238,0.05),transparent 65%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "25%",
              left: "8%",
              width: 320,
              height: 320,
              borderRadius: "50%",
              background: "radial-gradient(circle,rgba(59,130,246,0.04),transparent 65%)",
            }}
          />
        </div>

        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 24px", width: "100%" }}>
          <div className="flex flex-wrap items-center justify-between" style={{ gap: 48 }}>
            {/* Left: Text */}
            <div style={{ flex: 1, minWidth: 280 }}>
              {/* Available badge */}
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 20,
                  padding: "5px 14px",
                  borderRadius: 99,
                  border: "1px solid rgba(34,211,238,0.3)",
                  background: "rgba(34,211,238,0.05)",
                  color: C,
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: "1.2px",
                  textTransform: "uppercase",
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: C,
                    animation: "dpulse 1.8s infinite",
                  }}
                />
                Available for Work
              </div>

              <p style={{ color: tx[3], fontSize: 13, fontWeight: 300, marginBottom: 4, letterSpacing: "2.5px", textTransform: "uppercase" }}>
                Hi, I'm
              </p>

              {/* Name — signature split treatment */}
              <h1
                className="font-black leading-none"
                style={{ margin: 0, marginBottom: 2, fontSize: "clamp(44px,7vw,82px)", letterSpacing: "-3px", color: tx[0] }}
              >
                CHIGA<span style={{ color: C }}>EMEZU</span>
              </h1>
              <h1
                className="font-black leading-none"
                style={{
                  margin: 0,
                  marginBottom: 6,
                  fontSize: "clamp(44px,7vw,82px)",
                  letterSpacing: "-3px",
                  WebkitTextStroke: "2.5px #22d3ee",
                  color: "transparent",
                }}
              >
                VICTORY
              </h1>
              <p style={{ color: tx[5], fontSize: 10, fontWeight: 700, letterSpacing: "3.5px", textTransform: "uppercase", marginBottom: 18 }}>
                Nzeh-Nwogu
              </p>

              {/* Typewriter */}
              <div style={{ display: "flex", alignItems: "center", gap: 3, marginBottom: 20, height: 28 }}>
                <span style={{ fontWeight: 700, fontSize: 16, color: A }}>{dis}</span>
                <span
                  style={{
                    display: "inline-block",
                    width: 2,
                    height: 18,
                    background: A,
                    animation: "blink 1s step-end infinite",
                  }}
                />
              </div>

              {/* Credential tags */}
              <div className="flex flex-wrap" style={{ gap: 8, marginBottom: 22 }}>
                {["B.Sc. Computer Science · UNIPORT", "Speedlink Academy · SIWES", "Freelance Web Dev"].map((t) => (
                  <span
                    key={t}
                    style={{
                      padding: "4px 12px",
                      fontSize: 10,
                      fontWeight: 600,
                      borderRadius: 99,
                      border: `1px solid ${bd[0]}`,
                      background: bg[3],
                      color: tx[2],
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              <p style={{ color: tx[3], fontSize: 12, lineHeight: 1.9, marginBottom: 28, maxWidth: 460 }}>
                CS student & freelance web developer from Port Harcourt, Nigeria. I build functional
                websites and digital solutions for businesses worldwide.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap" style={{ gap: 12 }}>
                <button
                  onClick={() => go("projects")}
                  className="flex items-center"
                  style={{
                    gap: 8,
                    padding: "12px 24px",
                    fontSize: 12,
                    fontWeight: 800,
                    borderRadius: 12,
                    background: C,
                    color: bg[0],
                    border: "none",
                    cursor: "pointer",
                    transition: "background 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "#67e8f9")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = C)}
                >
                  View My Work <ArrowRight size={15} />
                </button>
                <button
                  onClick={() => go("contact")}
                  className="flex items-center"
                  style={{
                    gap: 8,
                    padding: "12px 22px",
                    fontSize: 12,
                    fontWeight: 700,
                    borderRadius: 12,
                    background: "transparent",
                    color: tx[2],
                    border: `1px solid ${bd[0]}`,
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = C; e.currentTarget.style.color = C; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = bd[0]; e.currentTarget.style.color = tx[2]; }}
                >
                  Let's Talk
                </button>
              </div>
            </div>

            {/* Right: Avatar monogram */}
            <div className="hidden md:block" style={{ flexShrink: 0 }}>
              <div style={{ position: "relative" }}>
                <div style={{ position: "absolute", top: -12, left: -12, width: 40, height: 40, borderTop: `2px solid ${A}`, borderLeft: `2px solid ${A}`, borderRadius: "4px 0 0 0" }} />
                <div style={{ position: "absolute", bottom: -12, right: -12, width: 40, height: 40, borderBottom: `2px solid ${C}`, borderRight: `2px solid ${C}`, borderRadius: "0 0 4px 0" }} />
                <div
                  style={{
                    width: 256,
                    height: 256,
                    borderRadius: 20,
                    background: `linear-gradient(135deg,${bg[2]},${bd[0]})`,
                    border: `1px solid ${bd[0]}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexDirection: "column",
                  }}
                >
                  <div style={{ fontSize: 66, fontWeight: 900, color: C, lineHeight: 1 }}>CV</div>
                  <div style={{ fontSize: 10, color: bd[1], fontWeight: 700, letterSpacing: "3px", marginTop: 8, textTransform: "uppercase" }}>
                    Portfolio
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats bar */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: 24,
              marginTop: 60,
              paddingTop: 40,
              borderTop: `1px solid ${bg[3]}`,
            }}
          >
            {[{ v: "2+", l: "Years Experience" }, { v: "5+", l: "Projects Delivered" }, { v: "2", l: "US-Based Clients" }].map((s) => (
              <div key={s.l} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 32, fontWeight: 900, color: C, lineHeight: 1 }}>{s.v}</div>
                <div style={{ fontSize: 10, color: tx[4], fontWeight: 600, marginTop: 4 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────────────────────── */}
      <section id="about" style={{ padding: "96px 24px", background: bg[1] }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SHdr tag="About Me" title="Who I Am" />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
              gap: 48,
              marginTop: 48,
            }}
          >
            {/* Bio */}
            <div>
              {[
                <><span style={{ color: C, fontWeight: 600 }}>300-level Computer Science student</span> at the University of Port Harcourt (UNIPORT), currently on industrial training at Speedlink Academy mastering Full Stack Web Development.</>,
                <>Alongside my studies, I freelance as a web developer for <span style={{ color: C, fontWeight: 600 }}>Los Angeles-based care services companies</span> — managing websites, resolving technical issues, and supporting admin operations remotely.</>,
                <>I'm driven by purpose: passionate about using technology to solve real-world problems and create meaningful digital experiences for businesses worldwide.</>,
              ].map((t, i) => (
                <p key={i} style={{ color: tx[3], fontSize: 12, lineHeight: 1.9, marginBottom: 16 }}>{t}</p>
              ))}

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 24 }}>
                {[
                  { I: MapPin, t: "Port Harcourt, Nigeria" },
                  { I: Globe, t: "Remote-Friendly" },
                  { I: Briefcase, t: "Freelance & Full-Time" },
                  { I: Mail, t: "victorychigaemezu6@gmail.com" },
                ].map(({ I, t }) => (
                  <div key={t} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, color: tx[4] }}>
                    <I size={13} style={{ color: C, flexShrink: 0 }} />
                    <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{t}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Value cards */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {[
                { I: Code2, t: "Clean Code", d: "Readable, maintainable code on every project." },
                { I: Globe, t: "Web-First", d: "Fast, responsive sites for real users on any device." },
                { I: Briefcase, t: "Client-Focused", d: "Results that map directly to your business goals." },
                { I: MessageSquare, t: "Communicative", d: "Clear, consistent updates throughout every project." },
              ].map(({ I, t, d }) => (
                <div
                  key={t}
                  style={{ ...card, cursor: "default" }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(34,211,238,0.35)")}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = bd[0])}
                >
                  <I size={18} style={{ color: C, marginBottom: 10 }} />
                  <div style={{ fontSize: 13, fontWeight: 700, color: tx[0], marginBottom: 4 }}>{t}</div>
                  <div style={{ fontSize: 11, color: tx[4], lineHeight: 1.6 }}>{d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SKILLS ───────────────────────────────────────────────────────── */}
      <section id="skills" style={{ padding: "96px 24px", background: bg[0] }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SHdr tag="What I Know" title="Skills & Tools" />

          {/* Tab switcher */}
          <div
            style={{
              display: "inline-flex",
              gap: 4,
              marginTop: 32,
              marginBottom: 28,
              padding: 4,
              borderRadius: 12,
              background: bg[2],
              border: `1px solid ${bd[0]}`,
            }}
          >
            {[{ k: "frontend", l: "Frontend" }, { k: "tools", l: "Tools & Ops" }, { k: "professional", l: "Professional" }].map(({ k, l }) => (
              <button key={k} onClick={() => setTab(k)} style={tBtn(tab === k)}>{l}</button>
            ))}
          </div>

          {/* Skill cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(210px,1fr))", gap: 14 }}>
            {skl.map(({ n, v, I }) => (
              <div
                key={n}
                style={{ ...card, background: bg[1] }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(34,211,238,0.35)")}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = bd[0])}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                  <I size={17} style={{ color: C }} />
                  <span style={{ fontSize: 10, fontWeight: 700, color: bd[1] }}>{v}%</span>
                </div>
                <div style={{ fontSize: 13, fontWeight: 700, color: tx[1], marginBottom: 10 }}>{n}</div>
                <div style={{ height: 3, borderRadius: 99, background: bd[0] }}>
                  <div
                    style={{
                      height: 3,
                      borderRadius: 99,
                      background: `linear-gradient(90deg,${C},#3b82f6)`,
                      width: `${v}%`,
                      transition: "width 0.6s ease",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS ─────────────────────────────────────────────────────── */}
      <section id="projects" style={{ padding: "96px 24px", background: bg[1] }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div className="flex flex-wrap items-end justify-between" style={{ gap: 16, marginBottom: 40 }}>
            <SHdr tag="My Work" title="Featured Projects" />
            {/* Filter */}
            <div style={{ display: "inline-flex", gap: 4, padding: 4, borderRadius: 12, background: bg[2], border: `1px solid ${bd[0]}` }}>
              {[{ k: "all", l: "All" }, { k: "freelance", l: "Freelance" }, { k: "training", l: "Training" }].map(({ k, l }) => (
                <button key={k} onClick={() => setFil(k)} style={tBtn(fil === k)}>{l}</button>
              ))}
            </div>
          </div>

          {/* Project grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(290px,1fr))", gap: 16 }}>
            {prj.map((p) => (
              <div
                key={p.id}
                style={{
                  ...card,
                  background: bg[2],
                  border: `1px solid ${p.feat ? "rgba(34,211,238,0.25)" : bd[0]}`,
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  cursor: "default",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(34,211,238,0.45)")}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = p.feat ? "rgba(34,211,238,0.25)" : bd[0])}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    <span
                      style={{
                        fontSize: 9,
                        fontWeight: 700,
                        padding: "3px 10px",
                        borderRadius: 99,
                        border: `1px solid ${p.type === "freelance" ? "rgba(251,191,36,.25)" : "rgba(34,211,238,.25)"}`,
                        background: p.type === "freelance" ? "rgba(251,191,36,.06)" : "rgba(34,211,238,.06)",
                        color: p.type === "freelance" ? A : C,
                        letterSpacing: "0.5px",
                        textTransform: "uppercase",
                      }}
                    >
                      {p.type}
                    </span>
                    {p.feat && (
                      <span style={{ fontSize: 9, fontWeight: 700, color: C, background: "rgba(34,211,238,0.08)", padding: "3px 8px", borderRadius: 99 }}>
                        ★ Featured
                      </span>
                    )}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ fontSize: 9, fontWeight: 600, color: tx[5] }}>{p.yr}</span>
                    <ExternalLink size={12} style={{ color: tx[5] }} />
                  </div>
                </div>
                <h3 style={{ fontSize: 14, fontWeight: 800, color: tx[0], lineHeight: 1.3, margin: 0 }}>{p.title}</h3>
                <p style={{ fontSize: 11, color: tx[3], lineHeight: 1.8, flex: 1, margin: 0 }}>{p.desc}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {p.tags.map((g) => (
                    <span key={g} style={{ fontSize: 9, fontWeight: 600, color: tx[4], background: bg[3], border: `1px solid ${bd[0]}`, padding: "2px 8px", borderRadius: 4 }}>
                      {g}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ───────────────────────────────────────────────────── */}
      <section id="experience" style={{ padding: "96px 24px", background: bg[0] }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SHdr tag="My Journey" title="Experience" />
          <div style={{ position: "relative", marginTop: 48 }}>
            {/* Timeline line */}
            <div
              className="hidden md:block"
              style={{ position: "absolute", left: 23, top: 24, bottom: 24, width: 1, background: bd[0] }}
            />
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {EXPS.map(({ role, co, loc, pd, desc, I }) => (
                <div key={role + co} style={{ display: "flex", gap: 20 }}>
                  {/* Timeline dot */}
                  <div
                    className="hidden md:flex"
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: "50%",
                      background: bg[2],
                      border: `1px solid ${bd[0]}`,
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      color: C,
                      zIndex: 1,
                    }}
                  >
                    <I size={16} />
                  </div>

                  {/* Card */}
                  <div
                    style={{ flex: 1, borderRadius: 14, padding: 20, border: `1px solid ${bd[0]}`, background: bg[1], transition: "border-color 0.2s" }}
                    onMouseEnter={(e) => (e.currentTarget.style.borderColor = bd[1])}
                    onMouseLeave={(e) => (e.currentTarget.style.borderColor = bd[0])}
                  >
                    <div className="flex flex-wrap items-start justify-between" style={{ gap: 8, marginBottom: 6 }}>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 800, color: tx[0] }}>{role}</div>
                        <div style={{ fontSize: 11, fontWeight: 600, color: C, marginTop: 2 }}>{co}</div>
                      </div>
                      <span style={{ fontSize: 9, fontWeight: 700, color: tx[3], background: bg[3], border: `1px solid ${bd[0]}`, padding: "4px 10px", borderRadius: 8, whiteSpace: "nowrap" }}>
                        {pd}
                      </span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 10 }}>
                      <MapPin size={11} style={{ color: tx[5] }} />
                      <span style={{ fontSize: 10, color: tx[5] }}>{loc}</span>
                    </div>
                    <p style={{ fontSize: 11, color: tx[3], lineHeight: 1.8, margin: 0 }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CERTIFICATIONS ───────────────────────────────────────────────── */}
      <section id="certifications" style={{ padding: "96px 24px", background: bg[1] }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SHdr tag="Credentials" title="Certifications" />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))",
              gap: 18,
              marginTop: 48,
            }}
          >
            {CERTS.map(({ title, org, by, yr, areas, I, ca }) => (
              <div
                key={title}
                style={{
                  borderRadius: 16,
                  overflow: "hidden",
                  border: `1px solid ${ca === "a" ? "rgba(251,191,36,0.2)" : "rgba(34,211,238,0.2)"}`,
                  background: bg[0],
                }}
              >
                <div style={{ padding: 22, background: ca === "a" ? "rgba(251,191,36,0.04)" : "rgba(34,211,238,0.04)" }}>
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, marginBottom: 14 }}>
                    <div
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: 10,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: ca === "a" ? "rgba(251,191,36,0.12)" : "rgba(34,211,238,0.12)",
                        color: ca === "a" ? A : C,
                      }}
                    >
                      <I size={17} />
                    </div>
                    <span style={{ fontSize: 9, fontWeight: 700, color: tx[4], background: bg[3], border: `1px solid ${bd[0]}`, padding: "3px 10px", borderRadius: 6 }}>
                      {yr}
                    </span>
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 900, color: tx[0], marginBottom: 4 }}>{title}</div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: ca === "a" ? A : C, marginBottom: 4 }}>{org}</div>
                  <div style={{ fontSize: 10, color: tx[5] }}>{by}</div>
                </div>
                <div style={{ padding: 18, borderTop: `1px solid ${ca === "a" ? "rgba(251,191,36,0.1)" : "rgba(34,211,238,0.1)"}` }}>
                  <p style={{ fontSize: 9, fontWeight: 700, color: tx[5], textTransform: "uppercase", letterSpacing: "1.2px", marginBottom: 10 }}>
                    Key Areas
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {areas.map((a) => (
                      <span
                        key={a}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 4,
                          fontSize: 9,
                          fontWeight: 600,
                          padding: "4px 9px",
                          borderRadius: 99,
                          background: ca === "a" ? "rgba(251,191,36,0.08)" : "rgba(34,211,238,0.08)",
                          color: ca === "a" ? "#92400e" : "#0e7490",
                          border: `1px solid ${ca === "a" ? "rgba(251,191,36,0.15)" : "rgba(34,211,238,0.15)"}`,
                        }}
                      >
                        <CheckCircle2 size={8} />{a}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Education card */}
          <div
            style={{
              marginTop: 16,
              borderRadius: 14,
              padding: 20,
              border: `1px solid ${bd[0]}`,
              background: bg[0],
              display: "flex",
              alignItems: "center",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            <div style={{ width: 44, height: 44, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, background: "rgba(34,211,238,0.1)", color: C }}>
              <GraduationCap size={20} />
            </div>
            <div style={{ flex: 1, minWidth: 200 }}>
              <div style={{ fontSize: 8, fontWeight: 700, color: tx[5], textTransform: "uppercase", letterSpacing: "1.2px", marginBottom: 4 }}>Education</div>
              <div style={{ fontSize: 13, fontWeight: 800, color: tx[0] }}>Bachelor of Science (B.Sc.) in Computer Science</div>
              <div style={{ fontSize: 10, color: tx[4], marginTop: 2 }}>University of Port Harcourt (UNIPORT) · 300 Level — In Progress</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 10, fontWeight: 700, color: C, background: "rgba(34,211,238,0.08)", padding: "6px 14px", borderRadius: 8, flexShrink: 0 }}>
              <Clock size={12} /> In Progress
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ──────────────────────────────────────────────────────── */}
      <section id="contact" style={{ padding: "96px 24px", background: bg[0] }}>
        <div style={{ maxWidth: 680, margin: "0 auto", textAlign: "center" }}>
          <SHdr tag="Get In Touch" title="Let's Work Together" center />
          <p style={{ color: tx[3], fontSize: 12, lineHeight: 1.9, margin: "14px auto 36px", maxWidth: 420 }}>
            Open to freelance projects, remote roles, and collaborations. Have something in mind? Let's talk and make it happen.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 12, marginBottom: 28 }}>
            {[
              { I: Mail, l: "Email", v: "victorychigaemezu6@gmail.com" },
              { I: MapPin, l: "Location", v: "Port Harcourt, Nigeria" },
              { I: Globe, l: "Availability", v: "Remote · Worldwide" },
            ].map(({ I, l, v }) => (
              <div key={l} style={{ borderRadius: 14, padding: 18, border: `1px solid ${bd[0]}`, background: bg[1] }}>
                <div style={{ display: "flex", justifyContent: "center", marginBottom: 8 }}>
                  <I size={16} style={{ color: C }} />
                </div>
                <div style={{ fontSize: 8, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1.2px", color: tx[5], marginBottom: 4 }}>{l}</div>
                <div style={{ fontSize: 10, fontWeight: 600, color: tx[1], wordBreak: "break-all" }}>{v}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center" style={{ gap: 12 }}>
            <button
              onClick={() => (window.location.href = "mailto:victorychigaemezu6@gmail.com")}
              className="flex items-center"
              style={{ gap: 8, padding: "13px 26px", fontSize: 12, fontWeight: 800, borderRadius: 12, background: C, color: bg[0], border: "none", cursor: "pointer", transition: "background 0.2s" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#67e8f9")}
              onMouseLeave={(e) => (e.currentTarget.style.background = C)}
            >
              <Mail size={15} /> Send Me an Email
            </button>
            <button
              onClick={() => go("projects")}
              className="flex items-center"
              style={{ gap: 8, padding: "13px 22px", fontSize: 12, fontWeight: 700, borderRadius: 12, background: "transparent", color: tx[2], border: `1px solid ${bd[0]}`, cursor: "pointer", transition: "all 0.2s" }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = C; e.currentTarget.style.color = C; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = bd[0]; e.currentTarget.style.color = tx[2]; }}
            >
              View Projects <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────────────────── */}
      <footer style={{ borderTop: `1px solid ${bg[3]}`, padding: "24px", background: bg[0] }}>
        <div
          className="flex flex-wrap items-center justify-between"
          style={{ maxWidth: 1100, margin: "0 auto", gap: 16 }}
        >
          <button
            onClick={() => go("home")}
            style={{ fontWeight: 900, fontSize: 18, letterSpacing: "-1px", background: "none", border: "none", cursor: "pointer" }}
          >
            <span style={{ color: C }}>C</span>
            <span className="text-slate-100">V.</span>
          </button>
          <div style={{ fontSize: 10, color: tx[5], textAlign: "center" }}>
            © 2026 Chigaemezu Victory Nzeh-Nwogu · Built with React & Tailwind CSS
          </div>
          <div className="flex" style={{ gap: 16 }}>
            {LINKS.slice(0, 4).map((l) => (
              <button
                key={l}
                onClick={() => go(l)}
                style={{ fontSize: 10, fontWeight: 600, textTransform: "capitalize", color: tx[5], background: "none", border: "none", cursor: "pointer", transition: "color 0.2s" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = C)}
                onMouseLeave={(e) => (e.currentTarget.style.color = tx[5])}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
