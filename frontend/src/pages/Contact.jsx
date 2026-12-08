
import { useSite } from '../context/SiteContext';

// Replace these placeholders with verified VedaTax contact details.
const CONTACTS = [
    {
        code: 'us',
        label: 'United States',
        phone: '+1 (517) 303-4140',
        email: 'us@vedatax.com',
        address: '1690 5th Ave, Apt A7, Okemos, Michigan, 48864'
    },
    {
        code: 'ca',
        label: 'Canada',
        phone: '+1 (000) 000-0000',
        email: 'canada@vedatax.com'
    },
    {
        code: 'in',
        label: 'India',
        phone: '+91 00000 00000',
        email: 'india@vedatax.com'
    },
];

export default function Contact() {
    const { openEnquiry } = useSite();

    return (
        <>
            <section className="page-hero">
                <div className="container">
                    <p className="eyebrow">Contact</p>

                    <h1>Let’s make the next step clear.</h1>

                    <p className="page-hero__lead">
                        Call, email or request a free consultation
                        with the team for your country.
                    </p>
                </div>
            </section>

            <section className="section">
                <div className="container grid-3">
                    {CONTACTS.map((c) => (
                        <article
                            key={c.code}
                            className="tile tile--static"
                        >
                            <img
                                className="country-flag country-flag--lg"
                                src={`/flag-${c.code}.svg`}
                                alt={`${c.label} flag`}
                                width="64"
                                height="44"
                            />

                            <h3>{c.label}</h3>

                            <p>
                                <a href={`tel:${c.phone.replace(/[^\d+]/g, '')}`}>
                                    {c.phone}
                                </a>
                                <br />

                                <a href={`mailto:${c.email}`}>
                                    {c.email}
                                </a>

                                {c.address && (
                                    <>
                                        <br />
                                        {c.address}
                                    </>
                                )}
                            </p>

                            <button
                                type="button"
                                className="btn btn--navy btn--sm"
                                onClick={() =>
                                    openEnquiry({ country: c.code })
                                }
                            >
                                Request a consultation
                            </button>
                        </article>
                    ))}
                </div>
            </section>
        </>
    );
}
