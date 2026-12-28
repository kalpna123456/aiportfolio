import React, { useState, useEffect, useRef } from "react";
import "./App.css";

const PROJECTS_DATA = [
  {
    id: 1,
    category: "ai",
    badge: "AI • RAG",
    badgeClass: "badge-ai",
    title: "AI PDF Magic Assistant",
    desc: "Python aur React par bana intelligent AI tool jo kisi bhi PDF se sawalon ke foran jawab aur summary deta hai.",
    tech: ["Python", "React", "OpenAI"],
    liveText: "Open Live ✦",
    liveUrl: "https://mychatabox-jkob.vercel.app/",
    githubUrl: "https://github.com"
  },
  {
    id: 2,
    category: "shopping",
    badge: "Shopping",
    badgeClass: "badge-shop",
    title: "Luxury Accessories Store",
    desc: "Watches, bags aur earbuds ke liye royal e-commerce store — live search, popups aur shopping bag ke sath.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    liveText: "Visit Store ✦",
    liveUrl: "https://kalpna123456.github.io/kalpnastore/",
    githubUrl: "https://github.com"
  },
  {
    id: 3,
    category: "games",
    badge: "Game",
    badgeClass: "badge-game",
    title: "Color Catch Reflex Game",
    desc: "15-second timer, dynamic color matching aur live score system ke sath fast-paced interactive browser game.",
    tech: ["JavaScript", "Game Logic", "CSS3"],
    liveText: "Play Game ✦",
    liveUrl: "https://kalpna123456.github.io/javascriptSix/",
    githubUrl: "https://github.com"
  },
  {
    id: 4,
    category: "music",
    badge: "Music",
    badgeClass: "badge-game",
    title: "Mera Music Studio Player",
    desc: "Custom song upload, dynamic playlist management, aur delete controls ke sath modern glassmorphism music player.",
    tech: ["HTML5 Audio", "JavaScript", "CSS3"],
    liveText: "Music ✦",
    liveUrl: "https://kalpna123456.github.io/music/",
    githubUrl: "https://github.com"
  },
  {
    id: 5,
    category: "travel",
    badge: "Travel Guide",
    badgeClass: "badge-game",
    title: "Explore Tharparkar & Mithi",
    desc: "Gadhi Bhit, Karoonjhar aur Naukot Fort ki live search, category filters aur detail popups ke sath interactive travel guide.",
    tech: ["JavaScript", "Dynamic Filtering", "CSS Grid"],
    liveText: "Live Demo ✦",
    liveUrl: "https://kalpna123456.github.io/visitplace/",
    githubUrl: "https://github.com"
  },
  {
    id: 6,
    category: "more",
    badge: "Full-Stack",
    badgeClass: "badge-more",
    title: "MERN Cloud Platform",
    desc: "Node.js, Express aur MongoDB database ke sath complete full-stack application modern dashboard ke sath.",
    tech: ["MongoDB", "Express", "Node.js"],
    liveText: "Open App ✦",
    liveUrl: "https://vercel-page-five.vercel.app/",
    githubUrl: "https://github.com"
  }
];

const SERVICES_DATA = [
  {
    icon: "🤖",
    title: "AI Chatbots & Agents",
    desc: "Custom AI assistants jo aapke documents aur website visitors se smart tareeqe se baat karein.",
    url: "https://mychatabox-jkob.vercel.app/"
  },
  {
    icon: "🛍️",
    title: "Luxury Shopping Stores",
    desc: "Beautiful e-commerce websites smooth animations, cart system aur fast search ke sath.",
    url: "https://kalpna123456.github.io/kalpnastore/"
  },
  {
    icon: "🎮",
    title: "Games & Web Apps",
    desc: "Engaging JavaScript games aur full-stack MERN applications jo users ko hairan kar dein.",
    url: "https://kalpna123456.github.io/javascriptSix/"
  }
];

function App() {
  const [filter, setFilter] = useState("all");
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [statusMsg, setStatusMsg] = useState("");

  const canvasRef = useRef(null);
  const glowRef = useRef(null);

  // 1. Magic Cursor Spotlight & Sparkle Trail
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let sparkles = [];
    const colors = ["#00f5d4", "#9b5de5", "#f15bb5", "#00bbf9", "#ffffff"];

    for (let i = 0; i < 45; i++) {
      sparkles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2.5 + 0.5,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random(),
        isTrail: false
      });
    }

    const handleMouseMove = (e) => {
      if (glowRef.current) {
        glowRef.current.style.left = e.clientX + "px";
        glowRef.current.style.top = e.clientY + "px";
      }
      for (let i = 0; i < 2; i++) {
        sparkles.push({
          x: e.clientX,
          y: e.clientY,
          size: Math.random() * 3 + 1,
          vx: (Math.random() - 0.5) * 2,
          vy: (Math.random() - 0.5) * 2 - 0.5,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: 1,
          isTrail: true
        });
      }
    };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", handleResize);

    let animId;
    const animateMagic = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = sparkles.length - 1; i >= 0; i--) {
        let s = sparkles[i];
        s.x += s.vx;
        s.y += s.vy;

        if (s.isTrail) {
          s.alpha -= 0.025;
          if (s.alpha <= 0) {
            sparkles.splice(i, 1);
            continue;
          }
        } else {
          if (s.x < 0 || s.x > canvas.width) s.vx *= -1;
          if (s.y < 0 || s.y > canvas.height) s.vy *= -1;
        }

        ctx.save();
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = s.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      animId = requestAnimationFrame(animateMagic);
    };
    animateMagic();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animId);
    };
  }, []);

  // 2. Contact Form Submit (Backend + MongoDB API)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMsg("Casting signal... ⏳");

    try {
      const API_URL =
        window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
          ? "http://localhost:5000/api/contact"
          : "/api/contact";

      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (response.ok) {
        setStatusMsg(`✦ Magic message sent! Thank you, ${formData.name}.`);
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatusMsg(`❌ Error: ${result.error || "Failed to send"}`);
      }
    } catch (error) {
      setStatusMsg("❌ Server connection failed! Check CMD server.");
    }

    setTimeout(() => setStatusMsg(""), 5000);
  };

  const handleNavFilter = (category) => {
    setFilter(category);
    setMenuOpen(false);
  };

  const filteredProjects =
    filter === "all"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.category === filter);

  return (
    <>
      <canvas id="magic-canvas" ref={canvasRef}></canvas>
      <div id="cursor-glow" ref={glowRef}></div>

      {/* Top Floating Crystal Header */}
      <header className="crystal-nav">
        <div className="nav-wrap">
          <div className="brand">
            <div className="magic-gem"></div>
            <span>
              KALPNA<strong>.AI</strong>
            </span>
          </div>

          <nav id="nav-menu" className={menuOpen ? "show" : ""}>
            <a href="#stage" className="active" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#projects" onClick={() => handleNavFilter("ai")}>AI Projects</a>
            <a href="#projects" onClick={() => handleNavFilter("shopping")}>Shopping</a>
            <a href="#projects" onClick={() => handleNavFilter("games")}>Games</a>
            <a href="#projects" onClick={() => handleNavFilter("all")}>More</a>
            <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#contact" className="magic-btn-sm" onClick={() => setMenuOpen(false)}>
              Hire Me ✦
            </a>
          </nav>

          <button className="menu-btn" id="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
            ☰
          </button>
        </div>
      </header>

      {/* Magical 3D Hero Stage */}
      <section id="stage" className="magic-hero">
        <div className="hologram-wrapper">
          <div className="holo-ring ring-1"></div>
          <div className="holo-ring ring-2"></div>
          <div className="holo-ring ring-3"></div>
          <div className="holo-core">AI</div>
        </div>

        <div className="hero-content">
          <span className="magic-pill">✦ WELCOME TO MY DIGITAL UNIVERSE</span>
          <h1>
            Turning Code Into <br />
            <span className="aurora-text">Pure AI Magic</span>
          </h1>
          <p>
            Main <strong>Kalpna</strong> hun — ek AI &amp; Full-Stack Developer jo futuristic AI
            Assistants, Luxury Shopping Stores, aur Interactive Games banati hai.
          </p>

          <div className="hero-cta">
            <a href="#projects" className="btn-magic">Enter Projects ✨</a>
            <a href="#contact" className="btn-crystal">Connect With Me</a>
          </div>
        </div>

        <div className="mirror-horizon"></div>
      </section>

      {/* Mirror Showcase Projects Section */}
      <main className="container">
        <section id="projects" className="mirror-section">
          <div className="sec-head">
            <div>
              <span className="sub-tag">✦ INTERACTIVE MIRROR GALLERY</span>
              <h2>Click Any Card to Launch</h2>
            </div>

            <div className="glass-tabs">
              {[
                { key: "all", label: "All" },
                { key: "ai", label: "AI" },
                { key: "shopping", label: "Shopping" },
                { key: "music", label: "Music" },
                { key: "games", label: "Games" },
                { key: "travel", label: "Visit Place" },
                { key: "more", label: "More" }
              ].map((tab) => (
                <button
                  key={tab.key}
                  className={`tab-btn ${filter === tab.key ? "active" : ""}`}
                  onClick={() => setFilter(tab.key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mirror-grid">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="magic-card project-card"
                onClick={() => window.open(project.liveUrl, "_blank", "noopener,noreferrer")}
              >
                <div className="card-shine"></div>
                <div className="card-top">
                  <span className={project.badgeClass}>{project.badge}</span>
                  <span className="launch-icon">↗</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <div className="chips">
                  {project.tech.map((t, index) => (
                    <span key={index}>{t}</span>
                  ))}
                </div>
                <div className="card-links">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {project.liveText}
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                  >
                    GitHub
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="mirror-section">
          <div className="sec-head">
            <div>
              <span className="sub-tag">✦ WHAT I CREATE</span>
              <h2>Magical Digital Services</h2>
            </div>
          </div>

          <div className="mirror-grid">
            {SERVICES_DATA.map((service, index) => (
              <a
                key={index}
                href={service.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="magic-card">
                  <div className="card-shine"></div>
                  <div className="icon-orb">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* About & Contact Crystal Deck */}
        <section id="about" className="crystal-deck">
          <div className="crystal-panel">
            <span className="sub-tag">✦ ABOUT THE CREATOR</span>
            <h2>Kalpna — AI &amp; Web Developer</h2>
            <p>
              Main web technologies (React, Node.js, MongoDB) aur Artificial Intelligence (Python,
              LLMs) ko mila kar aise digital experiences banati hun jo bilkul magic ki tarah kaam
              karte hain.
            </p>
            <div className="tech-pills">
              <span>Python</span>
              <span>OpenAI / Gemini</span>
              <span>React.js</span>
              <span>Node.js</span>
              <span>MongoDB</span>
              <span>JavaScript</span>
            </div>
          </div>

          <div id="contact" className="crystal-panel">
            <span className="sub-tag">✦ SEND A SIGNAL</span>
            <h2>Let's Create Magic Together</h2>
            <form id="contact-form" onSubmit={handleSubmit}>
              <input
                type="text"
                id="name"
                placeholder="Your Name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              <input
                type="email"
                id="email"
                placeholder="Your Email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
              <textarea
                id="message"
                rows="3"
                placeholder="Tell me about your dream project..."
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              ></textarea>
              <button type="submit" className="btn-magic" style={{ width: "100%" }}>
                Cast Message ✨
              </button>
              {statusMsg && (
                <p id="msg-status" className="status-msg" style={{ display: "block" }}>
                  {statusMsg}
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="muji-footer">
        <p>
          ✦ Crafted with AI &amp; Code by <strong>Kalpna.AI</strong> © 2026 ✦
        </p>
        <div className="footer-links">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <span>•</span>
          <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">
            Deployed on Vercel
          </a>
        </div>
      </footer>
    </>
  );
}

export default App;
