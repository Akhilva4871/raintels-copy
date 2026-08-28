import "./Services.css";

function ArrowUpRight() {
    return (
        <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M7 7h10v10" />
            <path d="M7 17 17 7" />
        </svg>
    );
}

function ArrowRight() {
    return (
        <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
        </svg>
    );
}

function CodeIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m18 16 4-4-4-4" />
            <path d="m6 8-4 4 4 4" />
            <path d="m14.5 4-5 16" />
        </svg>
    );
}

function MobileIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="14" height="20" x="5" y="2" rx="2" />
            <path d="M12 18h.01" />
        </svg>
    );
}

function CloudIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4.2 15.1a7 7 0 1 1 9.93-9.858A7 7 0 0 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.2" />
            <path d="m9.228 15.852-.923-.383" />
            <path d="m9.228 18.148-.923.383" />
            <path d="m10.852 19.772-.383.924" />
            <path d="m13.148 14.228.383-.923" />
            <path d="m13.148 19.772-.383-.924" />
            <path d="m14.772 15.852.923-.383" />
            <path d="m14.772 18.148.923.383" />
        </svg>
    );
}

function SparklesIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
            <path d="M20 2v4" />
            <path d="M22 4h-4" />
            <circle cx="4" cy="20" r="2" />
        </svg>
    );
}

function CompassIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" />
        </svg>
    );
}

function ShieldIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
            <path d="m9 12 2 2 4-4" />
        </svg>
    );
}


function Services() {

    const services = [
        {
            title: "Web & Enterprise Development",
            subtitle: "Systems of record that scale with the business",
            description:
                "Robust web platforms and line-of-business applications engineered for reliability, security, and long-term maintainability.",
            link: "/services/web-enterprise-development",
            icon: <CodeIcon />
        },
        {
            title: "Mobile Development",
            subtitle: "Products that live in your customers' pockets",
            description:
                "Native and cross-platform mobile apps designed for adoption — smooth, accessible, and built to ship on both stores.",
            link: "/services/mobile-development",
            icon: <MobileIcon />
        },
        {
            title: "Cloud & DevOps",
            subtitle: "Infrastructure that stays out of your way",
            description:
                "Cloud architecture, migration, and delivery pipelines that make deployments boring — in the best possible way.",
            link: "/services/cloud-devops",
            icon: <CloudIcon />
        },
        {
            title: "Emerging Technology",
            subtitle: "New capabilities, applied to real problems",
            description:
                "AR, conversational AI, and analytics used with intent — to open genuinely new experiences and decisions, not chase hype.",
            link: "/services/emerging-technology",
            icon: <SparklesIcon />
        },
        {
            title: "Technology Consulting",
            subtitle: "Your trusted CTO, on demand",
            description:
                "Senior technology leadership and strategy for teams that need direction as much as delivery.",
            link: "/services/technology-consulting",
            icon: <CompassIcon />
        },
        {
            title: "Quality Engineering",
            subtitle: "Ship with confidence, not crossed fingers",
            description:
                "Testing woven through delivery so quality is designed in, not inspected at the end.",
            link: "/services/quality-engineering",
            icon: <ShieldIcon />
        }
    ];

    return (
        <section className="services-section">

            <div className="services-container">

                {/* Section heading */}
                <div className="services-heading-row">

                    <div className="services-heading-content">

                        <span className="services-eyebrow">
                            <span></span>
                            What we do
                        </span>

                        <h2>
                            Five capabilities,{" "}
                            <span>one standard</span> of engineering.
                        </h2>

                        <p>
                            From product engineering to quality assurance,
                            our services connect into a single, accountable
                            way of building software.
                        </p>

                    </div>

                    <a href="/services" className="all-services-button">
                        All services
                        <ArrowRight />
                    </a>

                </div>


                {/* Service cards */}
                <div className="services-grid">

                    {services.map((service, index) => (

                        <a
                            href={service.link}
                            className="service-card"
                            key={service.title}
                            style={{
                                "--reveal-delay": `${index * 80}ms`
                            }}
                        >

                            <span className="service-bottom-line"></span>

                            <span className="service-icon">
                                {service.icon}
                            </span>

                            <h3>{service.title}</h3>

                            <p className="service-subtitle">
                                {service.subtitle}
                            </p>

                            <p className="service-description">
                                {service.description}
                            </p>

                            <span className="service-link">
                                Explore service
                                <ArrowUpRight />
                            </span>

                        </a>

                    ))}

                </div>

            </div>

        </section>
    );
}

export default Services;