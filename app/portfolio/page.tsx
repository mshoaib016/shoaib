"use client";
import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";

const Portfolio2 = () => {
  const [typedText, setTypedText] = useState("");
  const roles = ["UI/UX Designer", "Frontend Developer", "Web Designer"];
  const sidenavRef = useRef(null);
  useEffect(() => {
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const type = () => {
      const currentRole = roles[roleIndex];
      if (!deleting) {
        charIndex++;
        setTypedText(currentRole.slice(0, charIndex));
        if (charIndex === currentRole.length) {
          deleting = true;
          setTimeout(type, 1500);
          return;
        }
      } else {
        charIndex--;
        setTypedText(currentRole.slice(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }
      setTimeout(type, deleting ? 40 : 90);
    };

    const timer = setTimeout(type, 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(
        sidenavRef.current,
        { y: -120, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" },
      )
        .fromTo(
          ".adam-nav-icon",
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            ease: "back.out(2.5)",
            stagger: 0.1,
          },
          "-=0.2",
        )
        .to(
          ".adam-sidenav-glow",
          { opacity: 1, duration: 2.5, ease: "power1.inOut" },
          "+=0.1",
        )
        .to(
          ".adam-sidenav-glow",
          { opacity: 1, duration: 2.5, ease: "power1.inOut" },
          "+=0.1",
        )
        .fromTo(
          ".adam-avatar-wrap",
          { scale: 0.7, opacity: 0, y: 20 },
          { scale: 1, opacity: 1, y: 0, duration: 0.7, ease: "back.out(1.7)" },
          "-=1.8",
        )
        .fromTo(
          ".adam-heading",
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
          "-=0.4",
        )
        .fromTo(
          ".adam-role",
          { y: 15, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" },
          "-=0.3",
        )
        .fromTo(
          ".adam-desc",
          { y: 15, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" },
          "-=0.3",
        )
        .fromTo(
          ".adam-buttons button",
          { scale: 0.8, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.4,
            stagger: 0.15,
            ease: "back.out(2)",
          },
          "-=0.2",
        );
    }, sidenavRef);

    return () => ctx.revert();
  }, []);
  return (
    <div>
      <section id="home" className="adam-hero">
        <nav className="adam-sidenav" ref={sidenavRef}>
          <span className="adam-sidenav-glow"></span>
          <button className="adam-nav-icon active">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M3 12l9-9 9 9" />
              <path d="M5 10v10h14V10" />
            </svg>
          </button>
          <button className="adam-nav-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
            </svg>
          </button>
          <button className="adam-nav-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M3 7l9 6 9-6" />
            </svg>
          </button>
          <button className="adam-nav-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M3 7h18M3 7v12a1 1 0 001 1h16a1 1 0 001-1V7M3 7l2-4h14l2 4" />
            </svg>
          </button>
          <button className="adam-nav-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M18 20V10M12 20V4M6 20v-6" />
            </svg>
          </button>
          <button className="adam-nav-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </button>
        </nav>

        <div className="adam-hero-content">
          <div className="adam-avatar-wrap">
            <img
              src="/Photo.png"
              alt="Muhammad Shoaib"
              className="adam-avatar"
            />
          </div>

          <h1 className="adam-heading">
            Hi, I'm <span className="adam-name">Shoaib</span>
          </h1>

          <p className="adam-role">
            I'm a <span className="adam-typed">{typedText}</span>
            <span className="adam-cursor">|</span>
          </p>

          <p className="adam-desc">
            I create beautiful, responsive web experiences using modern
            technologies. Passionate about clean code and user-centered design.
          </p>

          <div className="adam-buttons">
            <button className="adam-btn-primary">View My Work</button>
            <button className="adam-btn-outline">Download CV</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio2;
