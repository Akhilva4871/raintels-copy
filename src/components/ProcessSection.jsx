import './ProcessSection.css';

function ProcessSection() {
    const steps = [
        {
            number: '01',
            title: 'Discover',
            description:
                'We start with the outcome, not the feature list — mapping the real problem, the constraints, and what success actually looks like.',
            icon: (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <circle cx="12" cy="12" r="10" />
                    <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" />
                </svg>
            )
        },
        {
            number: '02',
            title: 'Architect',
            description:
                'We design a system that fits: the right platforms, data flows, and integrations to serve today and stretch for tomorrow.',
            icon: (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L7 13" />
                    <path d="m8 6 2-2" />
                    <path d="m18 16 2-2" />
                    <path d="m17 11 4.3 4.3c.94.94.94 2.46 0 3.4l-2.6 2.6c-.94.94-2.46.94-3.4 0L11 17" />
                    <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
                    <path d="m15 5 4 4" />
                </svg>
            )
        },
        {
            number: '03',
            title: 'Engineer',
            description:
                'We build in focused iterations with quality engineering, cloud, and DevOps woven in — so releases stay calm and dependable.',
            icon: (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9" />
                    <path d="m18 15 4-4" />
                    <path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5" />
                </svg>
            )
        },
        {
            number: '04',
            title: 'Evolve',
            description:
                'We stay on as your trusted CTO — measuring, refining, and extending the platform long after the first launch.',
            icon: (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M16 7h6v6" />
                    <path d="m22 7-8.5 8.5-5-5L2 17" />
                </svg>
            )
        }
    ];

    return (
        <section className="process-section">

            <div className="process-container">

                <div className="process-header">
                    <span className="process-eyebrow">
                        <span className="process-dot"></span>
                        How we work
                    </span>

                    <h2>
                        From first question
                        <span> to lasting platform.</span>
                    </h2>

                    <p>
                        A clear, accountable way of turning complex problems
                        into software that keeps getting better.
                    </p>
                </div>

                <div className="process-cards">

                    {steps.map((step) => (
                        <article
                            className="process-card"
                            key={step.number}
                        >

                            <div className="process-number">
                                {step.number}
                            </div>

                            <div className="process-icon">
                                {step.icon}
                            </div>

                            <div className="process-content">
                                <h3>{step.title}</h3>

                                <p>
                                    {step.description}
                                </p>
                            </div>

                        </article>
                    ))}

                </div>

            </div>

        </section>
    );
}

export default ProcessSection;