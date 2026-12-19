import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu, X, ChevronDown, ArrowRight, Code2, Globe, Smartphone, Cpu, Megaphone, MapPin, Bot, ShoppingBag, ShieldCheck,
} from 'lucide-react';
import SparrowLogo from './SparrowLogo';
import LetsTalkButton from './LetsTalkButton';

const services = [
  { name: 'Software Development', desc: 'Business software built around your workflow', path: '/software-company-in-malegaon/', icon: Code2 },
  { name: 'Website Development', desc: 'Fast, modern, SEO-ready websites', path: '/web-development-company-in-malegaon/', icon: Globe },
  { name: 'Mobile App Development', desc: 'Android & iOS apps', path: '/mobile-app-development-in-malegaon/', icon: Smartphone },
  { name: 'Custom Software & ERP', desc: 'ERP, CRM, billing & automation', path: '/custom-software-development-in-malegaon/', icon: Cpu },
  { name: 'Digital Marketing', desc: 'Meta Ads, Google Ads & SEO', path: '/digital-marketing-company-in-malegaon/', icon: Megaphone },
];

const locations = [
  { name: 'Malegaon', path: '/locations/malegaon/' },
  { name: 'Nashik', path: '/locations/nashik/' },
  { name: 'Dhule', path: '/locations/dhule/' },
  { name: 'Manmad', path: '/locations/manmad/' },
  { name: 'Nandgaon', path: '/locations/nandgaon/' },
  { name: 'Yeola', path: '/locations/yeola/' },
];

const projects = [
  { name: 'SkillVerse AI', desc: 'AI-powered learning platform', path: '/projects/skillverse/', icon: Bot },
  { name: 'IB (Indians Boutique)', desc: 'Luxury fashion e-commerce', path: '/projects/ib/', icon: ShoppingBag },
  { name: 'Police City Management', desc: 'Governance & shop directory system', path: '/projects/police-city-management/', icon: ShieldCheck },
];

const mobileRow = 'w-full flex items-center justify-between py-4 px-1 text-left text-[15px] font-semibold uppercase tracking-[0.08em] text-[#2d1f13] hover:text-[#9a6b17] transition-colors cursor-pointer';
const mobileSubRow = 'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-[15px] font-medium text-[#2d1f13] hover:bg-white hover:text-[#9a6b17] transition-colors cursor-pointer';

const linkText = 'text-[13px] font-semibold uppercase tracking-[0.08em] text-[#4a3c2d] hover:text-[#1a110a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b8862b]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6efe2] rounded-md transition-colors';

function MenuItem({ item, onPick }) {
  const Icon = item.icon;
  return (
    <button
      type="button"
      onClick={() => onPick(item)}
      className="w-full p-3 rounded-2xl hover:bg-[#faf5ec] focus-visible:bg-[#faf5ec] focus-visible:outline-none transition-colors cursor-pointer flex items-start gap-3 text-left group/item"
    >
      <span className="w-9 h-9 rounded-xl bg-[#f6efe2] text-[#a1721f] border border-[#e6d6b6] flex items-center justify-center shrink-0 group-hover/item:bg-[#c9973a] group-hover/item:text-[#1a110a] transition-colors">
        <Icon className="w-4 h-4" />
      </span>
      <span>
        <span className="flex items-center gap-1 text-sm font-semibold text-[#1a110a] group-hover/item:text-[#9a6b17] transition-colors">
          {item.name}
          <ArrowRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition" aria-hidden="true" />
        </span>
        <span className="block text-xs text-[#86755f] mt-0.5">{item.desc}</span>
      </span>
    </button>
  );
}

export default function Navbar({ onOpenContact, onNavigate, onCloseOverlays }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null); // 'services' | 'work' | null
  const [mobileSection, setMobileSection] = useState(null); // expanded group in the mobile menu
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close dropdowns on Escape or click outside
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { setOpenMenu(null); setMobileMenuOpen(false); } };
    const onClick = (e) => { if (navRef.current && !navRef.current.contains(e.target)) setOpenMenu(null); };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => { window.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const closeAll = () => { setOpenMenu(null); setMobileMenuOpen(false); setMobileSection(null); };
  const toggleMobile = (id) => setMobileSection((cur) => (cur === id ? null : id));

  const go = (path) => {
    closeAll();
    if (onNavigate) onNavigate(path);
    window.scrollTo({ top: 0 });
  };

  // Works from any page: returns home first when the section lives there.
  const goToSection = (id) => {
    closeAll();
    if (onCloseOverlays) onCloseOverlays();
    const scroll = () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    if (window.location.pathname === '/') return scroll();
    if (onNavigate) onNavigate('/');
    setTimeout(scroll, 350);
  };

  const openContact = () => { closeAll(); if (onOpenContact) onOpenContact(); };

  const Dropdown = ({ id, label, children, width }) => {
    const open = openMenu === id;
    return (
      <div className="relative" onMouseEnter={() => setOpenMenu(id)} onMouseLeave={() => setOpenMenu(null)}>
        <button
          type="button"
          aria-expanded={open}
          aria-haspopup="true"
          onClick={() => setOpenMenu(open ? null : id)}
          className={`flex items-center gap-1.5 py-2 cursor-pointer ${linkText} ${open ? 'text-[#1a110a]' : ''}`}
        >
          <span>{label}</span>
          <ChevronDown className={`w-3.5 h-3.5 text-[#a1721f] transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className={`absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50 ${width}`}
            >
              <div className="bg-white rounded-3xl p-4 shadow-[0_24px_60px_-20px_rgba(60,40,15,0.35)] border border-[#b8862b]/20">
                {children}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  const sectionLabel = 'px-3 pb-2 mb-1 border-b border-[#efe4cd] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#a1721f]';

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'py-2.5 bg-[#f6efe2]/95 backdrop-blur-xl border-b border-[#b8862b]/20 shadow-[0_6px_24px_-12px_rgba(60,40,15,0.25)]' : 'py-4 bg-[#f6efe2]'
      }`}
    >
      <div className="site-container flex items-center justify-between gap-6">
        <a href="/" onClick={(e) => { e.preventDefault(); go('/'); }} aria-label="Sparrow IT & Digital Solutions — home" className="shrink-0">
          <SparrowLogo variant="light" size="md" />
        </a>

        {/* Desktop */}
        <nav aria-label="Main" className="hidden lg:flex items-center gap-9">
          <button type="button" onClick={() => go('/')} className={`py-2 cursor-pointer ${linkText}`}>Home</button>

          <Dropdown id="services" label="Services" width="w-[640px]">
            <div className="grid grid-cols-[1.45fr_1fr] gap-4">
              <div>
                <div className={sectionLabel}>What we do</div>
                {services.map((s) => <MenuItem key={s.name} item={s} onPick={(i) => go(i.path)} />)}
              </div>
              <div className="pl-4 border-l border-[#efe4cd]">
                <div className={sectionLabel}>Areas we serve</div>
                <ul className="py-1">
                  {locations.map((l) => (
                    <li key={l.name}>
                      <button
                        type="button"
                        onClick={() => go(l.path)}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-[#2d1f13] hover:bg-[#faf5ec] hover:text-[#9a6b17] transition-colors cursor-pointer text-left"
                      >
                        <MapPin className="w-3.5 h-3.5 text-[#b8862b]" />
                        {l.name}
                      </button>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={openContact}
                  className="mt-2 mx-3 inline-flex items-center gap-1 text-sm font-semibold text-[#9a6b17] hover:text-[#1a110a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b8862b]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6efe2] rounded-md cursor-pointer"
                >
                  Not sure? Talk to us <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </Dropdown>

          <Dropdown id="work" label="Our Work" width="w-[340px]">
            <div className={sectionLabel}>Featured projects</div>
            {projects.map((p) => <MenuItem key={p.name} item={p} onPick={(i) => go(i.path)} />)}
            <button
              type="button"
              onClick={() => goToSection('projects')}
              className="mt-1 w-full px-3 py-2 text-left text-sm font-semibold text-[#9a6b17] hover:text-[#1a110a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b8862b]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6efe2] rounded-md cursor-pointer inline-flex items-center gap-1"
            >
              View all work <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </Dropdown>

          <button type="button" onClick={() => goToSection('about')} className={`py-2 cursor-pointer ${linkText}`}>About</button>
          <button type="button" onClick={() => goToSection('insights')} className={`py-2 cursor-pointer ${linkText}`}>Insights</button>
          <button type="button" onClick={openContact} className={`py-2 cursor-pointer ${linkText}`}>Contact</button>
        </nav>

        <div className="hidden lg:flex items-center">
          <LetsTalkButton onClick={openContact} label="Let's talk" size="sm" />
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="lg:hidden p-2 rounded-xl bg-white border border-[#b8862b]/25 text-[#1a110a] cursor-pointer"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            aria-label="Mobile"
            className="lg:hidden absolute inset-x-0 top-full bg-[#fbf7ef] border-b border-[#b8862b]/25 shadow-2xl max-h-[calc(100dvh-100%)] flex flex-col"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
          >
            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain">
              {/* Same links, same order as the desktop bar */}
              <ul className="site-container py-2 text-[#1a110a] divide-y divide-[#efe4cd]">
                <li>
                  <button type="button" onClick={() => go('/')} className={mobileRow}>Home</button>
                </li>

                <li>
                  <button type="button" onClick={() => toggleMobile('services')} aria-expanded={mobileSection === 'services'} className={mobileRow}>
                    <span>Services</span>
                    <ChevronDown className={`w-5 h-5 text-[#a1721f] transition-transform duration-200 ${mobileSection === 'services' ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {mobileSection === 'services' && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
                        <div className="pb-4 space-y-1">
                          {services.map((s) => (
                            <button key={s.name} type="button" onClick={() => go(s.path)} className={mobileSubRow}>
                              <s.icon className="w-4 h-4 text-[#a1721f] shrink-0" /> {s.name}
                            </button>
                          ))}
                          <div className="px-3 pt-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#a1721f]">Areas we serve</div>
                          <div className="flex flex-wrap gap-2 px-3">
                            {locations.map((l) => (
                              <button key={l.name} type="button" onClick={() => go(l.path)} className="px-3.5 py-2 rounded-full bg-white border border-[#b8862b]/25 text-sm hover:text-[#9a6b17]">
                                {l.name}
                              </button>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>

                <li>
                  <button type="button" onClick={() => toggleMobile('work')} aria-expanded={mobileSection === 'work'} className={mobileRow}>
                    <span>Our Work</span>
                    <ChevronDown className={`w-5 h-5 text-[#a1721f] transition-transform duration-200 ${mobileSection === 'work' ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {mobileSection === 'work' && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
                        <div className="pb-4 space-y-1">
                          {projects.map((p) => (
                            <button key={p.name} type="button" onClick={() => go(p.path)} className={mobileSubRow}>
                              <p.icon className="w-4 h-4 text-[#a1721f] shrink-0" /> {p.name}
                            </button>
                          ))}
                          <button type="button" onClick={() => goToSection('projects')} className={`${mobileSubRow} font-semibold text-[#9a6b17]`}>
                            View all work <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>

                <li>
                  <button type="button" onClick={() => goToSection('about')} className={mobileRow}>About</button>
                </li>
                <li>
                  <button type="button" onClick={() => goToSection('insights')} className={mobileRow}>Insights</button>
                </li>
                <li>
                  <button type="button" onClick={openContact} className={mobileRow}>Contact</button>
                </li>
              </ul>
            </div>

            {/* CTA pinned to the bottom of the menu */}
            <div className="shrink-0 border-t border-[#efe4cd] bg-[#fbf7ef] px-4 sm:px-6 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
              <LetsTalkButton onClick={openContact} label="Let's talk" size="md" className="w-full" />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
