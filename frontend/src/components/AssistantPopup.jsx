import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useSite, COUNTRY_CODES } from '../context/SiteContext';

const DISMISS_KEY = 'vedatax.assistantDismissed';

/** Bottom-right "A question before you file?" pop-up with a launcher button. */
export default function AssistantPopup() {
  const { openEnquiry, country: selected, countryInfo } = useSite();
  // On /services/:country/... pages, follow the page's country rather than the header selector.
  const routeCountry = useLocation().pathname.match(/^\/services\/([a-z]{2})(\/|$)/)?.[1];
  const country = COUNTRY_CODES.includes(routeCountry) ? routeCountry : selected;
  const [open, setOpen] = useState(false);
  const [greet, setGreet] = useState(false);

  useEffect(() => {
    let dismissed = false;
    try { dismissed = sessionStorage.getItem(DISMISS_KEY) === '1'; } catch { /* ignore */ }
    const greetingTimer = setTimeout(() => setGreet(true), 1000);
    const greetingCloseTimer = setTimeout(() => setGreet(false), 7000);
    const openTimer = dismissed ? undefined : setTimeout(() => setOpen(true), 4000);
    return () => {
      clearTimeout(greetingTimer);
      clearTimeout(greetingCloseTimer);
      if (openTimer) clearTimeout(openTimer);
    };
  }, []);

  const dismiss = () => {
    setOpen(false);
    setGreet(false);
    try { sessionStorage.setItem(DISMISS_KEY, '1'); } catch { /* ignore */ }
  };

  const info = countryInfo(country);

  return (
    <div className="assistant">
      {greet && !open && <div className="assistant__greeting" role="status">Hi! How can we help?</div>}
      {open && (
        <div className="assistant__card" role="dialog" aria-label="VedaTax assistant">
          <button type="button" className="assistant__close" aria-label="Dismiss" onClick={dismiss}>×</button>
          <p className="eyebrow"><span className="assistant__status" aria-hidden="true"></span>VedaTax assistant</p>
          <h3>A question before you file?</h3>
          <p className="muted">{info ? `${info.menuTitle} — ` : ''}start with a short conversation with our team.</p>
          <button type="button" className="btn btn--navy btn--block" onClick={() => { dismiss(); openEnquiry({ country }); }}>
            Start a conversation
          </button>
        </div>
      )}
      <button type="button" className="assistant__launcher" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <span className="assistant__launcher-icon" aria-hidden="true">
          <svg viewBox="0 0 48 48" width="38" height="38" fill="none">
            <path d="M24 10v6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="24" cy="8" r="2" fill="currentColor" />
            <rect x="8" y="16" width="32" height="21" rx="10.5" fill="#fff" />
            <rect x="14" y="21" width="20" height="11" rx="5.5" fill="#0b2d57" />
            <circle cx="20" cy="26.5" r="2" fill="#5cc63a" />
            <circle cx="28" cy="26.5" r="2" fill="#5cc63a" />
          </svg>
        </span>
        <span className="sr-only">Open VedaTax chat assistant</span>
      </button>
    </div>
  );
}
