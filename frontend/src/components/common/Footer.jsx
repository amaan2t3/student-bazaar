import React from 'react';
import { Link } from 'react-router-dom';

import logo from '../../assets/Logo.jpeg';

export const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-800">

      {/* Upper Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">

          {/* Brand Info (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block focus:outline-none">
              <img src={logo} alt="StudentBazaar" className="h-9 w-auto rounded border border-slate-800" />
            </Link>
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Pakistan's dedicated computing project repository. Providing verified source code, normalized database schemas, and IEEE-format documentation for university students and educators.
            </p>
            <div className="pt-1 flex items-center gap-2 text-[11px] text-slate-400 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>Transacted natively in Pakistani Rupees (PKR)</span>
            </div>
          </div>

          {/* Student Bazaar */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-slate-200 text-xs font-semibold uppercase tracking-wider font-mono">Student Bazaar</h4>
            <ul className="space-y-2 text-slate-400">
              <li><Link to="/about-us" className="hover:text-slate-200 transition-colors">About Us</Link></li>
              <li><Link to="/team" className="hover:text-slate-200 transition-colors">Our Team</Link></li>
              <li><Link to="/how-it-works" className="hover:text-slate-200 transition-colors">How It Works</Link></li>
              <li><Link to="/browse" className="hover:text-slate-200 transition-colors">Explore Projects</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-slate-200 text-xs font-semibold uppercase tracking-wider font-mono">Support</h4>
            <ul className="space-y-2 text-slate-400">
              <li><Link to="/faq" className="hover:text-slate-200 transition-colors">FAQ</Link></li>
              <li><Link to="/contact" className="hover:text-slate-200 transition-colors">Contact Us</Link></li>
              <li><Link to="/report-content" className="hover:text-slate-200 transition-colors">Report Content</Link></li>
              <li><Link to="/payment-policy" className="hover:text-slate-200 transition-colors">Payment Help</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-slate-200 text-xs font-semibold uppercase tracking-wider font-mono">Legal</h4>
            <ul className="space-y-2 text-slate-400">
              <li><Link to="/privacy-policy" className="hover:text-slate-200 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="hover:text-slate-200 transition-colors">Terms &amp; Conditions</Link></li>
              <li><Link to="/refund-policy" className="hover:text-slate-200 transition-colors">Refund Policy</Link></li>
              <li><Link to="/academic-integrity" className="hover:text-slate-200 transition-colors">Academic Integrity</Link></li>
            </ul>
          </div>

          {/* Policies */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-slate-200 text-xs font-semibold uppercase tracking-wider font-mono">Policies</h4>
            <ul className="space-y-2 text-slate-400">
              <li><Link to="/payment-policy" className="hover:text-slate-200 transition-colors">Payment Policy</Link></li>
              <li><Link to="/digital-delivery" className="hover:text-slate-200 transition-colors">Digital Delivery</Link></li>
              <li><Link to="/custom-project-policy" className="hover:text-slate-200 transition-colors">Custom Project Policy</Link></li>
            </ul>
          </div>

        </div>

        {/* Lower Legal & Honor Code Bar */}
        <div className="border-t border-slate-850 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 gap-4">
          <div>
            &copy; {new Date().getFullYear()} StudentBazaar. Academic Repository for Computing Students in Pakistan.
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <Link to="/academic-integrity" className="hover:text-slate-300 transition-colors">
              Honor Code Policy
            </Link>
            <span>&bull;</span>
            <span>Pre-Signed Secure Storage</span>
            <span>&bull;</span>
            <span className="text-emerald-400 flex items-center gap-1">

              <span>Verified Escrow</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
