import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import phoneAvatar from './assets/phone-avatar.webp';
import orlandoAvatar from './assets/orlando.webp';

function Logo() {
  return (
    <svg className="brand-mark" viewBox="0 0 42 42" aria-hidden="true">
      <path fill="none" d="M27.9 5.4a16.4 16.4 0 1 0 0 31.2" />
      <path fill="none" d="m28.8 7.2-9.1 13.7 11.1 14.3" />
      <path fill="none" d="m30.5 8.2-8.3 12.5" />
    </svg>
  );
}

function MailIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.5" y="4.5" width="19" height="15" rx="1.8" />
      <path d="m3.5 6 8.5 6.2L20.5 6" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="6.7" />
      <path d="m16 16 4.4 4.4" />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M17.5 5.5c1.2 8 4.7 11.6 12.7 12.8-8 1.2-11.5 4.8-12.7 12.7-1.3-7.9-4.9-11.5-12.8-12.7 7.9-1.2 11.5-4.8 12.8-12.8Z" />
      <path d="M34.7 25c.7 4.8 2.9 7 7.7 7.7-4.8.7-7 2.9-7.7 7.7-.7-4.8-2.9-7-7.7-7.7 4.8-.7 7-2.9 7.7-7.7Z" />
      <path d="M35.3 5.5v8.1M31.3 9.5h8.1" />
    </svg>
  );
}

function Chevron() {
  return <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m3.5 6 4.5 4.5L12.5 6" /></svg>;
}

function FilterIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 7h16M4 17h16" />
      <circle cx="9" cy="7" r="2.3" fill="white" />
      <circle cx="15" cy="17" r="2.3" fill="white" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M14.7 7.3c0 4.1-5.7 9.1-5.7 9.1S3.3 11.4 3.3 7.3a5.7 5.7 0 1 1 11.4 0Z" />
      <circle cx="9" cy="7.2" r="1.7" />
    </svg>
  );
}

function CheckIcon() {
  return <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="currentColor"/><path d="m5.8 10 2.7 2.7 5.7-5.5" /></svg>;
}

function NetworkIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M7.2 19.3 14 12.5a5.2 5.2 0 0 1 7.3 0l.5.5M24.8 12.7 18 19.5a5.2 5.2 0 0 1-7.3 0l-.5-.5" />
      <path d="M12.5 21.2 9.8 24a4.4 4.4 0 0 1-6.2-6.2l5.1-5.1a4.4 4.4 0 0 1 6.2 0M19.5 10.8l2.7-2.8a4.4 4.4 0 0 1 6.2 6.2l-5.1 5.1a4.4 4.4 0 0 1-6.2 0" />
    </svg>
  );
}

function JobWindow() {
  return (
    <article className="floating-card job-window" aria-label="Example job listing">
      <div className="window-bar" aria-hidden="true"><i /><i /><i /></div>
      <div className="job-window-body">
        <div className="job-heading">
          <h2>Sr. Cloud Engineer<br />DevOps</h2>
          <button className="bookmark" type="button" aria-label="Save this job">
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 3.5h10v13l-5-3.5-5 3.5v-13Z" /></svg>
          </button>
        </div>
        <p className="job-description">We need a candidate who is coding enthusiast and should be atleast...</p>
        <div className="job-location"><PinIcon /><span>Canada</span><b /><span>4hr ago</span></div>
        <div className="company-row">
          <div className="adobe-mark">A</div>
          <div className="company-name">Adobe <span>★ 4.2</span></div>
          <button type="button" className="interest-button">I’m Interested</button>
        </div>
      </div>
    </article>
  );
}

function UploadCard() {
  return (
    <div className="upload-wrap" aria-label="Upload your CV">
      <div className="upload-outline" />
      <article className="floating-card upload-card">
        <div className="upload-icon"><svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M10 13V4m0 0L6.7 7.2M10 4l3.3 3.2M4 12.5v3h12v-3" /></svg></div>
        <h2>Upload CV</h2>
        <p>Digitally sign and annotate your documents.</p>
      </article>
    </div>
  );
}

function ProfileCard() {
  return (
    <article className="floating-card profile-card" aria-label="Example freelancer profile">
      <div className="window-bar" aria-hidden="true"><i /><i /><i /></div>
      <div className="profile-card-body">
        <h2>Profile</h2>
        <div className="profile-person">
          <img src={orlandoAvatar} alt="" />
          <div><strong>Orlando Diggs</strong><span>60% Completed</span></div>
        </div>
        <div className="profile-check"><CheckIcon /><span>Profile Created</span></div>
        <div className="profile-check"><CheckIcon /><span>Total Work experience</span></div>
      </div>
    </article>
  );
}

function PhoneMockup() {
  return (
    <div className="phone" aria-label="Cleankob jobs app preview">
      <div className="phone-screen">
        <div className="phone-status"><span>9:41</span><div className="dynamic-island" /><div className="status-icons"><i/><i/><i/></div></div>
        <div className="phone-toolbar">
          <button className="round-icon back-icon" type="button" aria-label="Go back"><svg viewBox="0 0 24 24" fill="none"><path d="M19 12H5m0 0 7-7m-7 7 7 7"/></svg></button>
          <strong>My Jobs</strong>
          <button className="round-icon search-icon" type="button" aria-label="Search jobs"><SearchIcon /></button>
          <img className="phone-avatar" src={phoneAvatar} alt="" />
        </div>
        <div className="phone-filters">
          <button type="button">London <Chevron /></button>
          <button type="button">Remote <Chevron /></button>
          <button className="filter-button" type="button" aria-label="More filters"><FilterIcon /></button>
        </div>
        <article className="phone-job">
          <div className="job-company">Creative Cloud</div>
          <NetworkIcon />
          <h2>Sr. Product Designer</h2>
          <div className="skill-tags"><span>User Interface</span><span>Motion Designer</span></div>
          <div className="applicants"><svg viewBox="0 0 18 18" fill="none" aria-hidden="true"><circle cx="9" cy="9" r="7"/><path d="M9 5v4l2.6 1.8"/></svg>Be in the first 84 applicants</div>
          <div className="applicant-row"><div className="mini-avatars"><i/><i/><i/><b>86</b></div><span>6 Hours Ago</span></div>
        </article>
        <div className="phone-category"><strong>Job Category</strong><span>↗</span></div>
      </div>
    </div>
  );
}

function App() {
  const [submitted, setSubmitted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="stage">
      <div className="outer-frame">
        <section className="hero-panel" aria-labelledby="hero-title">
          <header className="site-header">
            <a className="brand-contact" href="#home" aria-label="Cleankob home">
              <Logo /><span className="contact-divider">/</span><span>hello@cleankob.com</span>
            </a>
            <nav className={`primary-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
              <a href="#products">Products</a><b>·</b><a href="#solutions">Solutions</a><b>·</b><a href="#pricing">Pricing</a>
            </nav>
            <div className="header-actions"><button className="menu-toggle" type="button" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>Menu</button><a className="login-link" href="#login">Log In</a><a className="header-cta" href="#signup">Get Started</a></div>
          </header>

          <section className="hero-copy">
            <h1 id="hero-title">The Future of Freelancers</h1>
            <p>Now View all of your recurring Jobs in one place!<br />Sign up and get up to <strong>99% Legit Work</strong></p>
            <form id="signup" className="signup-form" onSubmit={handleSubmit}>
              <label className="email-field"><MailIcon /><input aria-label="Your email address" type="email" placeholder="Your email address" required /></label>
              <button className="form-cta" type="submit">Get Started</button>
            </form>
            <p className="form-note" aria-live="polite">{submitted ? 'Thanks! Your early access request is in.' : '*No personal guarantee or personal credit check required.'}</p>
          </section>

          <div className="ambient-orbits" aria-hidden="true">
            <svg viewBox="0 0 1000 500" preserveAspectRatio="none"><path d="M120 390c86-179 188-269 352-255 112 9 179 91 240 168M261 458c119-150 174-268 318-275 97-4 160 43 241 122M568 186c126-40 223-16 314 70"/><path d="M475 500c47-110 87-179 139-244 81-103 166-143 276-137"/></svg>
          </div>
          <svg className="connectors" viewBox="0 0 1000 750" preserveAspectRatio="none" aria-hidden="true">
            <defs><marker id="arrow-left" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1 9 5 1 9" fill="none" stroke="#161616" strokeWidth="1.2"/></marker><marker id="arrow-right" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1 1 9 5 1 9" fill="none" stroke="#161616" strokeWidth="1.2"/></marker></defs>
            <path d="M265 491c44 3 73 3 105-17 23-14 38-33 59-43" markerStart="url(#arrow-left)" />
            <path d="M645 446c40-8 62-31 95-31 24 0 39 5 64 16" markerEnd="url(#arrow-right)" />
          </svg>

          <JobWindow />
          <UploadCard />
          <PhoneMockup />
          <aside className="active-users-card">
            <SparkleIcon /><h2>Join The App<br />1.8M Active<br />Users</h2>
          </aside>
          <ProfileCard />
          <div className="violet-rocks" aria-hidden="true"><svg viewBox="0 0 900 360" preserveAspectRatio="none"><defs><linearGradient id="violet-fill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a68bff"/><stop offset=".52" stopColor="#8050ea"/><stop offset="1" stopColor="#4d31a6"/></linearGradient></defs><path d="M28 336 217 81l92 103L418 0l119 137 89-51 246 250Z" fill="url(#violet-fill)" opacity=".84"/><path d="M75 350 253 99l103 200L477 55l127 209 57-147 219 233Z" fill="#b7a2ff" opacity=".26"/><path d="M220 354 400 139l92 90 100-140 95 245Z" fill="#6537c5" opacity=".52"/></svg></div>
        </section>
      </div>
      <svg className="rock-foreground" viewBox="0 0 2048 400" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="rock-shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#101012"/><stop offset=".35" stopColor="#050506"/><stop offset="1" stopColor="#000"/></linearGradient>
          <filter id="rock-grain" x="-10%" y="-20%" width="120%" height="150%">
            <feTurbulence type="fractalNoise" baseFrequency=".012 .07" numOctaves="3" seed="11" result="noise" />
            <feColorMatrix in="noise" type="saturate" values="0" result="mono" />
            <feComponentTransfer in="mono" result="grain"><feFuncA type="table" tableValues="0 .13" /></feComponentTransfer>
            <feComposite in="grain" in2="SourceAlpha" operator="in" result="clipped-grain" />
            <feBlend in="SourceGraphic" in2="clipped-grain" mode="soft-light" />
          </filter>
        </defs>
        <path className="rock-back" d="M0 183 36 170 73 174 110 155 148 157 181 139 230 142 265 115 300 123 342 145 389 157 432 179 477 184 521 203 574 213 625 215 684 231 741 235 794 250 843 267 882 265 922 271 959 264 1007 251 1053 247 1097 258 1147 264 1199 276 1257 287 1318 295 1370 292 1419 286 1466 279 1513 283 1554 292 1602 304 1643 307 1681 299 1719 281 1756 263 1791 257 1827 259 1866 252 1904 244 1947 230 1986 214 2020 212 2048 216v184H0Z" fill="url(#rock-shade)" />
        <path className="rock-front" d="M0 245 48 218 94 205 142 181 181 184 221 167 255 180 292 198 339 208 373 225 425 232 465 249 514 260 556 267 607 273 656 276 703 286 746 298 789 307 835 318 875 323 914 316 951 304 991 294 1027 291 1065 296 1101 310 1138 317 1179 329 1217 336 1250 345 1284 347 1315 345 1352 334 1385 329 1418 332 1453 340 1484 348 1516 353 1556 361 1593 356 1627 345 1663 328 1696 316 1737 311 1770 315 1805 307 1841 298 1874 293 1906 282 1943 265 1972 257 2007 261 2048 257v143H0Z" fill="url(#rock-shade)" filter="url(#rock-grain)" />
        <path d="m0 245 45-27 47-13 51-24 41 2 38-16 35 11 35 18 47 10 34 17 53 7 42 17 50 11 44 8" fill="none" stroke="#333336" strokeOpacity=".42" strokeWidth="2" />
        <path d="m1150 319 66 17 36 9 39 2 41-13 38-4 36 11 45 12 44 5 43-14 42-20 37-12 41 4 33-9 40-16 42-7 40-15" fill="none" stroke="#262629" strokeOpacity=".34" strokeWidth="2" />
      </svg>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
