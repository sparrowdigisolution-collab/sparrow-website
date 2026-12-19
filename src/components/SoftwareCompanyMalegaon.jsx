import React, { useEffect } from 'react';
import {
  Cpu,
  Globe,
  Smartphone,
  Building2,
  Code2,
  Sparkles,
  MapPin,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  ShieldCheck,
  Zap,
  Layers,
  Database,
  BarChart3,
  GitMerge,
  Navigation,
} from 'lucide-react';
import LetsTalkButton from './LetsTalkButton';

export default function SoftwareCompanyMalegaon({ onOpenContact, onNavigate }) {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Software Development Company in Malegaon | Sparrow";

    let metaDesc = document.querySelector("meta[name='description']");
    if (metaDesc) {
      metaDesc.content = "Custom business software, ERP systems, internal management portals, and process automation engineered for commercial enterprises in Malegaon and nearby regions.";
    }

    let canonical = document.querySelector("link[rel='canonical']");
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = "https://sparrowitanddigitalsolutions.in/software-company-in-malegaon/";

    // FAQ Schema.org Structured Data Injection
    const schemaData = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Why should a business choose custom software over generic off-the-shelf tools?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Generic off-the-shelf software forces your business to adapt to rigid workflows and ongoing per-user subscription fees. Sparrow builds custom business software tailored to how your enterprise actually operates—eliminating manual bottlenecks and providing total data ownership."
          }
        },
        {
          "@type": "Question",
          "name": "What software solutions does Sparrow engineer in Malegaon?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We build custom ERPs, internal administrative tools, inventory management portals, automated GST billing engines, multi-role executive dashboards, and multi-system API integrations for growing businesses."
          }
        },
        {
          "@type": "Question",
          "name": "Can Sparrow integrate custom software with our existing tools?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We design custom REST and GraphQL API connectors to integrate your software with payment gateways, WhatsApp messaging webhooks, accounting tools, and legacy databases."
          }
        },
        {
          "@type": "Question",
          "name": "Does Sparrow serve businesses outside of Malegaon?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. While our engineering team is headquartered in Malegaon, we work with commercial enterprises, manufacturers, and startups in nearby cities such as Nashik, Dhule, Manmad, Nandgaon, Yeola, and across Maharashtra."
          }
        },
        {
          "@type": "Question",
          "name": "Who owns the source code and software data?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You own 100% of the custom software code, database schema, and intellectual property. We deploy your software directly to your dedicated cloud servers."
          }
        },
        {
          "@type": "Question",
          "name": "How can I start a software project with Sparrow?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You can contact our team directly via phone (+91 8421477238 / +91 8806413189), email sparrowdigisolution@gmail.com, or click 'Start Your Software Project' to submit your project requirements."
          }
        }
      ]
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'faq-schema-software-malegaon';
    script.text = JSON.stringify(schemaData);
    document.head.appendChild(script);

    return () => {
      const existing = document.getElementById('faq-schema-software-malegaon');
      if (existing) existing.remove();
    };
  }, []);

  const softwareCapabilities = [
    {
      title: 'Custom Business Software',
      desc: 'Bespoke enterprise operating platforms, inventory management tools, and supply chain engines tailored to your exact commercial operations.',
      icon: Cpu,
    },
    {
      title: 'Internal Administrative Tools',
      desc: 'Role-based access control (RBAC) portals, staff management consoles, approval workflows, and audit logging to streamline internal teams.',
      icon: Building2,
    },
    {
      title: 'Business Automation Engines',
      desc: 'Event-driven workflow pipelines, automated GST billing, invoice generation, and zero-human-error data synchronization.',
      icon: Zap,
    },
    {
      title: 'Executive Dashboards & Analytics',
      desc: 'Real-time business intelligence (BI) consoles, financial telemetry, live inventory monitors, and executive reporting modules.',
      icon: BarChart3,
    },
    {
      title: 'Multi-System API Integrations',
      desc: 'REST & GraphQL API bridges connecting your software with WhatsApp webhooks, payment gateways, CRM databases, and legacy tools.',
      icon: GitMerge,
    },
    {
      title: 'Scalable Cloud Infrastructure',
      desc: 'High-availability cloud hosting, encrypted PostgreSQL/Redis database schemas, and Docker containerized backend architecture.',
      icon: Database,
    },
  ];

  const workflowSteps = [
    {
      num: '01',
      title: 'Workflow Mapping',
      desc: 'We analyze your real operational processes, data bottlenecks, and manual spreadsheets to design a streamlined system blueprint.',
    },
    {
      num: '02',
      title: 'System Architecture & Schema Design',
      desc: 'Designing secure database relationships, user role permissions, API endpoints, and data validation rules.',
    },
    {
      num: '03',
      title: 'Agile Software Engineering',
      desc: 'Building type-safe backend services and intuitive frontend admin dashboards using Python, Node.js, React, and TypeScript.',
    },
    {
      num: '04',
      title: 'Security & Stress Audits',
      desc: 'Comprehensive penetration checks, role-based permission validation, data encryption audits, and load testing.',
    },
    {
      num: '05',
      title: 'Deployment & Ongoing Support',
      desc: 'Deploying your software to dedicated cloud infrastructure with automated backups, monitoring, and feature updates.',
    },
  ];

  const whyCustomSoftware = [
    {
      title: 'Engineered Around Your Workflows',
      desc: 'Off-the-shelf SaaS forces your company to adapt to rigid tools. Custom software is designed specifically for how your team operates.',
    },
    {
      title: 'Zero Monthly Per-User Subscriptions',
      desc: 'Own your software assets completely. Eliminate expensive recurring software licenses and arbitrary user limits as you scale.',
    },
    {
      title: 'Total Data Privacy & Security',
      desc: 'Store proprietary business data inside your own encrypted database rather than third-party multi-tenant cloud servers.',
    },
    {
      title: 'End-to-End System Scalability',
      desc: 'Add custom features, specialized integrations, and new operational modules whenever your business requires them.',
    },
  ];

  const faqs = [
    {
      q: 'Why should a business choose custom software over generic off-the-shelf tools?',
      a: 'Generic off-the-shelf software forces your company to adapt to rigid workflows and ongoing per-user subscription fees. Sparrow builds custom business software tailored to how your enterprise actually operates—eliminating manual bottlenecks and providing total data ownership.',
    },
    {
      q: 'What software solutions does Sparrow engineer in Malegaon?',
      a: 'We build custom ERPs, internal administrative tools, inventory management portals, automated GST billing engines, multi-role executive dashboards, and multi-system API integrations for growing commercial enterprises.',
    },
    {
      q: 'Can Sparrow integrate custom software with our existing tools?',
      a: 'Yes. We design custom REST and GraphQL API connectors to integrate your software with payment gateways, WhatsApp messaging webhooks, accounting tools, and legacy databases.',
    },
    {
      q: 'Does Sparrow serve businesses outside of Malegaon?',
      a: 'Yes. While our engineering team is headquartered in Malegaon, we work with commercial enterprises, manufacturers, and startups in nearby cities such as Nashik, Dhule, Manmad, Nandgaon, Yeola, and across Maharashtra.',
    },
    {
      q: 'Who owns the source code and software data?',
      a: 'You own 100% of the custom software code, database schema, and intellectual property. We deploy your software directly to your dedicated cloud servers.',
    },
    {
      q: 'How can I start a software project with Sparrow?',
      a: 'You can contact our team directly via phone (+91 8421477238 / +91 8806413189), email sparrowdigisolution@gmail.com, or click "Start Your Software Project" to submit your requirements.',
    },
  ];

  const nearbyCities = ['Malegaon HQ', 'Nashik', 'Dhule', 'Manmad', 'Nandgaon', 'Yeola'];

  return (
    <div className="pt-28 pb-20 bg-[#f6efe2] text-slate-800 min-h-screen font-sans">
      
      {/* 1. Hero Section */}
      <section className="site-container text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#b8862b]/25 text-[#9a6b17] text-xs font-mono font-bold uppercase tracking-wider">
          <MapPin className="w-3.5 h-3.5 text-[#9a6b17]" />
          <span>MALEGAON SOFTWARE ENGINEERING HUB</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#1a110a] tracking-tight leading-tight max-w-4xl mx-auto">
          Software Development Company in <span className="text-[#c9973a]">Malegaon</span>
        </h1>

        <p className="text-base sm:text-xl text-[#4a3c2d] max-w-3xl mx-auto leading-relaxed font-normal">
          Sparrow IT &amp; Digital Solutions engineers custom business software, internal tools, automated workflows, and enterprise dashboards tailored around your actual operational processes.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <LetsTalkButton onClick={() => onOpenContact('Software Development in Malegaon')} label="Start Your Software Project" size="md" />
          <button
            onClick={() => onNavigate('/web-development-company-in-malegaon/')}
            className="px-6 py-3 rounded-xl bg-white hover:bg-white border border-[#b8862b]/25 text-[#1a110a] font-semibold text-xs uppercase tracking-wider transition-all cursor-pointer"
          >
            Web Development Malegaon &rarr;
          </button>
        </div>
      </section>

      {/* 2. Regional Footprint Section */}
      <section className="mt-20 site-container">
        <div className="p-8 sm:p-10 rounded-3xl bg-white border border-[#b8862b]/25 text-left space-y-5">
          <div className="flex items-center gap-2 text-xs font-mono text-[#9a6b17] font-bold uppercase tracking-widest">
            <Navigation className="w-4 h-4 text-[#9a6b17]" />
            <span>REGIONAL SOFTWARE PARTNER</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1a110a]">
            Custom Software Engineered for Malegaon &amp; Maharashtra Enterprises
          </h2>

          <p className="text-[#4a3c2d] text-sm sm:text-base leading-relaxed">
            Headquartered in Malegaon, Sparrow combines technical software engineering expertise with a deep understanding of regional business needs. We partner with commercial enterprises, industrial manufacturers, textile units, and service businesses in Malegaon and nearby hubs including Nashik, Dhule, Manmad, Nandgaon, and Yeola to digitize operations and remove manual bottlenecks.
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-2">
            {nearbyCities.map((city, idx) => (
              <span key={idx} className="px-3 py-1 rounded-lg bg-white border border-[#b8862b]/25 text-xs font-mono text-[#9a6b17]">
                {city}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Core Software Capabilities Grid */}
      <section className="mt-20 site-container space-y-12 text-left">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-mono font-bold text-[#9a6b17] uppercase tracking-widest">
            SOFTWARE ENGINEERING CAPABILITIES
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a110a]">
            Custom Software &amp; Internal Tools
          </h2>
          <p className="text-[#4a3c2d] text-sm sm:text-base">
            Bespoke systems built to automate operational friction, centralize data, and drive business scalability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {softwareCapabilities.map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="p-8 rounded-3xl bg-white border border-[#b8862b]/25 space-y-4 hover:border-[#b8862b]/25 transition-all flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-[#b8862b]/25 flex items-center justify-center text-[#9a6b17]">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1a110a]">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[#4a3c2d] leading-relaxed font-normal">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Development Workflow Process */}
      <section className="mt-20 site-container space-y-12 text-left">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-mono font-bold text-[#9a6b17] uppercase tracking-widest">
            ENGINEERING PIPELINE
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a110a]">
            How We Build Custom Software
          </h2>
          <p className="text-[#4a3c2d] text-sm sm:text-base">
            A disciplined, 5-stage software engineering process tailored around your operational requirements.
          </p>
        </div>

        <div className="space-y-4">
          {workflowSteps.map((step, idx) => (
            <div key={idx} className="p-6 sm:p-8 rounded-2xl bg-white border border-[#b8862b]/25 flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="text-2xl font-mono font-extrabold text-[#9a6b17] shrink-0">
                {step.num}
              </div>
              <div className="space-y-1 flex-1">
                <h3 className="text-lg font-bold text-[#1a110a]">{step.title}</h3>
                <p className="text-xs sm:text-sm text-[#4a3c2d] leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Why Custom Software Over Off-The-Shelf */}
      <section className="mt-20 site-container space-y-12 text-left">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-mono font-bold text-[#9a6b17] uppercase tracking-widest">
            THE CUSTOM SOFTWARE ADVANTAGE
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a110a]">
            Why Custom Software Beats Generic Off-The-Shelf Tools
          </h2>
          <p className="text-[#4a3c2d] text-sm sm:text-base">
            Eliminate generic SaaS limitations and build software tailored specifically to your company.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {whyCustomSoftware.map((w, i) => (
            <div key={i} className="p-6 sm:p-8 rounded-3xl bg-white border border-[#b8862b]/25 space-y-3">
              <h3 className="text-lg font-bold text-[#1a110a] flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#9a6b17] shrink-0" />
                <span>{w.title}</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#4a3c2d] leading-relaxed pl-7">{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. FAQ Section */}
      <section className="mt-20 site-container space-y-12 text-left">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#b8862b]/25 text-[#9a6b17] text-xs font-mono font-bold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5 text-[#9a6b17]" />
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a110a]">
            Software Engineering FAQs
          </h2>
        </div>

        <div className="space-y-4 max-w-4xl mx-auto">
          {faqs.map((faq, idx) => (
            <div key={idx} className="p-6 sm:p-8 rounded-2xl bg-white border border-[#b8862b]/25 space-y-3">
              <h3 className="text-base sm:text-lg font-bold text-[#1a110a] flex items-start gap-3">
                <span className="text-[#9a6b17] font-mono text-sm shrink-0 mt-0.5">Q{idx + 1}.</span>
                <span>{faq.q}</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#4a3c2d] leading-relaxed pl-8">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Final Call to Action */}
      <section className="mt-20 site-container">
        <div className="p-8 sm:p-12 rounded-3xl bg-white border border-[#b8862b]/25 text-[#1a110a] text-center space-y-6 shadow-2xl">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a110a]">
            Ready to Architect Your Custom Software System?
          </h2>
          <p className="text-sm sm:text-base text-[#4a3c2d] max-w-xl mx-auto font-normal leading-relaxed">
            Contact Sparrow IT &amp; Digital Solutions today to schedule a technical roadmap and software architecture consultation.
          </p>

          <div className="p-4 rounded-2xl bg-white border border-[#b8862b]/25 max-w-md mx-auto text-xs font-mono space-y-1">
            <div>Call / WhatsApp: <a href="tel:8421477238" className="inline-block py-1.5 text-[#9a6b17] font-bold hover:underline">8421477238</a> / <a href="tel:8806413189" className="inline-block py-1.5 text-[#9a6b17] font-bold hover:underline">8806413189</a></div>
            <div>Email: <a href="mailto:sparrowdigisolution@gmail.com" className="inline-block py-1.5 text-[#9a6b17] font-bold hover:underline">sparrowdigisolution@gmail.com</a></div>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <LetsTalkButton onClick={() => onOpenContact('Software Development in Malegaon')} label="Initiate Software Project Brief" size="md" />
          </div>
        </div>
      </section>

    </div>
  );
}
