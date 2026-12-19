import { useEffect, useRef, useState } from "react";
import {
  FaArrowRight,
  FaBars,
  FaCode,
  FaExternalLinkAlt,
  FaGithub,
  FaLinkedinIn,
  FaMoon,
  FaSun,
  FaTimes,
} from "react-icons/fa";
import {
  SiC,
  SiCplusplus,
  SiCss,
  SiDjango,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLinux,
  SiPython,
  SiReact,
  SiGit,
  SiFlutter,
} from "react-icons/si";
import { LuMousePointerClick } from "react-icons/lu";
import { VscCode } from "react-icons/vsc";
import GitHubActivity from "./components/GitHubActivity";
import RunningCat from "./components/RunningCat";
import "./App.css";

const github = "https://github.com/Siddhirai07";
const LINKEDIN_URL = "https://www.linkedin.com/in/siddhi-rai-a3976a33b?utm_source=share_via&utm_content=profile&utm_medium=member_android";
const themeStorageKey = "siddhi-portfolio-theme";
const tourTargetSelector = [
  "main h1",
  "main h2",
  "main h3",
  "main h4",
  "main p",
  "main a",
  "#skills .skill-card",
  "#skills .capability-card",
  "#projects .project-card",
  "footer a",
].join(", ");

const skills = [
  { name: "HTML5", icon: SiHtml5, color: "#e44d26" },
  { name: "CSS3", icon: SiCss, color: "#1572b6" },
  { name: "JavaScript", icon: SiJavascript, color: "#d6a800" },
  { name: "React.js", icon: SiReact, color: "#61dafb" },
  { name: "Python", icon: SiPython, color: "#3776ab" },
  { name: "C++", icon: SiCplusplus, color: "#00599c" },
  { name: "Git", icon: SiGit, color: "#f05032" },
  { name: "GitHub", icon: SiGithub, color: "var(--github-icon)" },
];

const orbitTech = [
  { name: "Git", icon: SiGit, color: "#f05032", left: "50%", top: "9%" },
  { name: "Python", icon: SiPython, color: "#3776ab", left: "82%", top: "19%" },
  { name: "Linux", icon: SiLinux, color: "#fcc624", left: "94%", top: "50%" },
  { name: "C", icon: SiC, color: "#659ad2", left: "78%", top: "81%" },
  { name: "VS Code", icon: VscCode, color: "#23a8f2", left: "22%", top: "81%" },
  { name: "Flutter", icon: SiFlutter, color: "#54c5f8", left: "6%", top: "50%" },
  { name: "Django", icon: SiDjango, color: "#44b78b", left: "18%", top: "19%" },
];

const projects = [
  {
    number: "01",
    title: "University Question Paper Portal",
    category: "Web Development",
    description:
      "A platform concept where university students can access and explore previous years' question papers.",
    tags: ["React", "CSS", "JavaScript"],
  },
  {
    number: "02",
    title: "NagarSathi",
    category: "Civic Technology",
    description:
      "A community-focused platform concept designed to help citizens raise and track local issues.",
    tags: ["React", "CSS", "JavaScript"],
  },
  {
    number: "03",
    title: "Find My Stuff",
    category: "Web Development",
    description:
      "A responsive lost-and-found platform where users can securely log in, report lost or found items with images, browse and filter listings, and match belongings with their owners.",
    tags: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "PostgreSQL",
      "MySQL",
      "JWT authentication",
      "JavaScript / TypeScript",
      "SQL",
      "HTML5",
      "CSS3",
      "Git",
      "GitHub",
      "Postman",
      "Vercel",
      "VS Code",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/YOUR_USERNAME/find-my-stuff" },
      { label: "Live", href: "https://YOUR_LIVE_URL.vercel.app" },
    ],
  },
];

const filters = [
  { label: "ALL", value: "all" },
  { label: "WEB DEVELOPMENT", value: "Web Development" },
  { label: "PROBLEM SOLVING", value: "Problem Solving" },
  { label: "CIVIC TECH", value: "Civic Technology" },
];

const capabilityGroups = [
  {
    title: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "C++", "SQL", "HTML5", "CSS3"],
  },
  {
    title: "Backend and APIs",
    items: ["REST API design", "FastAPI", "Node.js", "Express", "JWT authentication", "WebSockets"],
  },
  {
    title: "Frontend and UI",
    items: ["React", "Vite", "Tailwind CSS", "Responsive UI", "Accessible interfaces"],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "MySQL", "Relational data modeling", "Database-driven apps"],
  },
  {
    title: "Computer Science Fundamentals",
    items: [
      "Data Structures and Algorithms",
      "Operating Systems",
      "DBMS",
      "Computer Networks",
      "OOP",
      "System Design Basics",
      "Time/Space Complexity",
    ],
  },
  {
    title: "Project Architectures",
    items: [
      "MVC",
      "Client-Server",
      "REST architecture",
      "Layered architecture",
      "Microservices basics",
      "Monolith vs Modular design",
      "Event-driven / real-time architecture",
      "Authentication and Authorization flows",
    ],
  },
  {
    title: "Tools and Workflow",
    items: ["Git", "GitHub", "Docker", "Postman", "Linux CLI", "Vercel", "Testing"],
  },
];

const capabilityCards = [
  {
    title: "Product",
    items: ["Create responsive React UIs", "Turn requirements into usable features", "Build and refine user flows"],
  },
  {
    title: "Systems",
    items: ["Design and build REST APIs", "Model relational databases", "Implement JWT auth and real-time features"],
  },
  {
    title: "Craft",
    items: ["Use clean, type-safe structure", "Write and run tests", "Deploy applications to production"],
  },
];

const sunflowerTech = [
  { name: "JavaScript", icon: SiJavascript, color: "#d6a800" },
  { name: "Python", icon: SiPython, color: "#3776ab" },
  { name: "C++", icon: SiCplusplus, color: "#00599c" },
  { name: "HTML5", icon: SiHtml5, color: "#e44d26" },
  { name: "CSS3", icon: SiCss, color: "#1572b6" },
  { name: "React.js", icon: SiReact, color: "#61dafb" },
  { name: "Git", icon: SiGit, color: "#f05032" },
  { name: "GitHub", icon: SiGithub, color: "var(--github-icon)" },
];

function SectionHeading({ number, label, title, children }) {
  return (
    <div className="section-heading reveal">
      <div className="section-kicker">
        <span>{number}</span>
        <span className="section-kicker-line" aria-hidden="true" />
        <span>{label}</span>
      </div>
      <h2>{title}</h2>
      {children}
    </div>
  );
}

const socialProfiles = [
  { id: "linkedin", label: "LinkedIn", href: LINKEDIN_URL, icon: FaLinkedinIn },
  { id: "github", label: "GitHub", href: github, icon: FaGithub },
];

function SocialIconButtons({ lockedProfiles, onLock, className = "" }) {
  return (
    <div className={`social-icon-row ${className}`}>
      {socialProfiles.map((profile) => {
        const Icon = profile.icon;
        return (
          <a
            className={`social-icon-button social-icon-${profile.id}${lockedProfiles[profile.id] ? " is-locked" : ""}`}
            key={profile.id}
            href={profile.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={profile.label}
            title={profile.label}
            onClick={() => onLock(profile.id)}
            onKeyDown={(event) => {
              if (event.key === " " || event.code === "Space") {
                event.preventDefault();
                event.currentTarget.click();
              }
            }}
          >
            <span className="social-icon-flipper">
              <span className="social-icon-face social-icon-front">
                <Icon aria-hidden="true" />
              </span>
              <span className="social-icon-face social-icon-back">
                <Icon aria-hidden="true" />
              </span>
            </span>
          </a>
        );
      })}
    </div>
  );
}

function Sunflower() {
  const flowerRef = useRef(null);
  const dragRef = useRef(null);
  const physicsRef = useRef({ x: 0, y: 0, vx: 0, vy: 0 });
  const frameRef = useRef(0);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => () => window.cancelAnimationFrame(frameRef.current), []);

  function writeTransform() {
    const flower = flowerRef.current;
    if (!flower) return;
    const { x, y, vx, vy } = physicsRef.current;
    const tilt = Math.max(-14, Math.min(14, (vx - vy) * 0.008));
    flower.style.transform =
      `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0) rotate(${tilt}deg)`;
  }

  function startDrag(event) {
    if (event.button !== 0) return;
    const flower = flowerRef.current;
    const stage = flower?.parentElement;
    if (!flower || !stage) return;

    window.cancelAnimationFrame(frameRef.current);
    flower.setPointerCapture(event.pointerId);
    const position = physicsRef.current;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: position.x,
      originY: position.y,
      lastX: event.clientX,
      lastY: event.clientY,
      lastTime: performance.now(),
    };
    position.vx = 0;
    position.vy = 0;
    event.preventDefault();
  }

  function moveDrag(event) {
    const drag = dragRef.current;
    const flower = flowerRef.current;
    const stage = flower?.parentElement;
    if (!drag || drag.pointerId !== event.pointerId || !flower || !stage) return;

    const bounds = stage.getBoundingClientRect();
    const maxX = Math.max(0, (bounds.width - flower.offsetWidth) / 2);
    const maxY = Math.max(0, (bounds.height - flower.offsetHeight) / 2);
    const now = performance.now();
    const elapsed = Math.max((now - drag.lastTime) / 1000, 0.001);
    const position = physicsRef.current;
    position.x = Math.max(-maxX, Math.min(maxX, drag.originX + event.clientX - drag.startX));
    position.y = Math.max(-maxY, Math.min(maxY, drag.originY + event.clientY - drag.startY));
    position.vx = (event.clientX - drag.lastX) / elapsed;
    position.vy = (event.clientY - drag.lastY) / elapsed;
    drag.lastX = event.clientX;
    drag.lastY = event.clientY;
    drag.lastTime = now;
    writeTransform();
  }

  function finishDrag(event) {
    if (!dragRef.current || dragRef.current.pointerId !== event.pointerId) return;
    dragRef.current = null;
    const flower = flowerRef.current;
    const stage = flower?.parentElement;
    if (!flower || !stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      Object.assign(physicsRef.current, { x: 0, y: 0, vx: 0, vy: 0 });
      writeTransform();
      return;
    }

    let previousTime = 0;
    const settle = (time) => {
      const position = physicsRef.current;
      const delta = previousTime ? Math.min((time - previousTime) / 1000, 0.032) : 0;
      previousTime = time;

      const spring = 34;
      const damping = 10;
      position.vx += (-spring * position.x - damping * position.vx) * delta;
      position.vy += (-spring * position.y - damping * position.vy) * delta;
      position.x += position.vx * delta;
      position.y += position.vy * delta;

      const bounds = stage.getBoundingClientRect();
      const maxX = Math.max(0, (bounds.width - flower.offsetWidth) / 2);
      const maxY = Math.max(0, (bounds.height - flower.offsetHeight) / 2);
      if (Math.abs(position.x) > maxX) {
        position.x = Math.sign(position.x) * maxX;
        position.vx *= -0.35;
      }
      if (Math.abs(position.y) > maxY) {
        position.y = Math.sign(position.y) * maxY;
        position.vy *= -0.35;
      }
      writeTransform();

      if (
        Math.abs(position.x) < 0.15 &&
        Math.abs(position.y) < 0.15 &&
        Math.abs(position.vx) < 2 &&
        Math.abs(position.vy) < 2
      ) {
        position.x = 0;
        position.y = 0;
        position.vx = 0;
        position.vy = 0;
        writeTransform();
        return;
      }
      frameRef.current = window.requestAnimationFrame(settle);
    };
    frameRef.current = window.requestAnimationFrame(settle);
  }

  return (
    <div className="sunflower-stage" aria-label="Interactive technology sunflower">
      <button
        className={`sunflower${isOpen ? " is-open" : ""}`}
        type="button"
        ref={flowerRef}
        aria-label="Technology sunflower. Hover or focus to open; drag to move."
        aria-expanded={isOpen}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onPointerEnter={() => setIsOpen(true)}
        onPointerLeave={() => {
          if (!dragRef.current && !flowerRef.current?.matches(":focus")) setIsOpen(false);
        }}
        onFocus={() => setIsOpen(true)}
        onBlur={() => setIsOpen(false)}
        onClick={() => setIsOpen(true)}
      >
        {sunflowerTech.map((tech, index) => {
          const Icon = tech.icon;
          const angle = index * 45;
          return (
            <span
              className="sunflower-petal"
              key={tech.name}
              title={tech.name}
              aria-label={tech.name}
              style={{
                "--petal-angle": `${angle}deg`,
                "--petal-counter-angle": `${-angle}deg`,
                "--petal-delay": `${index * 20}ms`,
                "--petal-color": tech.color,
              }}
            >
              <span className="sunflower-logo">
                <Icon aria-hidden="true" />
              </span>
            </span>
          );
        })}
        <span className="sunflower-core" aria-hidden="true">SR</span>
      </button>
      <p className="sunflower-hint">Hover to bloom <span aria-hidden="true">·</span> drag to move</p>
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState(
    document.documentElement.dataset.theme === "light" ? "light" : "dark",
  );
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [menuOpen, setMenuOpen] = useState(false);
  const [lockedSocials, setLockedSocials] = useState({ linkedin: false, github: false });
  const [typedLine, setTypedLine] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "Building clean interfaces."
      : "",
  );
  const [tourActive, setTourActive] = useState(false);
  const [tourTargetRect, setTourTargetRect] = useState(null);

  function startTour() {
    setTourTargetRect(null);
    setTourActive(true);
  }

  useEffect(() => {
    if (!tourActive) return undefined;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const intro = document.querySelector("#home .hero-description");
    const targets = Array.from(document.querySelectorAll(tourTargetSelector))
      .filter((element) => (
        element.getClientRects().length > 0 &&
        window.getComputedStyle(element).visibility !== "hidden"
      ));
    const orderedTargets = intro && targets.includes(intro)
      ? [intro, ...targets.filter((element) => element !== intro)]
      : targets;
    let targetIndex = 0;
    let activeTarget = null;
    let frameId = 0;
    let timeoutId;

    const updateTargetPosition = () => {
      if (!activeTarget) return;
      const rect = activeTarget.getBoundingClientRect();
      setTourTargetRect({
        index: targetIndex,
        left: rect.left,
        top: rect.top,
        underlineTop: rect.bottom + 5,
        width: rect.width,
      });
    };
    const schedulePositionUpdate = () => {
      window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(updateTargetPosition);
    };
    const visitNextTarget = () => {
      if (targetIndex >= orderedTargets.length) {
        setTourTargetRect(null);
        setTourActive(false);
        return;
      }

      activeTarget = orderedTargets[targetIndex];
      activeTarget.scrollIntoView({
        behavior: reducedMotion ? "instant" : "smooth",
        block: "center",
        inline: "nearest",
      });
      schedulePositionUpdate();
      const wordCount = (activeTarget.textContent ?? "").trim().split(/\s+/).filter(Boolean).length;
      const dwellDuration = Math.min(3000, Math.max(850, wordCount * 95));
      timeoutId = window.setTimeout(() => {
        targetIndex += 1;
        visitNextTarget();
      }, dwellDuration);
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setTourTargetRect(null);
        setTourActive(false);
      }
    };

    window.addEventListener("scroll", schedulePositionUpdate, { passive: true });
    window.addEventListener("resize", schedulePositionUpdate);
    window.addEventListener("keydown", handleKeyDown);
    visitNextTarget();
    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(timeoutId);
      window.removeEventListener("scroll", schedulePositionUpdate);
      window.removeEventListener("resize", schedulePositionUpdate);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [tourActive]);

  useEffect(() => {
    const lines = [
      "Building clean interfaces.",
      "Learning new technologies.",
      "Solving problems one project at a time.",
    ];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    let lineIndex = 0;
    let characterIndex = 0;
    let deleting = false;
    let timeoutId;
    const type = () => {
      const currentLine = lines[lineIndex];
      characterIndex += deleting ? -1 : 1;
      setTypedLine(currentLine.slice(0, characterIndex));

      if (!deleting && characterIndex === currentLine.length) {
        deleting = true;
        timeoutId = window.setTimeout(type, 1500);
        return;
      }
      if (deleting && characterIndex === 0) {
        deleting = false;
        lineIndex = (lineIndex + 1) % lines.length;
      }
      timeoutId = window.setTimeout(type, deleting ? 38 : 72);
    };

    timeoutId = window.setTimeout(type, 250);
    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const portfolio = document.querySelector(".portfolio");
    if (!portfolio) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timers = new Set();
    const cardSelector = [
      ".stat-card",
      ".about-card",
      ".engineering-values-card",
      ".skill-card",
      ".capability-card",
      ".project-card",
      ".dsa-card",
      ".github-card",
      ".activity-panel",
      ".repository-panel",
      ".repository-list a",
      ".capabilities-showcase",
      ".contact-email",
    ].join(", ");

    const scheduleRemoval = (element, delay) => {
      const timer = window.setTimeout(() => {
        timers.delete(timer);
        element.remove();
      }, delay);
      timers.add(timer);
    };

    const handlePointerDown = (event) => {
      if (reducedMotion.matches || !(event.target instanceof Element)) return;

      const icon = event.target.closest(".orbit-icon, .skill-card svg");
      if (icon && portfolio.contains(icon)) {
        const host = icon.matches(".orbit-icon") ? icon : icon.closest(".skill-card");
        const iconRect = icon.getBoundingClientRect();
        const hostRect = host.getBoundingClientRect();
        const bubbles = document.createElement("span");
        bubbles.className = "icon-bubbles";
        bubbles.setAttribute("aria-hidden", "true");
        bubbles.style.setProperty(
          "--bubble-origin-x",
          `${iconRect.left - hostRect.left + iconRect.width / 2}px`,
        );
        bubbles.style.setProperty(
          "--bubble-origin-y",
          `${iconRect.top - hostRect.top + iconRect.height / 2}px`,
        );

        for (let index = 0; index < 8; index += 1) {
          const bubble = document.createElement("span");
          bubble.className = "glass-bubble";
          bubble.style.setProperty("--bubble-size", `${5 + Math.random() * 5}px`);
          bubble.style.setProperty("--bubble-drift", `${Math.round(Math.random() * 48 - 24)}px`);
          bubble.style.setProperty("--bubble-delay", `${Math.random() * 0.16}s`);
          bubbles.append(bubble);
        }

        host.append(bubbles);
        scheduleRemoval(bubbles, 1200);
      }

      const card = event.target.closest(cardSelector);
      if (card && portfolio.contains(card)) {
        const rect = card.getBoundingClientRect();
        const ripple = document.createElement("span");
        ripple.className = "glass-ripple";
        ripple.setAttribute("aria-hidden", "true");
        ripple.style.setProperty("--ripple-x", `${event.clientX - rect.left}px`);
        ripple.style.setProperty("--ripple-y", `${event.clientY - rect.top}px`);
        card.append(ripple);
        card.animate(
          [{ scale: "1" }, { scale: "0.98", offset: 0.3 }, { scale: "1" }],
          { duration: 500, easing: "ease-out" },
        );
        scheduleRemoval(ripple, 600);
      }
    };

    portfolio.addEventListener("pointerdown", handlePointerDown);
    return () => {
      portfolio.removeEventListener("pointerdown", handlePointerDown);
      timers.forEach((timer) => window.clearTimeout(timer));
      portfolio.querySelectorAll(".glass-ripple, .icon-bubbles").forEach((element) => element.remove());
    };
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = nextTheme;
    setTheme(nextTheme);
    try {
      window.localStorage.setItem(themeStorageKey, nextTheme);
    } catch (error) {
      console.error("Could not save the selected theme preference.", error);
    }
  }

  function lockSocial(profileId) {
    setLockedSocials((current) => ({ ...current, [profileId]: true }));
  }

  const visibleProjects = projects.filter(
    (project) => selectedFilter === "all" || project.category === selectedFilter,
  );

  return (
    <div className="portfolio">
      <RunningCat />
      <header className="navbar">
        <div className="navbar-inner">
          <a className="brand" href="#home" aria-label="Siddhi Rai, home">
            <span className="brand-chip">&lt;SR /&gt;</span>
            <span>Siddhi Rai</span>
          </a>
          <nav className={`nav-links${menuOpen ? " is-open" : ""}`} id="primary-navigation" aria-label="Primary navigation">
            <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
            <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </nav>
          <div className="nav-actions">
            <button
              type="button"
              className="theme-toggle"
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              aria-pressed={theme === "dark"}
              onClick={toggleTheme}
              title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            >
              {theme === "light" ? <FaMoon aria-hidden="true" /> : <FaSun aria-hidden="true" />}
            </button>
            <button
              type="button"
              className="menu-toggle"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="primary-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-content">
            <p className="eyebrow"><span className="live-dot" /> HELLO, I'M</p>
            <h1 data-reflection="Siddhi Rai">Siddhi Rai</h1>
            <h2>Full Stack Developer <span>&amp;</span> Tech Enthusiast</h2>
            <p className="typewriter-line" aria-live="polite">
              {typedLine}<span className="typewriter-cursor" aria-hidden="true" />
            </p>
            <p className="hero-description">
              I love turning ideas into beautiful, responsive and
              user-friendly digital experiences. Currently learning,
              building and growing one project at a time.
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="primary-button">Explore My Work <FaArrowRight /></a>
              <a href={github} target="_blank" rel="noreferrer" className="secondary-button"><FaGithub /> GitHub <FaExternalLinkAlt /></a>
              <a href="#contact" className="secondary-button">Contact Me</a>
              <button
                type="button"
                className="secondary-button tour-trigger"
                aria-pressed={tourActive}
                onClick={startTour}
              >
                Give me tour !! <FaArrowRight aria-hidden="true" />
                <LuMousePointerClick aria-hidden="true" />
              </button>
              <SocialIconButtons
                className="hero-social-icons"
                lockedProfiles={lockedSocials}
                onLock={lockSocial}
              />
            </div>
            <div className="hero-stats" aria-label="A few details">
              <div className="stat-card"><span>FOCUS</span><strong>03 <small>product lanes</small></strong></div>
              <div className="stat-card"><span>BASED IN</span><strong>India</strong></div>
              <div className="stat-card"><span>WORKING STYLE</span><strong>Build, test, refine</strong></div>
            </div>
          </div>

          <div className="hero-art" aria-label="Avatar and technology icons">
            <div className="avatar-stage">
              <div className="avatar-glow" aria-hidden="true" />
              <svg className="orbit-rings" viewBox="0 0 500 500" aria-hidden="true">
                <circle cx="250" cy="250" r="112" />
                <circle cx="250" cy="250" r="160" />
                <circle cx="250" cy="250" r="207" />
              </svg>
              <div className="avatar-circle">
                <img
                  src="/avatar.png"
                  alt="Person wearing headphones and working at a laptop"
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.hidden = true;
                    event.currentTarget.nextElementSibling.hidden = false;
                  }}
                />
                <div className="avatar-placeholder" hidden>
                  <svg viewBox="0 0 220 220" role="img" aria-label="Illustration of a person with headphones at a laptop">
                    <path d="M46 190c5-38 27-58 64-58s59 20 64 58Z" fill="#12121a" stroke="#f5f5f7" strokeWidth="4" />
                    <circle cx="110" cy="81" r="39" fill="#f5f5f7" />
                    <path d="M70 82V71a40 40 0 0 1 80 0v11" fill="none" stroke="#22d3c5" strokeLinecap="round" strokeWidth="9" />
                    <rect x="64" y="76" width="14" height="28" rx="6" fill="#a855f7" />
                    <rect x="142" y="76" width="14" height="28" rx="6" fill="#a855f7" />
                    <path d="M96 89h2m26 0h2" stroke="#12121a" strokeLinecap="round" strokeWidth="4" />
                    <path d="M101 105q9 7 18 0" fill="none" stroke="#12121a" strokeLinecap="round" strokeWidth="3" />
                    <path d="M44 161h132l-10 34H54Z" fill="#12121a" stroke="#22d3c5" strokeWidth="3" />
                    <path d="M91 166h38" stroke="#a855f7" strokeLinecap="round" strokeWidth="3" />
                  </svg>
                  <span>Replace with public/avatar.png</span>
                </div>
              </div>
              {orbitTech.map((tech, index) => {
                const Icon = tech.icon;
                return (
                  <span
                    className="orbit-icon"
                    key={tech.name}
                    title={tech.name}
                    aria-label={tech.name}
                    style={{
                      "--icon-left": tech.left,
                      "--icon-top": tech.top,
                      "--float-delay": `${index * -0.6}s`,
                      "--icon-color": tech.color,
                    }}
                  >
                    <Icon aria-hidden="true" />
                  </span>
                );
              })}
              <span className="orbit-sparkle orbit-sparkle-one" aria-hidden="true" />
              <span className="orbit-sparkle orbit-sparkle-two" aria-hidden="true" />
              <span className="orbit-sparkle orbit-sparkle-three" aria-hidden="true" />
              <span className="orbit-sparkle orbit-sparkle-four" aria-hidden="true" />
            </div>
          </div>
        </section>

        <section className="about section" id="about">
          <SectionHeading number="01" label="ABOUT" title={<>A little about <span>me.</span></>} />
          <div className="about-card reveal">
            <div>
              <h3>Software Engineer. Curious builder.</h3>
              <p>
                I’m a Software Engineer and B.Tech student based in Madhya Pradesh,
                India, focused on full-stack development, backend systems, and clean
                architecture. I enjoy turning ideas into reliable software with
                thoughtful interfaces and well-structured foundations.
              </p>
              <p>
                My journey is driven by understanding how software works under the
                hood, from data structures and networks to application architecture.
                I build practical projects alongside what I learn, using each one
                to strengthen my engineering fundamentals.
              </p>
              <p>
                I build REST APIs, real-time features with WebSockets, JWT-based
                authentication, and database-driven applications. Find My Stuff is
                a lost-and-found platform concept for reporting items, browsing
                listings, and helping reunite belongings with their owners.
              </p>
              <p>
                My approach is to build, test, and refine: I value type safety,
                clear structure, and focused solutions without unnecessary bloat.
                My capabilities include designing REST APIs, modeling relational
                databases, implementing JWT authentication, building real-time
                features and responsive React UIs, writing tests, and deploying
                applications.
              </p>
              <p>
                I’m looking for software engineering internships and entry-level
                roles where I can contribute, learn from experienced teams, and
                grow through real product work. I’m also open to collaborating on
                open-source projects.
              </p>
            </div>
          </div>
          <div className="engineering-values-card reveal">
            <h3>Engineering Values</h3>
            <ul>
              <li>Clear, modular structure</li>
              <li>Type-safe code</li>
              <li>Scalable, maintainable systems</li>
              <li>Learn by building practical projects</li>
            </ul>
          </div>
        </section>

        <section className="skills section" id="skills">
          <SectionHeading number="02" label="SKILLS" title={<>My tech <span>toolkit.</span></>}>
            <p className="section-description">Technologies and tools I'm learning and using.</p>
          </SectionHeading>
          <div className="skills-grid">
            {skills.map((skill) => {
              const Icon = skill.icon;
              return (
                <div className="skill-card reveal" key={skill.name}>
                  <Icon style={{ color: skill.color }} aria-hidden="true" />
                  <span>{skill.name}</span>
                </div>
              );
            })}
          </div>
          <div className="capabilities-block">
            <h3 className="capabilities-heading">Capabilities</h3>
            <div className="capabilities-showcase reveal">
              <div className="capabilities-grid">
                {capabilityGroups.map((group) => (
                  <article className="capability-card" key={group.title}>
                    <h4>{group.title}</h4>
                    <ul>
                      {group.items.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </article>
                ))}
                {capabilityCards.map((card) => (
                  <article className="capability-card" key={card.title}>
                    <h4>{card.title}</h4>
                    <p className="capability-card-label">Capabilities</p>
                    <ul>
                      {card.items.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </article>
                ))}
              </div>
              <Sunflower />
            </div>
          </div>
        </section>

        <section className="projects section" id="projects">
          <SectionHeading number="03" label="SELECTED WORK" title={<>Featured <span>projects.</span></>}>
            <p className="section-description">A few ideas and projects from my learning journey.</p>
          </SectionHeading>
          <div className="project-filters" role="group" aria-label="Filter projects">
            {filters.map((filter) => (
              <button
                type="button"
                key={filter.value}
                className={selectedFilter === filter.value ? "is-active" : ""}
                aria-pressed={selectedFilter === filter.value}
                onClick={() => setSelectedFilter(filter.value)}
              >
                {filter.label}
              </button>
            ))}
          </div>
          <div className="projects-grid" aria-live="polite">
            {visibleProjects.map((project) => (
              <article className="project-card reveal is-visible" key={project.number} data-number={project.number}>
                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <FaCode className="project-icon" aria-hidden="true" />
                </div>
                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <div className="problem-box">
                  <span>PROBLEM SOLVED</span>
                  <p>{project.description}</p>
                </div>
                <div className="project-tags">
                  {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                <div className="project-links">
                  {(project.links ?? [{ label: "GitHub", href: project.href ?? github }]).map((link) => (
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className="project-link" key={link.label}>
                      {link.label} <FaArrowRight aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <GitHubActivity github={github} />

        <section className="dsa section">
          <div className="dsa-card reveal">
            <div>
              <p className="eyebrow">BEYOND THE FRONTEND</p>
              <h2>Learning DSA with <span>C++.</span></h2>
              <p>
                Strengthening my problem-solving skills through
                Data Structures and Algorithms, one question at a time.
                {" "}Data structures organize information, while algorithms define
                the steps used to process it. I’m learning to reason about time
                and space complexity with Big-O, and to work with arrays,
                linked lists, stacks, queues, trees, and graphs. My studies also
                cover recursion, sorting, and searching. Understanding these
                ideas helps me choose efficient approaches and write code that
                scales more reliably.
              </p>
              <a href={github} target="_blank" rel="noreferrer" className="secondary-button">
                Visit My GitHub <FaArrowRight aria-hidden="true" />
              </a>
            </div>
            <div className="dsa-symbol" aria-hidden="true">{"{ }"}</div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <SectionHeading number="04" label="CONTACT" title={<>Have an idea? <span>Let's talk.</span></>}>
            <p className="section-description">I'm always excited to connect, collaborate and learn.</p>
          </SectionHeading>
          <div className="contact-socials reveal">
            <SocialIconButtons
              className="contact-social-icons"
              lockedProfiles={lockedSocials}
              onLock={lockSocial}
            />
            <a href={github} target="_blank" rel="noreferrer"><FaGithub aria-hidden="true" /> GitHub</a>
            <a className="contact-email" href="mailto:siddhurai004@gmail.com">siddhurai004@gmail.com</a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="logo">siddhi<span>.</span></a>
        <p>Designed &amp; built with care by Siddhi Rai ©️ 2026</p>
        <a className="footer-email" href="mailto:siddhurai004@gmail.com">siddhurai004@gmail.com</a>
        <a href="#home" className="back-top">Back to top ↑</a>
      </footer>
      {tourActive && tourTargetRect && (
        <div className="tour-inline-indicator" aria-hidden="true">
          <span
            className="tour-target-underline"
            key={tourTargetRect.index}
            style={{
              left: `${tourTargetRect.left}px`,
              top: `${tourTargetRect.underlineTop}px`,
              width: `${tourTargetRect.width}px`,
            }}
          />
          {!window.matchMedia("(prefers-reduced-motion: reduce)").matches && (
            <span
              className="tour-pointer"
              style={{
                left: `${tourTargetRect.left - 10}px`,
                top: `${tourTargetRect.top - 24}px`,
              }}
            >
              <LuMousePointerClick />
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
