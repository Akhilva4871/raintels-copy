import { useState } from 'react';

function Navbar() {
    const [activeMenu, setActiveMenu] = useState(null);

    const services = [
        'Web & Enterprise Development',
        'Mobile Development',
        'Cloud & DevOps',
        'Emerging Technology',
        'Technology Consulting',
        'Quality Engineering',
    ];

    const industries = [
        {
            name: 'Logistics',
            description:
                'Tracking, routing, and fleet intelligence that keep goods and people moving.',
            icon: '🚚',
        },
        {
            name: 'Fintech',
            description:
                'Secure, compliant platforms for payments, lending, and financial insight.',
            icon: '▣',
        },
        {
            name: 'Retail',
            description:
                'Connected commerce and vertical ERP that unify inventory, sales, and experience.',
            icon: '🛍',
        },
        {
            name: 'Insurance',
            description:
                'Digital workflows and decisioning that make insurance simpler and faster.',
            icon: '✓',
        },
        {
            name: 'Automotive',
            description:
                'Connected systems for modern automotive operations and customer experience.',
            icon: '▤',
        },
        {
            name: 'Healthcare',
            description:
                'Secure technology that improves care delivery and health outcomes.',
            icon: '⚕',
        },
        {
            name: 'Agriculture',
            description:
                'Technology that helps agriculture become smarter, more efficient, and connected.',
            icon: '♧',
        },
        {
            name: 'Media',
            description:
                'Digital platforms that connect content, audiences, and experiences.',
            icon: '▸',
        },
        {
            name: 'Government',
            description:
                'Modern digital systems that make public services more accessible and efficient.',
            icon: '▣',
        },
    ];

    return (
        <header className="navbar">
            <nav className="navbar-inner">

                {/* Logo */}
                <a href="/" className="logo">
                    <span className="logo-icon">⚙</span>
                    <span>raintels<span className="logo-dot">.</span></span>
                </a>

                {/* Navigation */}
                <ul className="nav-links">

                    {/* Services */}
                    <li
                        className="nav-item"
                        onMouseEnter={() => setActiveMenu('services')}
                        onMouseLeave={() => setActiveMenu(null)}
                    >
                        <a href="/services">
                            Services
                            <span className="arrow">
                                {activeMenu === 'services' ? '⌃' : '⌄'}
                            </span>
                        </a>

                        {activeMenu === 'services' && (
                            <div
                                className="mega-menu"
                                onMouseEnter={() => setActiveMenu('services')}
                            >
                                <div className="mega-menu-inner">

                                    <div className="services-grid">

                                        <a
                                            href="/services/web-enterprise-development"
                                            className="service-item"
                                        >
                                            <div className="service-icon">&lt;/&gt;</div>

                                            <div>
                                                <h3>Web &amp; Enterprise Development</h3>
                                                <p>
                                                    Systems of record that scale with the business
                                                </p>
                                            </div>
                                        </a>

                                        <a
                                            href="/services/mobile-development"
                                            className="service-item"
                                        >
                                            <div className="service-icon">▯</div>

                                            <div>
                                                <h3>Mobile Development</h3>
                                                <p>
                                                    Products that live in your customers' pockets
                                                </p>
                                            </div>
                                        </a>

                                        <a
                                            href="/services/cloud-devops"
                                            className="service-item"
                                        >
                                            <div className="service-icon">♧</div>

                                            <div>
                                                <h3>Cloud &amp; DevOps</h3>
                                                <p>
                                                    Infrastructure that stays out of your way
                                                </p>
                                            </div>
                                        </a>

                                        <a
                                            href="/services/emerging-technology"
                                            className="service-item"
                                        >
                                            <div className="service-icon">✧</div>

                                            <div>
                                                <h3>Emerging Technology</h3>
                                                <p>
                                                    New capabilities, applied to real problems
                                                </p>
                                            </div>
                                        </a>

                                        <a
                                            href="/services/technology-consulting"
                                            className="service-item"
                                        >
                                            <div className="service-icon">◉</div>

                                            <div>
                                                <h3>Technology Consulting</h3>
                                                <p>
                                                    Your trusted CTO, on demand
                                                </p>
                                            </div>
                                        </a>

                                        <a
                                            href="/services/quality-engineering"
                                            className="service-item"
                                        >
                                            <div className="service-icon">♢</div>

                                            <div>
                                                <h3>Quality Engineering</h3>
                                                <p>
                                                    Ship with confidence, not crossed fingers
                                                </p>
                                            </div>
                                        </a>
                                    </div>

                                    <div className="services-cta">
                                        <h4>Not sure where to start?</h4>

                                        <h2>
                                            We'll map the right services to your outcome.
                                        </h2>

                                        <a href="/contact">
                                            Talk to a strategist →
                                        </a>
                                    </div>
                                </div>
                            </div>
                        )}
                    </li>

                    {/* Other navigation items */}
                    {/* Products */}
                    <li
                        className="nav-item"
                        onMouseEnter={() => setActiveMenu('products')}
                        onMouseLeave={() => setActiveMenu(null)}
                    >
                        <a href="/products">
                            Products
                            <span className="arrow">
                                {activeMenu === 'products' ? '⌃' : '⌄'}
                            </span>
                        </a>

                        {activeMenu === 'products' && (
                            <div
                                className="mega-menu"
                                onMouseEnter={() => setActiveMenu('products')}
                            >
                                <div className="mega-menu-inner">

                                    <div className="services-grid">

                                        {/* Cardio Touch */}
                                        <a
                                            href="/products/cardio-touch"
                                            className="service-item"
                                        >
                                            <div className="service-icon">♡</div>

                                            <div>
                                                <h3>Cardio Touch</h3>
                                                <p>Healthcare Analytics</p>
                                            </div>
                                        </a>

                                        {/* Konnect-E */}
                                        <a
                                            href="/products/konnect-e"
                                            className="service-item"
                                        >
                                            <div className="service-icon">♧</div>

                                            <div>
                                                <h3>Konnect-E</h3>
                                                <p>Knowledge Engagement</p>
                                            </div>
                                        </a>

                                        {/* Fincast */}
                                        <a
                                            href="/products/fincast"
                                            className="service-item"
                                        >
                                            <div className="service-icon">⌁</div>

                                            <div>
                                                <h3>Fincast</h3>
                                                <p>Financial Intelligence</p>
                                            </div>
                                        </a>

                                        {/* Dewpas */}
                                        <a
                                            href="/products/dewpas"
                                            className="service-item"
                                        >
                                            <div className="service-icon">▣</div>

                                            <div>
                                                <h3>Dewpas</h3>
                                                <p>Audit &amp; Performance</p>
                                            </div>
                                        </a>

                                        {/* Carat.ai */}
                                        <a
                                            href="/products/carat-ai"
                                            className="service-item"
                                        >
                                            <div className="service-icon">♢</div>

                                            <div>
                                                <h3>Carat.ai</h3>
                                                <p>Vertical ERP</p>
                                            </div>
                                        </a>

                                        {/* CareProto */}
                                        <a
                                            href="/products/careproto"
                                            className="service-item"
                                        >
                                            <div className="service-icon">♧</div>

                                            <div>
                                                <h3>CareProto</h3>
                                                <p>Health Systems</p>
                                            </div>
                                        </a>

                                        {/* Digital Office Enabler */}
                                        <a
                                            href="/products/digital-office-enabler"
                                            className="service-item"
                                        >
                                            <div className="service-icon">▤</div>

                                            <div>
                                                <h3>Digital Office Enabler</h3>
                                                <p>Workplace</p>
                                            </div>
                                        </a>

                                        {/* OnDemand Service */}
                                        <a
                                            href="/products/ondemand-service"
                                            className="service-item"
                                        >
                                            <div className="service-icon">♧</div>

                                            <div>
                                                <h3>OnDemand Service</h3>
                                                <p>Marketplace</p>
                                            </div>
                                        </a>

                                        {/* Career Portal */}
                                        <a
                                            href="/products/career-portal"
                                            className="service-item"
                                        >
                                            <div className="service-icon">▣</div>

                                            <div>
                                                <h3>Career Portal</h3>
                                                <p>HR Platform</p>
                                            </div>
                                        </a>

                                    </div>

                                    {/* Products CTA */}
                                    <div className="services-cta">
                                        <h4>Built by Raintels</h4>

                                        <h2>
                                            Platforms already solving real problems in the field.
                                        </h2>

                                        <a href="/products">
                                            See all products →
                                        </a>
                                    </div>

                                </div>
                            </div>
                        )}
                    </li>

                    <li
                        className="nav-item"
                        onMouseEnter={() => setActiveMenu('industries')}
                        onMouseLeave={() => setActiveMenu(null)}
                    >
                        <a href="/industries">
                            Industries
                            <span className="arrow">
                                {activeMenu === 'industries' ? '⌃' : '⌄'}
                            </span>
                        </a>

                        {activeMenu === 'industries' && (
                            <div
                                className="mega-menu"
                                onMouseEnter={() => setActiveMenu('industries')}
                            >
                                <div className="mega-menu-inner">

                                    <div className="industries-grid">

                                        {industries.map((industry) => (
                                            <a
                                                key={industry.name}
                                                href="/industries"
                                                className="service-item"
                                            >
                                                <div className="service-icon">
                                                    {industry.icon}
                                                </div>

                                                <div>
                                                    <div className="industry-title">
                                                        <h3>{industry.name}</h3>
                                                        <span className="industry-arrow">
                                                            ↗
                                                        </span>
                                                    </div>

                                                    <p>
                                                        {industry.description}
                                                    </p>
                                                </div>
                                            </a>
                                        ))}

                                    </div>

                                    <div className="industries-cta">
                                        <h4>Deep domain experience</h4>

                                        <h2>
                                            Nine industries, one engineering standard.
                                        </h2>

                                        <a href="/industries">
                                            Explore industries →
                                        </a>
                                    </div>

                                </div>
                            </div>
                        )}
                    </li>

                    {/* Company */}
                    <li
                        className="nav-item"
                        onMouseEnter={() => setActiveMenu('company')}
                        onMouseLeave={() => setActiveMenu(null)}
                    >
                        <a href="/company">
                            Company
                            <span className="arrow">
                                {activeMenu === 'company' ? '⌃' : '⌄'}
                            </span>
                        </a>

                        {activeMenu === 'company' && (
                            <div
                                className="mega-menu"
                                onMouseEnter={() => setActiveMenu('company')}
                            >
                                <div className="mega-menu-inner">

                                    {/* Left side */}
                                    <div className="company-links">

                                        <a href="/company" className="company-item">
                                            <div>
                                                <div className="company-item-title">
                                                    About Raintels
                                                    <span>↗</span>
                                                </div>
                                                <p>Who we are</p>
                                            </div>
                                        </a>

                                        <a href="/engagement" className="company-item">
                                            <div>
                                                <div className="company-item-title">
                                                    Engagement Models
                                                    <span>↗</span>
                                                </div>
                                                <p>How we work together</p>
                                            </div>
                                        </a>

                                        <a href="/company#clients" className="company-item">
                                            <div>
                                                <div className="company-item-title">
                                                    Clients
                                                    <span>↗</span>
                                                </div>
                                                <p>Who we serve</p>
                                            </div>
                                        </a>

                                        <a href="/blog" className="company-item">
                                            <div>
                                                <div className="company-item-title">
                                                    Blog
                                                    <span>↗</span>
                                                </div>
                                                <p>Ideas &amp; updates</p>
                                            </div>
                                        </a>

                                        <a href="/contact" className="company-item">
                                            <div>
                                                <div className="company-item-title">
                                                    Contact
                                                    <span>↗</span>
                                                </div>
                                                <p>Start a conversation</p>
                                            </div>
                                        </a>

                                    </div>

                                    {/* Right CTA card */}
                                    <div className="company-cta">

                                        <div className="company-glow"></div>

                                        <div>
                                            <p className="company-cta-label">
                                                Your trusted CTO
                                            </p>

                                            <p className="company-cta-title">
                                                A strategic partner, not just a vendor.
                                            </p>
                                        </div>

                                        <a href="/company">
                                            About Raintels
                                            <span>→</span>
                                        </a>

                                    </div>

                                </div>
                            </div>
                        )}
                    </li>

                    <li className="nav-item">
                        <a href="/engagement">Engagement</a>
                    </li>

                </ul>

                {/* CTA */}
                <a href="/contact" className="cta-button">
                    Talk to a strategist
                    <span>→</span>
                </a>

            </nav>
        </header>
    );
}

export default Navbar;