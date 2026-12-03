import { useEffect, useRef, useState } from "react";

// ==========================================================================
// ABOUT ME SECTION (Scrolls below the homepage hero)
// ==========================================================================
const ABOUT_IMAGE_SRC = "/pictures/pic ko.png";
const RESUME_FILE_SRC = "/resume/Bernice-Sey-Partisala-Resume.pdf";

interface AboutStatItem {
  id: string;
  value: string;
  label: string;
}

interface AboutMeProps {
  motionKey?: number;
}

const ABOUT_STATS: AboutStatItem[] = [
  { id: "work", value: "Available", label: "Open To Work" },
  { id: "experience", value: "5+", label: "Years Experience" },
  { id: "location", value: "Laguna", label: "Philippines" },
];

export default function AboutMe({ motionKey = 0 }: AboutMeProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (motionKey === 0) return;

    setIsVisible(false);
    const rafId = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setIsVisible(true);
      });
    });

    return () => cancelAnimationFrame(rafId);
  }, [motionKey]);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      {
        threshold: 0.2,
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className={`about-section ${isVisible ? "is-in-view" : ""}`}
      aria-labelledby="about-title"
    >
      <div className="about-container">
        <div className="about-visual-wrap about-motion-left">
          <span className="about-ring-bottom-left" aria-hidden="true" />
          <div className="about-photo-frame">
            <img
              src={ABOUT_IMAGE_SRC}
              alt="Bernice Sey M. Partisala portrait"
              className="about-photo-img"
            />
          </div>
        </div>

        <div className="about-content about-motion-right">
          <span className="about-ring-top-right" aria-hidden="true" />
          <span className="about-badge">ABOUT ME</span>

          <h2 id="about-title" className="about-heading">
            I AM <span className="about-highlight">BERNICE SEY M. PARTISALA</span>
          </h2>

          <p className="about-copy">
            Hello! I&apos;m an IT professional passionate about technology,
            web development, and creating meaningful digital experiences.
            I specialize in full-stack development, working on both front-end
            and back-end technologies to build functional, responsive, and
            user-friendly web applications.
          </p>

          <div className="about-stats-row">
            {ABOUT_STATS.map((item) => (
              <div key={item.id} className="about-stat-box">
                <strong className="about-stat-value">{item.value}</strong>
                <span className="about-stat-label">{item.label}</span>
              </div>
            ))}
          </div>

          <div className="about-cta-row">
            <a href="#contact" className="about-cta-button">
              GET IN TOUCH <span aria-hidden="true">→</span>
            </a>

            <a
              href={RESUME_FILE_SRC}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="about-cta-button"
            >
              VIEW / DOWNLOAD RESUME <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}