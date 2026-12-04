import { Link } from "wouter";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { SITE_ASSETS } from "@/lib/siteAssets";

const links = [
  { label: "Check a message", href: "/#analyzer" },
  { label: "Learning guides", href: "/#learn" },
  { label: "Workshops & training", href: "/calendar" },
  { label: "Resource library", href: "/resources" },
  { label: "About & contact", href: "/about" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-support">
          <div>
            <p className="footer-kicker">There’s room for your question</p>
            <h2>
              You don’t have to
              <br />
              figure it out alone
            </h2>
            <p>Patient support. Familiar faces. One practical next step.</p>
          </div>
          <Link href="/about#contact" className="button button-mint">
            Let’s talk <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className="footer-grid">
          <div>
            <Link
              href="/"
              className="brand"
              aria-label="Digital Guardians home"
            >
              <img src={SITE_ASSETS.logo} width="44" height="48" alt="" />
              <span>Digital Guardians</span>
            </Link>
            <p>
              A neighbourly place for older adults to build confidence online,
              check suspicious messages, and learn everyday technology.
            </p>
            <p className="footer-place">
              Free guidance · Peterborough, Ontario
            </p>
          </div>
          <nav aria-label="Footer navigation">
            <h2>Find your next step</h2>
            <ul>
              {links.map(link => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2>Ask for support</h2>
            <a className="footer-contact" href="mailto:info@digitalguards.ca">
              <Mail size={18} strokeWidth={1.5} aria-hidden="true" />
              info@digitalguards.ca
            </a>
            <br />
            <a className="footer-contact" href="tel:+17057725140">
              <Phone size={18} strokeWidth={1.5} aria-hidden="true" />
              +1 (705) 772-5140
            </a>
            <p>
              Think you have been scammed? Stop contact and call your bank using
              a trusted number.
            </p>
            <a
              href="https://antifraudcentre-centreantifraude.ca/index-eng.htm"
              target="_blank"
              rel="noopener noreferrer"
            >
              Canadian Anti-Fraud Centre
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Digital Guardians · Practical support,
            at your pace
          </span>
          <span className="design-credit">Site design · ScaffoldStudioCo</span>
        </div>
      </div>
    </footer>
  );
}
