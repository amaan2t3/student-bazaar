import React from 'react';
import { Link } from 'react-router-dom';

import logo from '../../assets/Logo.jpeg';

const SocialIcon = ({ label, href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    aria-label={label}
    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-gold hover:bg-gold hover:text-navy"
  >
    {children}
  </a>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
    <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.6 1.6-1.6h1.7V3.8c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2V10H7.6v3h2.7v8h3.2Z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.7" r=".8" fill="currentColor" stroke="none" />
  </svg>
);

const YouTubeIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
    <path d="M21.5 7.5a2.8 2.8 0 0 0-2-2C17.7 5 12 5 12 5s-5.7 0-7.5.5a2.8 2.8 0 0 0-2 2A28 28 0 0 0 2 12a28 28 0 0 0 .5 4.5 2.8 2.8 0 0 0 2 2c1.8.5 7.5.5 7.5.5s5.7 0 7.5-.5a2.8 2.8 0 0 0 2-2A28 28 0 0 0 22 12a28 28 0 0 0-.5-4.5ZM10 15.5v-7l6 3.5-6 3.5Z" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M19.2 4.8A10 10 0 0 0 3.6 16.9L3 21l4.2-1.1A10 10 0 1 0 19.2 4.8Z" />
    <path d="M8.2 7.5c.2-.4.4-.4.8-.4h.4c.2 0 .4.1.5.4l.7 1.7c.1.2 0 .4-.1.6l-.6.7c.7 1.3 1.7 2.3 3 3l.7-.6c.2-.2.4-.2.6-.1l1.7.7c.3.1.4.3.4.6v.4c0 .4 0 .6-.4.8-.5.3-1.2.5-1.9.3-3.9-1-6.3-3.3-7.3-7.3-.2-.7 0-1.4.3-1.9Z" />
  </svg>
);

const FooterLink = ({ to, children }) => (
  <li>
    <Link to={to} className="inline-block text-[15px] leading-6 text-white/55 transition-colors hover:text-gold-soft">
      {children}
    </Link>
  </li>
);

export const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-14 sm:px-6 lg:px-8 lg:pt-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-soft focus-visible:ring-offset-4 focus-visible:ring-offset-navy">
              <img src={logo} alt="StudentBazaar" className="h-12 w-auto rounded object-contain" />
            </Link>
            <p className="mt-6 max-w-sm text-[15px] leading-7 text-white/55">
              StudentBazaar is Pakistan&apos;s academic marketplace for verified computing projects, subject notes, and practical resources that help students learn and build with confidence.
            </p>
            <div className="mt-6 flex items-center gap-2 text-sm text-white/65">
              <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
              Secure digital delivery across Pakistan
            </div>
            <div className="mt-6 flex items-center gap-2.5" aria-label="Social media links">
              <SocialIcon label="StudentBazaar on Facebook" href="https://www.facebook.com"><FacebookIcon /></SocialIcon>
              <SocialIcon label="StudentBazaar on Instagram" href="https://www.instagram.com"><InstagramIcon /></SocialIcon>
              <SocialIcon label="StudentBazaar on YouTube" href="https://www.youtube.com"><YouTubeIcon /></SocialIcon>
              <SocialIcon label="StudentBazaar on WhatsApp" href="https://wa.me/923281923524"><WhatsAppIcon /></SocialIcon>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="mb-5 text-xl font-bold text-white">Explore</h2>
            <ul className="space-y-2.5">
              <FooterLink to="/">Home</FooterLink>
              <FooterLink to="/browse">Browse Projects</FooterLink>
              <FooterLink to="/notes">Subject Notes</FooterLink>
              <FooterLink to="/resume-templates">Resume &amp; CV Templates</FooterLink>
              <FooterLink to="/how-it-works">How It Works</FooterLink>
              <FooterLink to="/about-us">About Us</FooterLink>
              <FooterLink to="/team">Our Team</FooterLink>
              <FooterLink to="/become-seller">Become a Seller</FooterLink>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="mb-5 text-xl font-bold text-white">Support &amp; Policies</h2>
            <ul className="space-y-2.5">
              <FooterLink to="/faq">FAQs</FooterLink>
              <FooterLink to="/contact">Contact Us</FooterLink>
              <FooterLink to="/report-content">Report Content</FooterLink>
              <FooterLink to="/custom-request">Custom Project Request</FooterLink>
              <FooterLink to="/upload">Upload Resources</FooterLink>
              <FooterLink to="/payment-policy">Payment Policy</FooterLink>
              <FooterLink to="/digital-delivery">Digital Delivery</FooterLink>
              <FooterLink to="/refund-policy">Refund Policy</FooterLink>
              <FooterLink to="/privacy-policy">Privacy Policy</FooterLink>
              <FooterLink to="/terms-and-conditions">Terms &amp; Conditions</FooterLink>
              <FooterLink to="/custom-project-policy">Custom Project Policy</FooterLink>
              <FooterLink to="/academic-integrity">Academic Integrity</FooterLink>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="mb-5 text-xl font-bold text-white">Contact Us</h2>
            <div className="space-y-5 text-[15px] leading-6 text-white/55">
              <a href="mailto:studentbazaar.pk@gmail.com" className="group flex gap-3 hover:text-gold-soft">
                <span className="mt-1 text-gold" aria-hidden="true">✉</span>
                <span>studentbazaar.pk@gmail.com</span>
              </a>
              <a href="https://wa.me/923281923524" target="_blank" rel="noreferrer" className="group flex gap-3 hover:text-gold-soft">
                <span className="mt-1 text-gold" aria-hidden="true">◉</span>
                <span>+92 328 1923524</span>
              </a>
              <div className="flex gap-3">
                <span className="mt-1 text-gold" aria-hidden="true">⌖</span>
                <span>Pakistan&apos;s student-focused digital project marketplace</span>
              </div>
              <div className="flex items-start gap-3 border-t border-white/10 pt-4">
                <span className="mt-1 text-emerald-400" aria-hidden="true">✓</span>
                <span><strong className="font-semibold text-white/80">Secure shopping</strong><br />Verified projects and protected checkout</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-sm leading-6 text-white/45">
          <p>
            <strong className="font-semibold text-white/75">Pakistan&apos;s academic project marketplace:</strong>{' '}
            Find final year projects, software source code, IEEE documentation, subject notes, and custom academic support for students across Lahore, Karachi, Islamabad, and all major cities in Pakistan.
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-5 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} StudentBazaar. All rights reserved.</p>
          <p>Built for Pakistan&apos;s computing students.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
