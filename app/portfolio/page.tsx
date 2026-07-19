"use client";
import React, { useEffect, useState, useRef } from "react";
import Footer from "../components/Footer";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [scrollY, setScrollY] = useState(0);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [showHeader, setShowHeader] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [animatedStats, setAnimatedStats] = useState({
    projects: 0,
    years: 0,
    clients: 0,
  });
  const [popupSkill, setPopupSkill] = useState(null);
  const [isOrbitPaused, setIsOrbitPaused] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    {
      type: "bot",
      text: "Hi! I'm Shoaib AI. Ask me anything about Muhammad Shoaib's skills, projects, or services!",
    },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [analyticsVisible, setAnalyticsVisible] = useState({
    webdev: false,
    shopify: false,
    wordpress: false,
    marketing: false,
  });

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  const serviceRef = useRef<HTMLSelectElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const webdevRef = useRef<HTMLDivElement>(null);
  const shopifyRef = useRef<HTMLDivElement>(null);
  const wordpressRef = useRef<HTMLDivElement>(null);
  const marketingRef = useRef<HTMLDivElement>(null);
  const tickerRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (tickerRef.current) {
        gsap.to(tickerRef.current, {
          xPercent: -50,
          repeat: -1,
          duration: 18,
          ease: "linear",
        });
      }
      if (marqueeRef.current) {
        gsap.to(marqueeRef.current, {
          xPercent: -50,
          repeat: -1,
          duration: 22,
          ease: "linear",
        });
      }
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setShowHeader(false);
        setMobileMenuOpen(false);
      } else {
        setShowHeader(true);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateStats();
          }
        });
      },
      { threshold: 0.5 },
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Hero entrance (plays once on load, no scroll trigger needed)
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      heroTl
        .from(".hero-badge", { y: 20, opacity: 0, duration: 0.6 })
        .from(
          ".hero-title > span",
          { y: 40, opacity: 0, duration: 0.7, stagger: 0.12 },
          "-=0.3",
        )
        .from(
          ".hero-skills-showcase",
          { y: 30, opacity: 0, duration: 0.6 },
          "-=0.2",
        )
        .from(
          ".hero-stats .stat-item",
          { y: 20, opacity: 0, duration: 0.5, stagger: 0.1 },
          "-=0.3",
        );

      // Generic stagger-reveal for any repeated card group, scroll-triggered
      const revealGroups = [
        ".skills-grid .skill-card",
        ".timeline-container .timeline-item",
        ".shopify-grid .shopify-card",
        ".wordpress-showcase .wordpress-card",
        ".marketing-dashboard .dashboard-card",
        ".features-grid .feature-box",
      ];

      revealGroups.forEach((selector) => {
        const items = gsap.utils.toArray(selector);
        if (items.length === 0) return;

        gsap.from(items, {
          y: 32,
          opacity: 0,
          duration: 0.6,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: items[0] as Element,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
      });

      // Section titles: slide-in from left as they enter view
      gsap.utils.toArray(".section-title").forEach((el) => {
        gsap.from(el as Element, {
          x: -30,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el as Element,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        });
      });

      // Contact card: gentle fade+scale on scroll
      gsap.from(".contact-container", {
        y: 40,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-container",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    }, canvasRef); // scope cleanup to the container

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const sections = [
      { ref: webdevRef, key: "webdev" },
      { ref: shopifyRef, key: "shopify" },
      { ref: wordpressRef, key: "wordpress" },
      { ref: marketingRef, key: "marketing" },
    ];

    const observers = sections.map(({ ref, key }) => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setAnalyticsVisible((prev) => ({ ...prev, [key]: true }));
            }
          });
        },
        { threshold: 0.1 },
      );
      if (ref.current) observer.observe(ref.current);
      return observer;
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const animateStats = () => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const easeOut = 1 - Math.pow(1 - progress, 3);

      setAnimatedStats({
        projects: Math.floor(easeOut * 6),
        years: Math.floor(easeOut * 2),
        clients: Math.floor(easeOut * 6),
      });

      if (step >= steps) {
        clearInterval(timer);
        setAnimatedStats({ projects: 6, years: 2, clients: 6 });
      }
    }, interval);
  };

  // FIX: plain string param instead of destructured object (was {input}:any)
  const getAIResponse = (input: string) => {
    const lowerInput = input.toLowerCase();

    if (
      lowerInput.includes("skill") ||
      lowerInput.includes("technology") ||
      lowerInput.includes("tech") ||
      lowerInput.includes("html") ||
      lowerInput.includes("css") ||
      lowerInput.includes("javascript") ||
      lowerInput.includes("react")
    ) {
      return "Muhammad Shoaib is proficient in HTML5 (95%), CSS3 (90%), JavaScript (88%), and React (85%). He also has expertise in Shopify Liquid (85%), WordPress/Elementor (90%), and various digital marketing platforms.";
    }

    if (
      lowerInput.includes("project") ||
      lowerInput.includes("work") ||
      lowerInput.includes("portfolio") ||
      lowerInput.includes("globaxify") ||
      lowerInput.includes("taqwa") ||
      lowerInput.includes("secretwear") ||
      lowerInput.includes("arqi") ||
      lowerInput.includes("end clothing") ||
      lowerInput.includes("bubulab")
    ) {
      return "Shoaib has completed 6+ projects including Globaxify (Business Website), Taqwa Services (Service Platform), SecretWear Store (Fashion E-commerce), Arqi Lounging (Premium Brand), END Clothing (High-Performance Store), and Bubulab Store (WordPress E-commerce).";
    }

    if (
      lowerInput.includes("experience") ||
      lowerInput.includes("year") ||
      lowerInput.includes("client")
    ) {
      return "Muhammad Shoaib has 2+ years of professional experience as a Frontend Developer and has worked with 6+ clients on various web development and e-commerce projects.";
    }

    if (
      lowerInput.includes("service") ||
      lowerInput.includes("shopify") ||
      lowerInput.includes("wordpress") ||
      lowerInput.includes("web dev") ||
      lowerInput.includes("marketing") ||
      lowerInput.includes("e-commerce")
    ) {
      return "Shoaib offers Frontend Web Development (HTML/CSS/JS/React), Shopify Store Development (Liquid/Theme customization), WordPress Development (Elementor/Custom themes), and Digital Marketing services (Meta Ads, TikTok Ads, Amazon PPC, Social Media Strategy).";
    }

    if (
      lowerInput.includes("contact") ||
      lowerInput.includes("email") ||
      lowerInput.includes("phone") ||
      lowerInput.includes("hire") ||
      lowerInput.includes("upwork") ||
      lowerInput.includes("github") ||
      lowerInput.includes("linkedin")
    ) {
      return "You can contact Muhammad Shoaib via email (shoaibhanif163@example.com), phone (+92 300 7364016), or through his social profiles. He's available 24/7.";
    }

    if (
      lowerInput.includes("price") ||
      lowerInput.includes("cost") ||
      lowerInput.includes("rate") ||
      lowerInput.includes("budget") ||
      lowerInput.includes("charge")
    ) {
      return "Pricing depends on project scope and requirements. For a detailed quote, please use the contact form or WhatsApp for a faster response. Shoaib offers competitive rates for quality work.";
    }

    if (
      lowerInput.includes("available") ||
      lowerInput.includes("free") ||
      lowerInput.includes("open") ||
      lowerInput.includes("busy")
    ) {
      return "Yes! Muhammad Shoaib is currently OPEN TO WORK and available for freelance projects 24/7.";
    }

    if (
      lowerInput.includes("location") ||
      lowerInput.includes("country") ||
      lowerInput.includes("city") ||
      lowerInput.includes("pakistan")
    ) {
      return "Muhammad Shoaib is based in Pakistan and works remotely with clients worldwide.";
    }

    if (
      lowerInput.includes("hi") ||
      lowerInput.includes("hello") ||
      lowerInput.includes("hey") ||
      lowerInput.includes("salam") ||
      lowerInput.includes("assalam")
    ) {
      return "Hello! I'm Shoaib's AI assistant. I can tell you about his skills, projects, services, and how to contact him. What would you like to know?";
    }

    return "I can help you with information about Muhammad Shoaib's skills (Frontend Development, Shopify, WordPress, Marketing), his completed projects, experience, or how to contact him. What specifically would you like to know?";
  };

  // FIX: React passes the event object directly, not {e: event} (was {e}:any)
  const handleChatSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    setChatMessages((prev) => [...prev, { type: "user", text: chatInput }]);

    const response = getAIResponse(chatInput);

    setTimeout(() => {
      setChatMessages((prev) => [...prev, { type: "bot", text: response }]);
    }, 800);

    setChatInput("");
  };

  // FIX: React passes the event object directly, not {e: event} (was {e}:any)
  const handleFileDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      setChatMessages((prev) => [
        ...prev,
        { type: "user", text: `[File: ${files[0].name}]` },
      ]);
      setTimeout(() => {
        setChatMessages((prev) => [
          ...prev,
          {
            type: "bot",
            text: "I've received your file. Shoaib will review it and get back to you soon. For urgent matters, please use WhatsApp or email.",
          },
        ]);
      }, 1000);
    }
  };

  // FIX: plain string param instead of destructured object (was {id}:any)
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
      setMobileMenuOpen(false);
    }
  };

  // FIX: wired up + uncommented mailto logic so the "Send Email" button actually works
  const handleEmailSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const name = nameRef.current?.value || "";
    const userEmail = emailRef.current?.value || "";
    const subject = subjectRef.current?.value || "Project Inquiry";
    const service = serviceRef.current?.value || "";
    const message = messageRef.current?.value || "";

    const body = `Name: ${name}%0AEmail: ${userEmail}%0AService: ${service}%0A%0AMessage:%0A${encodeURIComponent(message)}`;
    const mailtoLink = `mailto:shoaibhanif163@example.com?subject=${encodeURIComponent(subject)}&body=${body}`;

    window.location.href = mailtoLink;
  };

  const skillsData = [
    {
      name: "HTML5",
      level: 95,
      detail: "Semantic markup, accessibility, SEO optimization",
    },
    {
      name: "CSS3",
      level: 90,
      detail: "Flexbox, Grid, animations, responsive design",
    },
    {
      name: "JavaScript",
      level: 88,
      detail: "ES6+, DOM manipulation, async programming",
    },
    {
      name: "React",
      level: 85,
      detail: "Hooks, Context API, component architecture",
    },
    {
      name: "Shopify",
      level: 82,
      detail: "Liquid, theme development, store customization",
    },
    {
      name: "WordPress",
      level: 80,
      detail: "Custom themes, Elementor, plugin integration",
    },
  ];

  const webProjects = [
    {
      name: "Globaxify Official",
      type: "Business Website",
      status: "COMPLETED",
      priority: "HIGH",
      tech: ["HTML", "CSS", "JavaScript"],
      description:
        "Modern business website designed to showcase services, team expertise, and client engagement with a clean UI.",
      deliverables: [
        "Responsive frontend",
        "Service showcase",
        "Team section",
        "Contact integration",
      ],
      image: "assets/Globaxify.png",
      link: "https://globaxify.online/",
      color: "#3b82f6",
    },
    {
      name: "Taqwa Services",
      type: "Service Platform",
      status: "COMPLETED",
      priority: "MEDIUM",
      tech: ["HTML", "CSS", "JavaScript"],
      description:
        "A professional service-based website designed to present digital solutions and enhance online presence.",
      deliverables: [
        "Service catalog",
        "Digital solutions",
        "Online presence",
        "Client portal",
      ],
      image: "assets/Taqwa.png",
      link: "https://taqwa.services/",
      color: "#8b5cf6",
    },
  ];

  const shopifyProjects = [
    {
      name: "Glixxy Store",
      type: "Fashion Store",
      status: "COMPLETED",
      priority: "URGENT",
      tech: ["Liquid", "HTML", "CSS"],
      description:
        "Discover trendy styles with a fast and seamless shopping journey.",
      features: [
        "Product filtering",
        "Cart system",
        "Checkout flow",
        "Mobile responsive",
      ],
      logo: "assets/Glixxy logo.png",
      image: "assets/Glixxy.png",
      link: "https://glixxy.com/",
      color: "#e98d24",
    },
    {
      name: "Arqi Lounging",
      type: "Premium Brand",
      status: "COMPLETED",
      priority: "HIGH",
      tech: ["Shopify", "Liquid", "Apps"],
      description: "Premium lounging experiences and brand identity showcase.",
      features: [
        "Brand showcase",
        "Premium UI",
        "Experience booking",
        "Gallery",
      ],
      logo: "assets/arqui logo.png",
      image: "assets/Arqi Lounging.png",
      link: "https://arqilounging.com/",
      color: "#f59e0b",
    },
    {
      name: "END Clothing",
      type: "High-Performance Store",
      status: "COMPLETED",
      priority: "URGENT",
      tech: ["Custom Liquid", "HTML", "CSS"],
      description:
        "High-performance fashion e-commerce handling heavy traffic.",
      features: [
        "High traffic handling",
        "Performance optimized",
        "Modern UI",
        "Scalable",
      ],
      logo: "assets/end logo.png",
      image: "assets/End.png",
      link: "https://www.endclothing.com/gb",
      color: "#ef4444",
    },
  ];

  const wordpressProjects = [
    {
      name: "Bubulab Store",
      type: "E-Commerce",
      status: "COMPLETED",
      priority: "MEDIUM",
      tech: ["WordPress", "Elementor", "Plugins"],
      description: "Modern WordPress e-commerce with smooth navigation.",
      features: [
        "Elementor builder",
        "Product showcase",
        "Smooth navigation",
        "Plugin integration",
      ],
      logo: "assets/bubu lab logo.png",
      image: "assets/Bubu lab.png",
      link: "https://www.bubulabstore.com/",
      color: "#21759b",
    },
  ];

  const marketingSkills = [
    {
      name: "Meta Ads",
      level: 90,
      icon: "",
      detail:
        "Facebook & Instagram ad campaigns, audience targeting, retargeting strategies",
    },
    {
      name: "TikTok Ads",
      level: 85,
      icon: "",
      detail:
        "Viral content strategy, TikTok Shop integration, influencer collaborations",
    },
    {
      name: "Amazon PPC",
      level: 80,
      icon: "",
      detail: "Sponsored products, brand registry, A+ content optimization",
    },
    {
      name: "Social Media Strategy",
      level: 88,
      icon: "",
      detail: "Content calendars, engagement analytics, community management",
    },
    {
      name: "Brand Awareness",
      level: 82,
      icon: "",
      detail: "Brand positioning, visual identity, campaign storytelling",
    },
    {
      name: "Content Creation",
      level: 87,
      icon: "",
      detail: "Copywriting, visual content, video production, SEO content",
    },
  ];

  // FIX: added shopify/wordpress/marketing so nav actually reaches those sections
  // (web-dev removed from nav since that section is currently commented out)
  const navItems = [
    "home",
    "about",
    "shopify",
    "wordpress",
    "marketing",
    "contact",
  ];

  return (
    <div className="portfolio-container">
      {/* Background Canvas */}
      <canvas ref={canvasRef} className="particle-canvas" />

      {/* Fixed Left Side - Logo/Name */}
      <div className="fixed-left">
        <div className="fixed-brand">
          <img
            src="assets/Fav Icon.jpeg"
            alt="Muhammad Shoaib"
            className="fixed-avatar"
          />
          <div className="fixed-info">
            <span className="fixed-badge">FRONTEND DEVELOPER</span>
            <span className="fixed-name">MUHAMMAD SHOAIB</span>
          </div>
        </div>
      </div>

      {/* Fixed Right Side - AI Button */}
      <div className="fixed-right">
        <button className="ai-float-button" onClick={() => setChatOpen(true)}>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          <span>Ask AI</span>
        </button>
      </div>

      <nav
        className={`glass-nav desktop-nav ${showHeader ? "visible" : "hidden"}`}
      >
        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item}>
              <button
                onClick={() => scrollToSection(item)}
                className={activeSection === item ? "active" : ""}
              >
                {item === "web-dev"
                  ? "Web Dev"
                  : item === "wordpress"
                    ? "WordPress"
                    : item.charAt(0).toUpperCase() + item.slice(1)}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <nav className={`mobile-nav ${showHeader ? "visible" : "hidden"}`}>
        <div className="mobile-nav-inner">
          {/* Left: Avatar + Name */}
          <div className="mobile-brand">
            <img
              src="assets/Fav Icon.jpeg"
              alt="Muhammad Shoaib"
              className="mobile-avatar"
            />
            <div className="mobile-brand-info">
              <span className="mobile-badge">FRONTEND DEVELOPER</span>
              <span className="mobile-name">MUHAMMAD SHOAIB</span>
            </div>
          </div>

          <div className="mobile-nav-actions">
            <button className="mobile-ai-btn" onClick={() => setChatOpen(true)}>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              <span>AI</span>
            </button>
            <button
              className={`hamburger ${mobileMenuOpen ? "open" : ""}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>

        <div className={`mobile-menu ${mobileMenuOpen ? "open" : ""}`}>
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item)}
              className={`mobile-menu-item ${activeSection === item ? "active" : ""}`}
            >
              {item === "web-dev"
                ? "Web Dev"
                : item === "wordpress"
                  ? "WordPress"
                  : item.charAt(0).toUpperCase() + item.slice(1)}
            </button>
          ))}
        </div>
      </nav>

      {chatOpen && (
        <div className="chat-overlay" onClick={() => setChatOpen(false)}>
          <div
            className="chat-modal glass-chat"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="chat-header">
              <div className="chat-avatar">
                <img src="assets/Fav Icon.jpeg" alt="Shoaib" />
                <span className="online-dot"></span>
              </div>
              <div className="chat-info">
                <h4>Shoaib AI Assistant</h4>
                <span>Online</span>
              </div>
              <button className="chat-close" onClick={() => setChatOpen(false)}>
                ×
              </button>
            </div>
            <div className="chat-body">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`chat-message ${msg.type}`}>
                  {msg.type === "bot" && (
                    <img
                      src="assets/Fav Icon.jpeg"
                      alt="Shoaib"
                      className="msg-avatar"
                    />
                  )}
                  <div className="msg-bubble">{msg.text}</div>
                </div>
              ))}
            </div>
            <form className="chat-footer" onSubmit={handleChatSubmit}>
              <div
                className="chat-input-wrapper"
                onDrop={handleFileDrop}
                onDragOver={(e) => e.preventDefault()}
              >
                <input
                  type="text"
                  placeholder="Type a message or drop a file..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  className="chat-input"
                />
                <button type="submit" className="chat-send">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      <section className="engineer-intro">
        <div className="engineer-intro-text">
          <span className="engineer-year-tag">© 2026</span>
          <h1 className="engineer-big-title">
            FRONTEND
            <br />
            DEVELOPER
          </h1>
        </div>
        <div className="engineer-portrait">
          <img src="/assets/Fav Icon.jpeg" alt="Muhammad Shoaib" />
        </div>
      </section>

      <div className="ticker-strip">
        <div className="ticker-track" ref={tickerRef}>
          {Array.from({ length: 2 }).map((_, i) => (
            <React.Fragment key={i}>
              <span>Building Since 2023</span>
              <span>Frontend Development</span>
              <span>Shopify &amp; WordPress</span>
              <span>Digital Marketing</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      <section className="bio-section">
        <p className="bio-eyebrow">// Hey!</p>
        <h2 className="bio-heading">
          I'm Shoaib, a frontend developer based in Pakistan.
        </h2>
        <p className="bio-paragraph">
          I build modern web applications, Shopify stores, and WordPress sites
          with a strong focus on clean interfaces and smooth, intentional
          motion.
        </p>
        <p className="bio-paragraph">
          Over the past couple of years I've shipped e-commerce stores, business
          websites, and marketing campaigns for clients across different
          industries — always aiming for work that feels fast, polished, and
          easy to use.
        </p>
        <button className="bio-cta" onClick={() => scrollToSection("contact")}>
          Get In Touch
        </button>
      </section>

      <div className="marquee-section">
        <div className="marquee-line" ref={marqueeRef}>
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i}>
              <span className="filled">Let's build something great.</span> Clean
              code, real results.{" "}
            </span>
          ))}
        </div>
      </div>

      <section id="home" className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="pulse-dot"></span>
            Open to Work • Available for Freelance
          </div>

          <h1 className="hero-title">
            <span className="gradient-text">Frontend Developer</span>
            <br />
            <span className="outline-text">Crafting Digital</span>
            <br />
            <span className="gradient-text-2">Experiences</span>
          </h1>

          <div className="hero-skills-showcase">
            <h3 className="skills-title">Technical Expertise</h3>
            <div className="skills-grid">
              {skillsData.map((skill, index) => (
                <div key={index} className="skill-card glass-skill">
                  <div className="skill-header">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percent">{skill.level}%</span>
                  </div>
                  <div className="skill-progress">
                    <div
                      className="skill-fill"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-stats" ref={statsRef}>
            <div className="stat-item glass-stat">
              <span className="stat-number">{animatedStats.projects}+</span>
              <span className="stat-label">Projects</span>
            </div>
            <div className="stat-item glass-stat">
              <span className="stat-number">{animatedStats.years}+</span>
              <span className="stat-label">Years</span>
            </div>
            <div className="stat-item glass-stat">
              <span className="stat-number">{animatedStats.clients}+</span>
              <span className="stat-label">Clients</span>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="about-section">
        <h2 className="section-title">Journey & Expertise</h2>

        <div className="timeline-container">
          <div className="timeline-line"></div>

          <div className="timeline-item">
            <div className="timeline-dot blue"></div>
            <div className="timeline-card glass-timeline blue-border">
              <h3>Web Foundations</h3>
              <ul>
                <li>HTML & CSS Mastery</li>
                <li>JavaScript Fundamentals</li>
                <li>Responsive Design Principles</li>
                <li>DOM Manipulation Expert</li>
              </ul>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot cyan"></div>
            <div className="timeline-card glass-timeline cyan-border">
              <h3>React & Modern Frontend</h3>
              <ul>
                <li>Component-Based Architecture</li>
                <li>Hooks & State Management</li>
                <li>Modern ES6+ JavaScript</li>
                <li>Performance Optimization</li>
              </ul>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot purple"></div>
            <div className="timeline-card glass-timeline purple-border">
              <h3>Shopify Development</h3>
              <ul>
                <li>Theme Development</li>
                <li>Liquid Customization</li>
                <li>Store Architecture</li>
                <li>App Integration</li>
              </ul>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot pink"></div>
            <div className="timeline-card glass-timeline pink-border">
              <h3>Digital Marketing</h3>
              <ul>
                <li>Social Media Strategy</li>
                <li>Paid Advertising (Meta/TikTok)</li>
                <li>Brand Awareness Campaigns</li>
                <li>Content Planning</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* web-dev section intentionally left commented out, same as source */}

      <section id="shopify" className="shopify-section" ref={shopifyRef}>
        <div className="section-header">
          <h2 className="section-title">Shopify Development</h2>
          <p className="section-subtitle">
            E-commerce solutions that convert visitors to customers
          </p>
        </div>

        <div className="skills-analytics glass-analytics">
          <h3>Skill Analytics</h3>
          <div className="analytics-grid">
            {[
              { name: "Liquid", level: 85 },
              { name: "Theme Dev", level: 88 },
              { name: "Store Setup", level: 90 },
              { name: "App Integration", level: 75 },
            ].map((skill, index) => (
              <div key={index} className="analytics-item">
                <div className="analytics-header">
                  <span>{skill.name}</span>
                  <span>{analyticsVisible.shopify ? skill.level : 0}%</span>
                </div>
                <div className="analytics-bar">
                  <div
                    className="analytics-fill"
                    style={{
                      width: analyticsVisible.shopify
                        ? `${skill.level}%`
                        : "0%",
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="shopify-grid">
          {shopifyProjects.map((project, index) => (
            <div key={index} className="shopify-card glass-shopify">
              <div className="shopify-header">
                <div className="shopify-tags">
                  <span className="tag status">{project.status}</span>
                  <span className="tag priority">{project.priority}</span>
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shopify-logo-link"
                >
                  <img
                    src={project.logo}
                    alt={project.name}
                    className="shopify-logo"
                  />
                </a>
                <h3>{project.name}</h3>
                <p className="shopify-type">{project.type}</p>
              </div>

              <div className="shopify-preview">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={project.image}
                    alt={project.name}
                    className="shopify-preview-img"
                  />
                </a>
              </div>

              <div className="shopify-details">
                <p>{project.description}</p>
                <div className="tech-stack">
                  {project.tech.map((t, i) => (
                    <span key={i} className="stack-tag">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="features-list">
                  <h4>Key Features</h4>
                  <ul>
                    {project.features.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="wordpress" className="wordpress-section" ref={wordpressRef}>
        <div className="section-header">
          <h2 className="section-title">WordPress Development</h2>
          <p className="section-subtitle">
            Custom themes and powerful plugins for scalable solutions
          </p>
        </div>

        <div className="skills-analytics glass-analytics">
          <h3>Skill Analytics</h3>
          <div className="analytics-grid">
            {[
              { name: "Elementor", level: 90 },
              { name: "Custom Themes", level: 82 },
              { name: "WooCommerce", level: 78 },
              { name: "Plugin Dev", level: 70 },
            ].map((skill, index) => (
              <div key={index} className="analytics-item">
                <div className="analytics-header">
                  <span>{skill.name}</span>
                  <span>{analyticsVisible.wordpress ? skill.level : 0}%</span>
                </div>
                <div className="analytics-bar">
                  <div
                    className="analytics-fill"
                    style={{
                      width: analyticsVisible.wordpress
                        ? `${skill.level}%`
                        : "0%",
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="wordpress-showcase">
          {wordpressProjects.map((project, index) => (
            <div key={index} className="wordpress-card glass-wordpress">
              <div className="wordpress-main">
                <div className="wordpress-info">
                  <div className="wordpress-tags">
                    <span className="tag status">{project.status}</span>
                    <span className="tag priority">{project.priority}</span>
                  </div>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="wordpress-logo-link"
                  >
                    <img
                      src={project.logo}
                      alt={project.name}
                      className="wordpress-logo"
                    />
                  </a>
                  <h3>{project.name}</h3>
                  <p className="wordpress-type">{project.type}</p>
                  <p className="wordpress-desc">{project.description}</p>
                  <div className="tech-stack">
                    {project.tech.map((t, i) => (
                      <span key={i} className="stack-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="wordpress-preview">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src={project.image}
                      alt={project.name}
                      className="wordpress-preview-img"
                    />
                  </a>
                </div>
              </div>

              <div className="wordpress-features">
                <h4>Key Features</h4>
                <div className="features-grid">
                  {project.features.map((f, i) => (
                    <div key={i} className="feature-box glass-feature">
                      <span className="feature-num">0{i + 1}</span>
                      <span className="feature-name">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="marketing" className="marketing-section" ref={marketingRef}>
        <div className="section-header">
          <h2 className="section-title">Digital Marketing</h2>
          <p className="section-subtitle">
            Data-driven campaigns that deliver measurable results
          </p>
        </div>

        <div className="skills-analytics glass-analytics">
          <h3>Skill Analytics</h3>
          <div className="analytics-grid">
            {marketingSkills.map((skill, index) => (
              <div key={index} className="analytics-item">
                <div className="analytics-header">
                  <span>
                    {skill.icon} {skill.name}
                  </span>
                  <span>{analyticsVisible.marketing ? skill.level : 0}%</span>
                </div>
                <div className="analytics-bar">
                  <div
                    className="analytics-fill"
                    style={{
                      width: analyticsVisible.marketing
                        ? `${skill.level}%`
                        : "0%",
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="marketing-dashboard">
          <div className="dashboard-card glass-dash">
            <h4>Campaign Performance</h4>
            <div className="performance-metrics">
              <div className="metric">
                <span className="metric-value">85%</span>
                <span className="metric-label">Success Rate</span>
              </div>
              <div className="metric">
                <span className="metric-value">50+</span>
                <span className="metric-label">Campaigns</span>
              </div>
              <div className="metric">
                <span className="metric-value">3x</span>
                <span className="metric-label">Avg. ROI</span>
              </div>
            </div>
          </div>

          <div className="dashboard-card glass-dash">
            <h4>Platform Expertise</h4>
            <div className="platform-grid">
              {[
                { name: "Meta Ads", percent: 90 },
                { name: "TikTok Ads", percent: 85 },
                { name: "Amazon PPC", percent: 80 },
                { name: "Google Ads", percent: 75 },
                { name: "LinkedIn", percent: 70 },
                { name: "Twitter", percent: 65 },
              ].map((platform, i) => (
                <div key={i} className="platform-item">
                  <div className="platform-header">
                    <span className="platform-name">{platform.name}</span>
                    <span className="platform-percent">
                      {platform.percent}%
                    </span>
                  </div>
                  <div className="platform-bar">
                    <div
                      className="platform-fill"
                      style={{ width: `${platform.percent}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="dashboard-card glass-dash wide">
            <h4>Service Workflow</h4>
            <div className="workflow-steps">
              <div className="step">
                <div className="step-num">01</div>
                <span>Strategy</span>
              </div>
              <div className="step-arrow">→</div>
              <div className="step">
                <div className="step-num">02</div>
                <span>Creation</span>
              </div>
              <div className="step-arrow">→</div>
              <div className="step">
                <div className="step-num">03</div>
                <span>Launch</span>
              </div>
              <div className="step-arrow">→</div>
              <div className="step">
                <div className="step-num">04</div>
                <span>Optimize</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="contact-container glass-contact">
          <h2 className="section-title">Let's Work Together</h2>

          <div className="contact-grid">
            <div className="contact-info">
              <h3>Ready to start your project?</h3>
              <p>
                I'm available for freelance work and open to new opportunities.
              </p>

              <div className="contact-details">
                <div className="detail-item">
                  <span className="detail-icon">👤</span>
                  <div>
                    <span className="detail-label">Name</span>
                    <span className="detail-value">Muhammad Shoaib</span>
                  </div>
                </div>
                <div className="detail-item">
                  <span className="detail-icon">📧</span>
                  <div>
                    <span className="detail-label">Email</span>
                    <a
                      href="mailto:shoaibhanif163@example.com"
                      className="detail-value"
                      style={{ textDecoration: "none", color: "inherit" }}
                    >
                      shoaibhanif163@example.com
                    </a>
                  </div>
                </div>
                <div className="detail-item">
                  <span className="detail-icon">📱</span>
                  <div>
                    <span className="detail-label">Phone</span>
                    <a
                      href="tel:+923007364016"
                      className="detail-value"
                      style={{ textDecoration: "none", color: "inherit" }}
                    >
                      +92 300 7364016
                    </a>
                  </div>
                </div>
                <div className="detail-item">
                  <span className="detail-icon">📍</span>
                  <div>
                    <span className="detail-label">Location</span>
                    <span className="detail-value">Pakistan</span>
                  </div>
                </div>
                <div className="detail-item">
                  <span className="detail-icon">🕐</span>
                  <div>
                    <span className="detail-label">Working Hours</span>
                    <span className="detail-value">24/7</span>
                  </div>
                </div>
              </div>

              <div className="social-links">
                <a
                  href="https://www.upwork.com/freelancers/~0193824f473b9931d6"
                  className="social-link glass-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="social-icon"
                    fill="currentColor"
                  >
                    <path d="M16.998 8.502c-1.018 0-1.93.52-2.51 1.313-.84-1.247-1.45-2.65-1.77-4.146H9.982v5.96c0 1.5-.975 2.483-2.31 2.483-1.336 0-2.31-.982-2.31-2.483V5.67H2.625v5.96c0 3.01 2.04 5.122 5.047 5.122 3.006 0 5.046-2.112 5.046-5.122v-.27c.34.525.713 1.026 1.12 1.49l-.01-.01c.72.84 1.63 1.912 3.17 1.912 2.42 0 4.377-1.958 4.377-4.375 0-2.42-1.958-4.375-4.377-4.375zm0 6.11c-.96 0-1.79-.58-2.15-1.406.52-.94 1.02-1.967 1.44-3.045.22-.57.42-1.15.59-1.74.05 0 .08-.01.12-.01 1.3 0 2.35 1.05 2.35 2.35 0 1.3-1.05 2.35-2.35 2.35z" />
                  </svg>

                  <span>Upwork</span>
                </a>
                <a
                  href="https://github.com/mshoaib016"
                  className="social-link glass-link"
                >
                  <svg
                    className="social-icon"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/muhammad-shoaib-a5a49a408?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                  className="social-link glass-link"
                >
                  <svg
                    className="social-icon"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  LinkedIn
                </a>
              </div>
            </div>

            <form
              className="contact-form glass-form"
              onSubmit={handleEmailSubmit}
            >
              <div className="form-group">
                <input
                  ref={nameRef}
                  type="text"
                  placeholder="Your Name"
                  className="glass-input"
                />
              </div>
              <div className="form-group">
                <input
                  ref={emailRef}
                  type="email"
                  placeholder="Your Email"
                  className="glass-input"
                />
              </div>
              <div className="form-group">
                <input
                  ref={subjectRef}
                  type="text"
                  placeholder="Subject"
                  className="glass-input"
                />
              </div>
              <div className="form-group">
                <select ref={serviceRef} className="glass-input">
                  <option value="">Select Service</option>
                  <option value="web">Web Development</option>
                  <option value="shopify">Shopify Store</option>
                  <option value="wordpress">WordPress Site</option>
                  <option value="marketing">Digital Marketing</option>
                </select>
              </div>
              <div className="form-group">
                <textarea
                  ref={messageRef}
                  placeholder="Tell me about your project..."
                  className="glass-input"
                  rows={5}
                ></textarea>
              </div>
              <div className="form-buttons">
                <button type="submit" className="submit-btn email-btn">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  Send Email
                </button>
                <a
                  href="https://wa.me/923007364016"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="submit-btn whatsapp-btn"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  WhatsApp
                </a>
              </div>
              <p className="form-note">
                Email is best for detailed project briefs and attachments.
                WhatsApp works well when you want a faster, more direct
                conversation.
              </p>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Portfolio;
