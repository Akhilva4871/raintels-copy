import './Hero.css';
import { useEffect, useState } from 'react';
import './Hero.css';

function Hero() {
    const phrases = [
        'digital transformation.',
        'product engineering.',
        'Cloud & DevOps',
        'Your trusted CTO'
    ];

    const [phraseIndex, setPhraseIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setPhraseIndex((prev) => (prev + 1) % phrases.length);
        }, 3000);

        return () => clearInterval(interval);
    }, []);
    return (
        <section className="hero">

            {/* Left side */}
            <div className="hero-content">

                <p className="hero-eyebrow">
                    <span className="hero-dot">•</span>
                    YOUR TRUSTED CTO
                </p>

                <h1>
                    Build frictionless
                    <br />
                    enterprises.
                </h1>

                <div className="hero-subtitle">
                    <span>We deliver</span>

                    <span className="hero-animated-phrase">
                        {phrases[phraseIndex]}
                    </span>
                </div>

                <p className="hero-description">
                    Raintels is the reliable strategic partner behind
                    high-quality software — engineering products,
                    harmonising CRM &amp; ERP, and turning operations
                    into efficient, data-driven enterprises.
                </p>

                <div className="hero-buttons">

                    <a
                        href="/contact"
                        className="hero-primary-button"
                    >
                        Talk to a strategist
                        <span>→</span>
                    </a>

                    <a
                        href="/services"
                        className="hero-secondary-button"
                    >
                        Explore services
                    </a>

                </div>

                <div className="hero-trusted">
                    <span>Trusted by</span>

                    <div className="hero-clients">
                        <span>UNDP</span>
                        <span>KSHEC</span>
                        <span>TMX Transform</span>
                        <span>TEN</span>
                    </div>
                </div>

            </div>


            {/* Right side */}
            {/* Right side */}
            <div className="hero-visual">

                <div className="hero-circle">
                    <div className="hero-card">

                        {/* Top bar */}
                        <div className="hero-card-top">
                            <div className="browser-dots">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>

                            <div className="delivery-status">
                                <span></span>
                                delivery · live
                            </div>
                        </div>

                        {/* Engineering header */}
                        <div className="hero-card-header">

                            <div className="hero-card-icon">
                                <svg
                                    viewBox="0 0 48 48"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M24 3.5c1.3 0 2.4.9 2.7 2.1l.5 2a15.6 15.6 0 0 1 3.7 1.5l1.8-1c1.1-.6 2.5-.4 3.4.5s1.1 2.3.5 3.4l-1 1.8c.7 1.2 1.2 2.4 1.5 3.7l2 .5c1.2.3 2.1 1.4 2.1 2.7v3.6c0 1.3-.9 2.4-2.1 2.7l-2 .5a15.6 15.6 0 0 1-1.5 3.7l1 1.8c.6 1.1.4 2.5-.5 3.4s-2.3 1.1-3.4.5l-1.8-1c-1.2.7-2.4 1.2-3.7 1.5l-.5 2A2.75 2.75 0 0 1 24 44.5a2.75 2.75 0 0 1-2.7-2.1l-.5-2a15.6 15.6 0 0 1-3.7-1.5l-1.8 1c-1.1.6-2.5.4-3.4-.5s-1.1-2.3-.5-3.4l1-1.8a15.6 15.6 0 0 1-1.5-3.7l-2-.5A2.75 2.75 0 0 1 3.5 27.8v-3.6c0-1.3.9-2.4 2.1-2.7l2-.5c.3-1.3.8-2.5 1.5-3.7l-1-1.8c-.6-1.1-.4-2.5.5-3.4s2.3-1.1 3.4-.5l1.8 1c1.2-.7 2.4-1.2 3.7-1.5l.5-2A2.75 2.75 0 0 1 24 3.5Z"
                                        stroke="currentColor"
                                        strokeWidth="2.4"
                                        strokeLinejoin="round"
                                    />

                                    <path
                                        d="M24 15c3.6 4.2 6 7.5 6 10.6a6 6 0 1 1-12 0C18 22.5 20.4 19.2 24 15Z"
                                        fill="currentColor"
                                    />

                                    <circle
                                        cx="24"
                                        cy="26"
                                        r="2.6"
                                        fill="#ed211c"
                                    />
                                </svg>
                            </div>

                            <div>
                                <p className="hero-card-title">
                                    One engineering standard
                                </p>

                                <p className="hero-card-subtitle">
                                    Strategy · delivery · quality
                                </p>
                            </div>

                        </div>


                        {/* Stats */}
                        <div className="hero-card-stats">

                            <div>
                                <div className="hero-stat-label">
                                    <span>Quality</span>
                                    <span>98%</span>
                                </div>

                                <div className="hero-progress">
                                    <div
                                        className="hero-progress-quality"
                                        style={{ width: "98%" }}
                                    />
                                </div>
                            </div>


                            <div>
                                <div className="hero-stat-label">
                                    <span>Velocity</span>
                                    <span>86%</span>
                                </div>

                                <div className="hero-progress">
                                    <div
                                        className="hero-progress-velocity"
                                        style={{ width: "86%" }}
                                    />
                                </div>
                            </div>


                            <div className="hero-quality">
                                <span className="hero-shield">✓</span>
                                Quality-assured delivery
                            </div>

                        </div>

                    </div>
                </div>

                {/* Floating cards */}

                <div className="floating-card product-card">
                    <span className="floating-icon">⌘</span>
                    Product Engineering
                </div>

                <div className="floating-card cloud-card">
                    <span className="floating-icon">♧</span>
                    Cloud &amp; DevOps
                </div>

                <div className="floating-card tech-card">
                    <span className="floating-icon">✧</span>
                    Emerging Tech
                </div>

            </div>

        </section>
    );
}

export default Hero;