import React, { useState, useEffect } from 'react';
import { Mail, X, ChevronRight, ArrowRight, Loader2, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { createPortal } from 'react-dom';
import SparrowLogo from './SparrowLogo';

/* Brand glyphs (lucide-react ships no brand logos). */
const svg = (d) => (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}><path d={d} /></svg>
);
const LinkedInIcon = svg('M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z');
const FacebookIcon = svg('M14.2 24v-10.4h3.5l.53-4.07H14.2V6.94c0-1.17.33-1.97 2.01-1.97h2.14V1.34A28.7 28.7 0 0 0 15.23 1.2c-3.1 0-5.21 1.89-5.21 5.36v3H6.5v4.06h3.52V24h4.18z');
const InstagramIcon = svg('M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z');
const YouTubeIcon = svg('M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z');

/* Replace these with Sparrow's real profile URLs. */
const socialLinks = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/', Icon: LinkedInIcon },
  { label: 'Facebook', url: 'https://www.facebook.com/', Icon: FacebookIcon },
  { label: 'Instagram', url: 'https://www.instagram.com/', Icon: InstagramIcon },
  { label: 'YouTube', url: 'https://www.youtube.com/', Icon: YouTubeIcon },
];

const serviceLinks = [
  { label: 'Custom Web Development', path: '/web-development-company-in-malegaon/' },
  { label: 'Mobile App Development', path: '/mobile-app-development-in-malegaon/' },
  { label: 'UI/UX Design', path: '/web-development-company-in-malegaon/' },
  { label: 'Digital Marketing', path: '/digital-marketing-company-in-malegaon/' },
  { label: 'Cloud Solutions', path: '/custom-software-development-in-malegaon/' },
];

const quickLinks = [
  { label: 'About Us', section: 'about' },
  { label: 'Our Portfolio', section: 'projects' },
  { label: 'Testimonials', section: 'projects' },
  { label: 'Contact Us', action: 'contact' },
  { label: 'Blog', section: 'insights' },
];

const titles = { privacy: 'Privacy Policy', terms: 'Terms of Service', refund: 'Refund & Cancellation Policy' };

/* Shared policy pop-up, used by the footer and the contact form. */
export function PolicyModal({ policy, onClose }) {
  useEffect(() => {
    if (!policy) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [policy, onClose]);

  // Portal to <body> so it sits above the fixed navbar and any overlay.
  return createPortal(
    <AnimatePresence>
      {policy && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[#1a110a]/40 backdrop-blur-sm" onClick={() => onClose()}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label={titles[policy]}
            aria-modal="true"
            className="bg-[#fbf7ef] border border-[#b8862b]/25 rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 text-left relative max-h-[85vh] overflow-y-auto shadow-2xl"
          >
            <button
              onClick={() => onClose()}
              aria-label="Close"
              className="absolute top-4 right-4 p-2 rounded-xl bg-white border border-[#b8862b]/25 text-[#1a110a] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {policy === 'privacy' && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-[#1a110a]">Privacy Policy</h3>
                <p className="text-sm text-[#655644] leading-relaxed">
                  Sparrow IT &amp; Digital Solutions is committed to protecting your privacy. We collect client contact information solely for project communication, proposal generation, and service delivery. We do not sell or share your personal data with third-party marketers.
                </p>
              </div>
            )}

            {policy === 'terms' && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-[#1a110a]">Terms of Service</h3>
                <p className="text-sm text-[#655644] leading-relaxed">
                  All software, custom code, and digital deliverables created by Sparrow IT &amp; Digital Solutions are developed under agreed project milestones. Clients maintain 100% full intellectual property ownership upon final milestone completion.
                </p>
              </div>
            )}

            {policy === 'refund' && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-[#1a110a]">Refund &amp; Cancellation Policy</h3>
                <p className="text-sm text-[#655644] leading-relaxed">
                  Project deposits and milestone payments cover completed engineering sprints, wireframing, and custom code development. Refunds for milestone phases are handled transparently according to project contract terms.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}

const WEB3FORMS_KEY = '5561a0f6-7b24-4f01-b5ed-59fa3b174b12';

function FooterHeading({ children }) {
  return <h3 className="text-[1.15rem] font-semibold text-[#1a110a] tracking-tight lg:whitespace-nowrap">{children}</h3>;
}

function LinkList({ items, onSelect }) {
  return (
    <ul className="space-y-0.5">
      {items.map((item) => (
        <li key={item.label}>
          <button
            type="button"
            onClick={() => onSelect(item)}
            className="group flex items-center gap-3 py-2 text-[1rem] text-[#2d1f13] hover:text-[#9a6b17] transition-colors cursor-pointer text-left lg:whitespace-nowrap"
          >
            <ChevronRight className="w-4 h-4 text-[#b8862b] shrink-0 transition-transform group-hover:translate-x-0.5" strokeWidth={2.25} />
            <span>{item.label}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

export default function Footer({ onOpenContact, onNavigate, onCloseOverlays }) {
  const [activePolicy, setActivePolicy] = useState(null);
  const [email, setEmail] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [subStatus, setSubStatus] = useState('idle'); // idle | loading | success | error

  const goToSection = (id) => {
    if (onCloseOverlays) onCloseOverlays();
    const scroll = () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    const onHome = window.location.pathname === '/' || window.location.pathname === '';
    if (onHome) return scroll();
    if (onNavigate) onNavigate('/');
    setTimeout(scroll, 350);
  };

  const handleQuickLink = (item) => {
    if (item.action === 'contact') return onOpenContact && onOpenContact();
    goToSection(item.section);
  };

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setSubStatus('invalid');
      return;
    }
    setSubStatus('loading');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: 'New newsletter subscriber - Sparrow website',
          from_name: 'Sparrow IT & Digital Solutions Website',
          email,
          message: `New newsletter subscription request from: ${email}`,
          botcheck,
        }),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok || result.success !== true) throw new Error(result.message || 'Failed');
      setSubStatus('success');
      setEmail('');
    } catch (err) {
      console.error('Newsletter subscribe failed:', err);
      setSubStatus('error');
    }
  };

  return (
    <footer className="relative overflow-hidden bg-[#f8f1e4] text-[#2d1f13]">
      {/* Decorative gold swooshes */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1440 560" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="footerSwoosh" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e9c98a" stopOpacity="0.55" />
            <stop offset="1" stopColor="#e9c98a" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M-40 260 C 60 120, 200 30, 340 -20 L 260 -20 C 140 40, 40 140, -40 200 Z" fill="url(#footerSwoosh)" />
        <path d="M1480 120 C 1300 300, 1150 420, 900 470 C 1150 440, 1330 330, 1480 220 Z" fill="url(#footerSwoosh)" />
      </svg>


      <div className="site-container relative z-10 pt-12 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.15fr_1.2fr_0.85fr_1.3fr] gap-y-12 lg:gap-y-0">
          {/* Brand */}
          <div className="lg:pr-10 lg:border-r lg:border-[#b8862b]/40">
            <div className="max-w-sm flex justify-center">
            <a href="/" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('/'); }} aria-label="Sparrow home" className="inline-block">
              <SparrowLogo variant="light" size="md" />
            </a>
            </div>
            <p className="mt-4 text-[1rem] leading-relaxed text-[#2d1f13] max-w-sm">
              Turning ideas into <span className="text-[#a1721f] font-medium">scalable apps</span> and{' '}
              <span className="text-[#a1721f] font-medium">digital solutions</span> for a smarter tomorrow.
            </p>
            <div className="mt-4 h-px w-32 bg-gradient-to-r from-[#b8862b] to-transparent" />
            <div className="mt-5 flex items-center gap-3" aria-label="Social media">
              {socialLinks.map(({ label, url, Icon }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Sparrow on ${label}`}
                  title={label}
                  className="w-11 h-11 rounded-full bg-[#f1e4cb] text-[#1a110a] flex items-center justify-center hover:bg-gradient-to-br hover:from-[#ecc36b] hover:to-[#b8862b] hover:-translate-y-0.5 transition-all"
                >
                  <Icon className="w-[18px] h-[18px]" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="lg:px-10 lg:border-r lg:border-[#b8862b]/40">
            <FooterHeading>Services &amp; Capabilities</FooterHeading>
            <div className="mt-4">
              <LinkList items={serviceLinks} onSelect={(s) => onNavigate && onNavigate(s.path)} />
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:px-10 lg:border-r lg:border-[#b8862b]/40">
            <FooterHeading>Quick Links</FooterHeading>
            <div className="mt-4">
              <LinkList items={quickLinks} onSelect={handleQuickLink} />
            </div>
          </div>

          {/* Newsletter */}
          <div className="lg:pl-12">
            <FooterHeading>Subscribe to Our Newsletter</FooterHeading>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-[#2d1f13] max-w-xs">
              Get the latest updates and insights from Sparrow.
            </p>

            <form onSubmit={handleSubscribe} className="mt-4" noValidate>
              <label htmlFor="footer-newsletter" className="sr-only">Email address</label>
              <div className="flex items-center gap-2 rounded-full bg-[#fdf9f2] p-1.5 shadow-[0_6px_20px_-8px_rgba(120,85,30,0.35)] ring-1 ring-[#b8862b]/15 focus-within:ring-[#b8862b]/50">
                <span className="w-11 h-11 rounded-full bg-[#f4ead8] flex items-center justify-center shrink-0">
                  <Mail className="w-[18px] h-[18px] text-[#1a110a]" />
                </span>
                <input
                  id="footer-newsletter"
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); if (subStatus !== 'loading') setSubStatus('idle'); }}
                  placeholder="Enter your email address"
                  className="flex-1 min-w-0 bg-transparent text-[0.98rem] text-[#1a110a] placeholder:text-[#8a7863] focus:outline-none"
                />
                {/* Web3Forms honeypot: bots tick it, people never see it */}
                <input type="checkbox" tabIndex={-1} autoComplete="off" checked={botcheck} onChange={(e) => setBotcheck(e.target.checked)} className="hidden" aria-hidden="true" />
                <button
                  type="submit"
                  disabled={subStatus === 'loading'}
                  aria-label="Subscribe"
                  className="w-16 h-11 rounded-full bg-gradient-to-br from-[#d6a548] to-[#a8761f] text-white flex items-center justify-center shrink-0 hover:brightness-110 transition disabled:opacity-70 cursor-pointer"
                >
                  {subStatus === 'loading' ? <Loader2 className="w-5 h-5 animate-spin" /> : subStatus === 'success' ? <Check className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />}
                </button>
              </div>
              <p className="mt-2 min-h-[1.25rem] text-sm" role="status" aria-live="polite">
                {subStatus === 'success' && <span className="text-[#5b7a2e]">Thanks for subscribing!</span>}
                {subStatus === 'invalid' && <span className="text-red-700">Please enter a valid email address.</span>}
                {subStatus === 'error' && <span className="text-red-700">Couldn&apos;t subscribe right now. Please try again.</span>}
              </p>
            </form>

            <div className="mt-2 flex items-center gap-5">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#b8862b]/70" />
              <button
                type="button"
                onClick={() => onOpenContact && onOpenContact()}
                className="text-[1.3rem] font-semibold text-[#1a110a] hover:text-[#9a6b17] transition-colors cursor-pointer"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Let&apos;s Connect
              </button>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#b8862b]/70" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 bg-[#1e150d] rounded-tl-[40px] sm:rounded-tl-[56px] overflow-hidden">
        <svg className="absolute right-0 bottom-0 h-full w-[260px] pointer-events-none" viewBox="0 0 260 130" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="barSwoosh" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#b8862b" stopOpacity="0" />
              <stop offset="1" stopColor="#e3b659" />
            </linearGradient>
          </defs>
          <path d="M0 130 C 120 110, 210 60, 260 0 L 260 12 C 205 72, 125 118, 18 130 Z" fill="url(#barSwoosh)" />
        </svg>
        <div className="site-container relative py-4 flex flex-col lg:flex-row items-center justify-between gap-2 lg:gap-4 text-[0.98rem] text-[#efe4cd] text-center">
          <p>&copy; {new Date().getFullYear()} Sparrow IT &amp; Digital Solutions. All rights reserved.</p>
          <nav aria-label="Legal" className="flex flex-wrap items-center justify-center lg:pr-24">
            {[
              ['privacy', 'Privacy Policy'],
              ['terms', 'Terms of Service'],
              ['refund', 'Refund Policy'],
            ].map(([key, label], i) => (
              <React.Fragment key={key}>
                {i > 0 && <span className="mx-3 sm:mx-5 h-5 w-px bg-[#b8862b]" aria-hidden="true" />}
                <button onClick={() => setActivePolicy(key)} className="py-2 whitespace-nowrap hover:text-[#e3b659] transition-colors cursor-pointer">
                  {label}
                </button>
              </React.Fragment>
            ))}
          </nav>
        </div>
      </div>

      <PolicyModal policy={activePolicy} onClose={() => setActivePolicy(null)} />
    </footer>
  );
}
