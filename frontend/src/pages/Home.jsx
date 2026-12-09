import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSite } from '../context/SiteContext';
import { api } from '../api/client';
import useFetch from '../api/useFetch';
import ServicePopup from '../components/ServicePopup';

const HERO_PHOTOS = [
  '/tax-documents.jpg',
  '/tax-planning.jpg',
  '/income-review.jpg',
];

const STEPS = [
  ['Tell us about your situation', 'Income, residency and the services you need.'],
  ['Review your written quotation', 'Confirm the scope and preparation fee before work.'],
  ['Share documents securely', 'Follow your checklist and ask the team questions.'],
  ['Review your return before filing', 'Your adviser explains the next step and filing status.'],
];

const TRUST_STATS = [
  { value: 12, suffix: '', label: 'Years of experience', icon: <><circle cx="12" cy="8" r="5" /><path d="m9 12-1.5 9L12 18l4.5 3L15 12m-3-7 1 2 2 .3-1.5 1.5.4 2.2L12 10l-1.9 1 .4-2.2L9 7.3l2-.3 1-2Z" /></> },
  { value: 80, suffix: '+', label: 'Tax experts', icon: <><circle cx="10" cy="8" r="3" /><path d="M4 20v-2a6 6 0 0 1 12 0v2H4Zm14-11v6m-3-3h6" /></> },
  { value: 30000, suffix: '+', label: 'Clients served', icon: <><circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2.5" /><path d="M3 20v-2a6 6 0 0 1 12 0v2H3Zm13-5a5 5 0 0 1 5 5h-3" /></> },
  { value: 99, suffix: '%', label: 'Client satisfaction', icon: <><circle cx="12" cy="12" r="9" /><path d="m12 6 1.8 3.7 4.1.6-3 2.9.7 4.1-3.6-1.9-3.6 1.9.7-4.1-3-2.9 4.1-.6L12 6Z" /></> },
];

export default function Home() {
  const { country, setCountry, menu, menuStatus, openEnquiry } = useSite();
  const { data: info } = useFetch(() => api.country(country), [country]);
  const [popup, setPopup] = useState(null);
  const [seenCards, setSeenCards] = useState([]);
  const [statsProgress, setStatsProgress] = useState(0);
  const serviceCardsRef = useRef(null);
  const trustStatsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || entry.intersectionRatio < .15) return;
        const code = entry.target.dataset.country;
        setSeenCards((seen) => seen.includes(code) ? seen : [...seen, code]);
        observer.unobserve(entry.target);
      });
    }, { threshold: .15 });
    serviceCardsRef.current.querySelectorAll('.service-card').forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [menu]);

  useEffect(() => {
    const section = trustStatsRef.current;
    const statsGrid = section?.querySelector('.home-trust__stats');
    if (!statsGrid) return undefined;

    let frame = null;
    let startedAt = null;
    let hasStarted = false;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const isVisible = entry.isIntersecting && entry.intersectionRatio >= .15;
        if (isVisible && !hasStarted) {
          hasStarted = true;
          startedAt = null;
          setStatsProgress(0);

          const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1500 : 3000;
          const animate = (now) => {
            if (startedAt === null) startedAt = now;
            const progress = Math.min((now - startedAt) / duration, 1);
            setStatsProgress(progress);
            if (progress < 1) {
              frame = requestAnimationFrame(animate);
            } else {
              frame = null;
            }
          };
          frame = requestAnimationFrame(animate);
        } else if (!entry.isIntersecting && hasStarted) {
          hasStarted = false;
          startedAt = null;
          if (frame !== null) cancelAnimationFrame(frame);
          frame = null;
          setStatsProgress(0);
        }
      });
    }, { threshold: [0, .15] });

    observer.observe(statsGrid);
    return () => {
      observer.disconnect();
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <section className="hero" aria-label="Tax services">
        <div className="hero__photos" aria-hidden="true">
          {HERO_PHOTOS.map((src) => (
            <img key={src} src={src} alt="" className="hero__photo" />
          ))}
        </div>
        <div className="container hero__inner">
          {info && <p className="eyebrow eyebrow--light">{info.heroEyebrow}</p>}
          <h1>Professional Tax Solutions<br />for Your <span className="hero__accent">Growth</span></h1>
          <p className="hero__sub">{info?.heroSubtitle || 'US, Canada and India taxation — prepared accurately, explained clearly.'}</p>
          <div className="hero__ctas">
            <button type="button" className="btn btn--green btn--lg" onClick={() => openEnquiry({ country })}>Get Started</button>
            <Link to="/pricing" className="btn btn--ghost-light btn--lg">Explore filing prices</Link>
          </div>
        </div>
        <div className="hero__strip">
          <div className="container hero__strip-inner">
            <span>Preparation fee agreed before work</span>
            <span>Secure document sharing</span>
            <span>US–India, US–Canada & India–Canada support</span>
          </div>
        </div>
      </section>

      <section className="section home-services" id="services">
        <div className="container">
          <p className="eyebrow">Our services</p>
          <h2 className="section__title">Taxation services across three countries</h2>
          <p className="section__lead">Choose a country to see its services, or open a card for the full list.</p>

          {menuStatus === 'error' && <p className="form__error">Services could not be loaded. Please make sure the API is running.</p>}

          <div className="service-cards" ref={serviceCardsRef}>
            {menu.map((c) => (
              <article key={c.code} data-country={c.code}
                className={`service-card ${c.code === country ? 'is-selected' : ''}${seenCards.includes(c.code) ? ' has-entered' : ''}`}>
                <div className="service-card__top">
                  <img className="service-card__flag" src={`/flag-${c.code}.svg`} alt={`${c.menuTitle} flag`} width="64" height="44" />
                </div>
                <h3>{c.menuTitle}</h3>
                <p>{c.tagline}</p>
                <ul className="service-card__subs">
                  {c.services.slice(0, 4).map((s) => <li key={s.slug}>{s.title}</li>)}
                  {c.services.length > 4 && <li className="muted">+ {c.services.length - 4} more</li>}
                </ul>
                <div className="service-card__actions">
                  <button type="button" className="btn btn--navy btn--sm" onClick={() => setPopup(c.code)}>View services</button>
                  <Link to={`/services/${c.code}`} className="link-arrow">Explore →</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Country-specific service grid, driven by the country selector */}
      {info && (
        <section className="section section--tint service-finder">
          <div className="container">
            <div className="section__head-row">
              <div>
                <p className="eyebrow">Find the right service</p>
                <h2 className="section__title">Start with your situation.</h2>
                <p className="section__lead">Explore {info.menuTitle} services.</p>
              </div>
              <div className="tabs" role="tablist" aria-label="Country">
                {menu.map((c) => (
                  <button key={c.code} role="tab" aria-selected={c.code === country}
                    className={`tab ${c.code === country ? 'is-active' : ''}`} onClick={() => setCountry(c.code)}>
                    <img src={`/flag-${c.code}.svg`} alt="" width="24" height="16" />
                    {c.menuTitle}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid-3">
              {info.services.map((s, i) => (
                <Link key={s.slug} to={`/services/${info.code}/${s.slug}`} className="tile">
                  <span className="tile__num">{String(i + 1).padStart(2, '0')} / {info.name}</span>
                  <h3>{s.title}</h3>
                  <p>{s.shortDescription}</p>
                  <span className="link-arrow">Explore service →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section home-process">
        <div className="container">
          <p className="eyebrow">What to expect</p>
          <h2 className="section__title">From first question to filing day.</h2>
          <ol className="steps">
            {STEPS.map(([t, d], i) => (
              <li key={t}>
                <span className="steps__num">0{i + 1}</span><h3>{t}</h3><p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--navy home-cross-border">
        <div className="container cross-border">
          <div>
            <p className="eyebrow eyebrow--light">NRI & cross-border filing</p>
            <h2>One team for returns in more than one country</h2>
            <p>Living in the US or Canada with income in India? Moved between countries this year? We coordinate the returns in each country so foreign tax credits, treaty positions and residency dates line up.</p>
          </div>
          <ul className="cross-border__list">
            <li><Link to="/services/in/nri-tax-dtaa">US–India & India–Canada NRI filing →</Link></li>
            <li><Link to="/services/ca/us-canada-cross-border">US–Canada cross-border →</Link></li>
            <li><Link to="/services/us/fbar-fatca">FBAR & FATCA foreign accounts →</Link></li>
          </ul>
        </div>
      </section>

      <section className="section home-cta">
        <div className="container cta-band">
          <div>
            <div className="cta-band__timer" aria-hidden="true">
              <svg viewBox="0 0 32 32" width="26" height="26" fill="none">
                <path d="M8 5h16M8 27h16M10 6c0 6 6 6 6 10s-6 4-6 10m12-20c0 6-6 6-6 10s6 4 6 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M12 9h8l-4 5-4-5Zm0 14h8l-4-5-4 5Z" fill="#a6f4ce" />
              </svg>
            </div>
            <h2>Let’s make the next step clear.</h2>
            <p className="muted">Call, email or book a conversation with the team.</p>
          </div>
          <div className="cta-band__actions">
            <button type="button" className="btn btn--green btn--lg" onClick={() => openEnquiry({ country })}>Request a free consultation</button>
            <Link to="/contact" className="btn btn--outline btn--lg">Contact options</Link>
          </div>
        </div>
      </section>

      <section className="home-trust" aria-label="VedaTax experience" ref={trustStatsRef}>
        <div className="container">
          <p className="home-trust__intro">Professional tax solutions for individuals, NRIs and businesses across the United States, Canada and India.</p>
          <div className="home-trust__stats">
            {TRUST_STATS.map((stat) => (
              <article className="home-trust__card" key={stat.label}>
                <span className="home-trust__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{stat.icon}</svg>
                </span>
                <strong>{Math.floor(stat.value * statsProgress).toLocaleString('en-US')}<span>{stat.suffix}</span></strong>
                <span>{stat.label}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ServicePopup code={popup} onClose={() => setPopup(null)} />
    </>
  );
}
