
import { useState } from "react";
import type { MouseEvent } from "react";

import LivingCanvas from "./components/LivingCanvas";
import CloudPlume from "./components/CloudPlume";

import "./styles/portfolio.css";

interface SkillBadge {
  id: string;
  icon: string;
  label: string;
  positionClass: string;
  speed: number;
}

const SKILL_BADGES: SkillBadge[] = [
  {
    id: "uiux",
    icon: "♧",
    label: "UI / UX Design",
    positionClass: "badge-tl",
    speed: 18,
  },
  {
    id: "web",
    icon: "▣",
    label: "Web Design",
    positionClass: "badge-ml",
    speed: -14,
  },
  {
    id: "strategy",
    icon: "♧",
    label: "Strategy",
    positionClass: "badge-bl",
    speed: 16,
  },
  {
    id: "digital",
    icon: "◎",
    label: "Digital First",
    positionClass: "badge-tr",
    speed: -16,
  },
  {
    id: "responsive",
    icon: "▧",
    label: "Responsive",
    positionClass: "badge-mr",
    speed: 14,
  },
  {
    id: "identity",
    icon: "▣",
    label: "Visual Identity",
    positionClass: "badge-br",
    speed: -18,
  },
];

export default function App() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (
    e: MouseEvent<HTMLDivElement>
  ) => {
    if (window.innerWidth <= 960) return;

    const normX =
      (e.clientX / window.innerWidth - 0.5) * 2;

    const normY =
      (e.clientY / window.innerHeight - 0.5) * 2;

    setTilt({
      x: -normY * 4,
      y: normX * 4,
    });

    setOffset({
      x: normX,
      y: normY,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div
      className="portfolio-shell"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <LivingCanvas />

      {/* Navigation Bar */}
      <header className="navbar">
        <a href="#home" className="brand">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>

          <span className="brand-name">
            MY PORTFOLIO
          </span>
        </a>

        <nav
          className="nav-links"
          aria-label="Primary Navigation"
        >
          <a href="#home" className="active">
            Home
          </a>

          <a href="#services">
            Skills
          </a>

          <a href="#work">
            My Work
          </a>

          <a href="#about">
            About Me
          </a>

          <a href="#contact" className="cta-btn">
            Start a project ↗
          </a>
        </nav>
      </header>

      {/* Main Hero Section */}
      <main id="home" className="hero">
        <h1 className="bg-wordmark" aria-hidden="true">
          MY PORTFOLIO
        </h1>

        {/* Animated Cloud */}
        <CloudPlume />

        {/* Introduction */}
        <div
          className="hero-centerpiece"
          style={{
            transform: `perspective(900px) rotateY(${tilt.y}deg) rotateX(${tilt.x}deg)`,
          }}
        >
          <h2 className="hero-greeting">
            Hi, I'm Bernice
          </h2>

          <p className="hero-subtext">
            I build immersive digital experiences with
            modern technologies and innovative design.
          </p>

          <div className="hero-actions">
            <a href="#work" className="btn-primary">
              View My Work
            </a>

            <a href="#contact" className="btn-glass">
              Contact Me
            </a>
          </div>
        </div>

        {/* Floating Skill Badges */}
        {SKILL_BADGES.map((badge) => (
          <div
            key={badge.id}
            className={`floating-badge ${badge.positionClass}`}
            style={{
              marginLeft: `${offset.x * badge.speed}px`,
              marginTop: `${offset.y * badge.speed}px`,
            }}
          >
            <span className="badge-icon">
              {badge.icon}
            </span>

            <span className="badge-text">
              {badge.label}
            </span>
          </div>
        ))}
      </main>
    </div>
  );
}
