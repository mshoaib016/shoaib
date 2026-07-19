"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import gsap from "gsap";

const Home = () => {
  useEffect(() => {
    const tl = gsap.timeline();

    // Row 1 — drop from top with double-bounce settle
    tl.fromTo(
      ".row-1",
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: "bounce.out", stagger: 0.1 },
    )
      // Row 2 — icons fade in one by one
      .fromTo(
        ".row-2",
        { opacity: 0, scale: 0.7 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.4,
          stagger: 0.5,
          ease: "power2.out",
        },
        "-=0.3",
      )
      // Row 3 left — slide in from left
      .fromTo(
        ".bento-works",
        { x: -100, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
        "-=1",
      )
      // Row 3 right — slide in from right (same time as left)
      .fromTo(
        ".bento-services",
        { x: 100, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
        "<",
      )
      // Row 4 — rise from bottom with double-bounce settle
      .fromTo(
        ".row-4",
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "bounce.out", stagger: 0.1 },
      );
  }, []);

  const handleCardEnter = (e: React.MouseEvent<HTMLElement>) => {
    const glow = e.currentTarget.querySelector(".card-glow");
    if (glow) {
      gsap.to(glow, { rotate: 360, duration: 2, repeat: -1, ease: "none" });
    }
  };

  const handleCardLeave = (e: React.MouseEvent<HTMLElement>) => {
    const glow = e.currentTarget.querySelector(".card-glow");
    if (glow) {
      gsap.killTweensOf(glow);
      gsap.set(glow, { rotate: 0 });
    }
  };

  return (
    <section id="home" className="bento-home">
      {/* Row 1 */}
      <div
        className="bento-card bento-hey row-1"
        onMouseEnter={handleCardEnter}
        onMouseLeave={handleCardLeave}
      >
        <span className="card-glow"></span>
        <h2>Hey, I'm Shoaib</h2>
        <p>Frontend Developer @ Source Code Lab</p>
      </div>

      <div
        className="bento-card bento-avatar row-1"
        onMouseEnter={handleCardEnter}
        onMouseLeave={handleCardLeave}
      >
        <span className="card-glow"></span>
        <img src="/assets/Fav Icon.jpeg" alt="Muhammad Shoaib" />
      </div>

      {/* Row 2 — social icons */}
      <a
        href="https://github.com/mshoaib016"
        target="_blank"
        rel="noopener noreferrer"
        className="bento-card bento-icon row-2"
        onMouseEnter={handleCardEnter}
        onMouseLeave={handleCardLeave}
      >
        <span className="card-glow"></span>
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
      </a>

      <a
        href="https://www.linkedin.com/in/muhammad-shoaib-a5a49a408"
        target="_blank"
        rel="noopener noreferrer"
        className="bento-card bento-icon row-2"
        onMouseEnter={handleCardEnter}
        onMouseLeave={handleCardLeave}
      >
        <span className="card-glow"></span>
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      </a>

      <a
        href="https://www.upwork.com/freelancers/~0193824f473b9931d6"
        target="_blank"
        rel="noopener noreferrer"
        className="bento-card bento-icon row-2"
        onMouseEnter={handleCardEnter}
        onMouseLeave={handleCardLeave}
      >
        <span className="card-glow"></span>
        <div className="bento-upwork-badge">Uw</div>
      </a>

      <a
        href="mailto:shoaibhanif163@example.com"
        className="bento-card bento-icon row-2"
        onMouseEnter={handleCardEnter}
        onMouseLeave={handleCardLeave}
      >
        <span className="card-glow"></span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      </a>

      <a
        href="https://wa.me/923007364016"
        target="_blank"
        rel="noopener noreferrer"
        className="bento-card bento-icon row-2"
        onMouseEnter={handleCardEnter}
        onMouseLeave={handleCardLeave}
      >
        <span className="card-glow"></span>
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>

      {/* Row 3 */}
      <Link
        href="/portfolio#shopify"
        className="bento-card bento-works"
        onMouseEnter={handleCardEnter}
        onMouseLeave={handleCardLeave}
      >
        <span className="card-glow"></span>
        <span className="bento-works-label">Recent Works</span>
        <span className="bento-works-expand">↗</span>
        <div className="bento-works-stack">
          <img
            src="https://media.istockphoto.com/id/2232350949/photo/businessman-analyzes-growth-charts-on-laptop-for-financial-insights-using-tablet-and-laptop.jpg?s=1024x1024&w=is&k=20&c=ImvFYvURJZduK2AlLypfHgL6ErK4usNxlxydSFSvKJY="
            alt="Glixxy Store"
          />
          <img
            src="https://media.istockphoto.com/id/2229745657/photo/woman-computer-screen-and-trading-charts-at-office-point-and-review-for-growth-with-profit-at.jpg?s=1024x1024&w=is&k=20&c=zqHOaZCnIJedlGf3eBUsbZYwQWcVM4Sl57lXzTVMZ0Y="
            alt="Arqi Lounging"
          />
        </div>
      </Link>

      <Link
        href="/portfolio#marketing"
        className="bento-card bento-services"
        onMouseEnter={handleCardEnter}
        onMouseLeave={handleCardLeave}
      >
        <span className="card-glow"></span>
        <span className="bento-services-label">Services</span>
        <div className="bento-services-tags">
          <span className="bento-tag-pill">Frontend Dev</span>
          <span className="bento-tag-pill">React</span>
          <span className="bento-tag-pill">Responsive Design</span>
          <span className="bento-tag-pill">API Integration</span>
          <span className="bento-tag-pill">UI/UX</span>
        </div>
      </Link>

      {/* Row 4 */}
      <div
        className="bento-card bento-tools row-4"
        onMouseEnter={handleCardEnter}
        onMouseLeave={handleCardLeave}
      >
        <span className="card-glow"></span>
        <span className="bento-tools-label">Tools I use</span>
        <div className="bento-tools-icons">
          {/* React */}
          <div className="bento-tool-badge">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#61DAFB"
              strokeWidth="1"
            >
              <circle cx="12" cy="12" r="2" fill="#61DAFB" />
              <ellipse cx="12" cy="12" rx="10" ry="4.2" />
              <ellipse
                cx="12"
                cy="12"
                rx="10"
                ry="4.2"
                transform="rotate(60 12 12)"
              />
              <ellipse
                cx="12"
                cy="12"
                rx="10"
                ry="4.2"
                transform="rotate(120 12 12)"
              />
            </svg>
          </div>

          {/* Next.js */}
          <div className="bento-tool-badge">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--text-primary)"
              strokeWidth="1.6"
            >
              <circle cx="12" cy="12" r="10" />
              <path
                d="M9 8v8l8-8v8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* JavaScript */}
          <div className="bento-tool-badge">
            <svg viewBox="0 0 24 24">
              <rect width="24" height="24" rx="5" fill="#F7DF1E" />
              <text x="5" y="17" fontSize="10" fontWeight="700" fill="#060a12">
                JS
              </text>
            </svg>
          </div>

          {/* Git */}
          <div className="bento-tool-badge">
            <svg viewBox="0 0 24 24" fill="#F05033">
              <path d="M23.55 10.55L13.45.45a1.53 1.53 0 0 0-2.16 0L9.24 2.5l2.6 2.6a1.82 1.82 0 0 1 2.3 2.32l2.5 2.5a1.82 1.82 0 1 1-1.09 1.09l-2.34-2.34v6.15a1.82 1.82 0 1 1-1.5-.03V8.44a1.82 1.82 0 0 1-.99-2.39L8.2 3.53.45 11.29a1.53 1.53 0 0 0 0 2.16l10.1 10.1a1.53 1.53 0 0 0 2.16 0l10.84-10.84a1.53 1.53 0 0 0 0-2.16z" />
            </svg>
          </div>

          {/* Tailwind CSS */}
          <div className="bento-tool-badge">
            <svg viewBox="0 0 24 24" fill="#38BDF8">
              <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12z" />
            </svg>
          </div>
        </div>
      </div>

      <div
        className="bento-card bento-collab row-4"
        onMouseEnter={handleCardEnter}
        onMouseLeave={handleCardLeave}
      >
        <span className="card-glow"></span>
        <h3>Let's collab!</h3>
        <p>Let's turn your idea into reality with my development experience!</p>
        <Link href="/portfolio#contact" className="bento-collab-btn">
          Send a message now! →
        </Link>
      </div>
    </section>
  );
};

export default Home;
