import './ClientMarquee.css';

function ClientMarquee() {
    const clients = [
        {
            name: 'TEN',
            title: 'Enterprise platform delivery'
        },
        {
            name: 'TMX Transform',
            title: 'Digital transformation partner'
        },
        {
            name: 'KSHEC',
            title: 'Kerala State Higher Education Council'
        },
        {
            name: 'UNDP',
            title: 'United Nations Development Programme'
        },
        {
            name: 'Kerala Zoo & Museum',
            title: 'Public digital experience'
        },
        {
            name: 'KSSTM',
            title: 'Science & technology museum'
        }
    ];

    return (
        <section className="client-marquee">

            <div className="client-marquee-container">

                <p className="client-marquee-heading">
                    Delivering for public institutions &amp; enterprises
                </p>

            </div>

            <div className="marquee-wrapper">

                <div className="marquee-track">

                    {/* First set */}
                    {clients.map((client, index) => (
                        <span
                            key={`client-${index}`}
                            className="client-name"
                            title={client.title}
                        >
                            {client.name}
                        </span>
                    ))}

                    {/* Duplicate set for seamless loop */}
                    {clients.map((client, index) => (
                        <span
                            key={`client-copy-${index}`}
                            className="client-name"
                            title={client.title}
                            aria-hidden="true"
                        >
                            {client.name}
                        </span>
                    ))}

                </div>

            </div>

        </section>
    );
}

export default ClientMarquee;