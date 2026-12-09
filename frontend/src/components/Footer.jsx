import { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import { useSite } from '../context/SiteContext';

const COUNTRIES = [
  { code: 'us', label: 'US Taxation' },
  { code: 'ca', label: 'Canada Taxation' },
  { code: 'in', label: 'India Taxation' },
];

const SOCIALS = [
  { name: 'Facebook', label: 'f', className: 'facebook' },
  { name: 'Twitter', label: '', className: 'twitter' },
  { name: 'Google', label: 'G', className: 'google' },
  { name: 'LinkedIn', label: 'in', className: 'linkedin' },
];

export default function Footer() {
  const { menu, menuStatus, reloadMenu } = useSite();
  const [activeCountry, setActiveCountry] = useState(null);
  const activeServices = menu.find((country) => country.code === activeCountry);

  return (
    <footer className="site-footer">
      <div className="container site-footer__main-row">
        <section className="site-footer__brand">
          <p className="site-footer__about">Professional tax solutions for individuals, NRIs and businesses across the United States, Canada and India.</p>
          <section className="site-footer__reach">
            <h4>Reach us</h4>
            <ul className="site-footer__contact-list">
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10v18H7zM10 6h4m-3 12h2" /></svg>
                <span><a href="tel:+16232555250">+1 623-255-5250</a><a href="tel:+14782160229">+1 478-216-0229</a></span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1" /><path d="m4 7 8 6 8-6" /></svg>
                <a href="mailto:info@ustaxfiles.com">info@ustaxfiles.com</a>
              </li>
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></svg>
                <a href="https://ustaxfiles.com/">ustaxfiles.com</a>
              </li>
            </ul>
          </section>
        </section>
        <section className="site-footer__services">
          <h4>Services</h4>
          <div className="site-footer__country-buttons">
            {COUNTRIES.map((country) => (
              <button
                type="button"
                key={country.code}
                className={`site-footer__country ${activeCountry === country.code ? 'is-active' : ''}`}
                aria-expanded={activeCountry === country.code}
                aria-controls="site-footer-service-list"
                onClick={() => setActiveCountry((active) => active === country.code ? null : country.code)}
              >
                {country.label}
                <span aria-hidden="true">{activeCountry === country.code ? '−' : '+'}</span>
              </button>
            ))}
          </div>
          <div className="site-footer__submenu" id="site-footer-service-list" hidden={!activeCountry}>
            {activeCountry && (
              <>
                {menuStatus === 'loading' && <p role="status">Loading services…</p>}
                {menuStatus === 'error' && (
                  <p className="site-footer__service-error">
                    Services could not be loaded. <button type="button" className="link-btn" onClick={reloadMenu}>Try again</button>
                  </p>
                )}
                {menuStatus === 'ready' && activeServices && (
                  <ul>
                    {activeServices.services.map((service) => (
                      <li key={service.slug}><Link to={`/services/${activeCountry}/${service.slug}`} onClick={() => setActiveCountry(null)}>{service.title}</Link></li>
                    ))}
                    <li><Link to={`/services/${activeCountry}`} onClick={() => setActiveCountry(null)}>All services →</Link></li>
                  </ul>
                )}
              </>
            )}
          </div>
        </section>
        <section className="site-footer__extras">
          <div className="site-footer__brandmark"><Logo light /></div>
          <div className="site-footer__socials" aria-label="Social media logo placeholders">
            {SOCIALS.map((social) => (
              <span className={`site-footer__social site-footer__social--${social.className}`} role="img" aria-label={`${social.name} logo placeholder`} key={social.name}>
                {social.className === 'twitter'
                  ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.5 6.2a8 8 0 0 1-2.3.6A4 4 0 0 0 21 4.6a8 8 0 0 1-2.6 1 4 4 0 0 0-6.9 3.6 11.4 11.4 0 0 1-8.3-4.2 4 4 0 0 0 1.2 5.3 4 4 0 0 1-1.8-.5v.1a4 4 0 0 0 3.2 3.9 4 4 0 0 1-1.8.1 4 4 0 0 0 3.7 2.8A8 8 0 0 1 2 17.9a11.3 11.3 0 0 0 6.1 1.8c7.3 0 11.3-6 11.3-11.3v-.5a8 8 0 0 0 2.1-2.1Z" /></svg>
                  : social.label}
              </span>
            ))}
          </div>
          <div className="site-footer__authorized">
            <h5>IRS Authorized</h5>
            <img className="site-footer__efile" src="/irs-efile.png" alt="IRS e-file logo" width="425" height="175" />
          </div>
        </section>
      </div>
      <div className="container site-footer__bottom">
        <span>© {new Date().getFullYear()} VedaTax. All rights reserved.</span>
        <nav aria-label="Footer navigation">
          <Link to="/pricing">Pricing</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/login">Client login</Link>
        </nav>
        <span>Simplify • Plan • Grow</span>
      </div>
    </footer>
  );
}
