import { ClipboardCheck, Radar, ScanSearch, ShieldCheck } from 'lucide-react';
import HostingPackages from './HostingPackages';
import TrainingTopics from './TrainingTopics';
import TrainingPackages from './TrainingPackages';
import { serviceQuoteHref } from '@/lib/services';
import { trainingCountryCount } from '@/lib/credentials';

const additionalServices = [
  {
    path: 'development',
    icon: (
      <svg className="size-6 text-blue-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
      </svg>
    ),
    title: "Websites & E-commerce",
    description: "Responsive websites for marketing, publishing, and selling online, from a company site to an online store.",
  },
  {
    path: 'development',
    icon: (
      <svg className="size-6 text-indigo-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
      </svg>
    ),
    title: "Business Systems",
    description: "Internal portals, workflow tools, and systems that connect your teams, data, and existing software.",
  },
  {
    icon: (
      <svg className="size-6 text-amber-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0 1 12 15a9.065 9.065 0 0 0-6.23-.693L5 14.5m14.8.8 1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0 1 12 21a48.25 48.25 0 0 1-8.135-.687c-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
      </svg>
    ),
    title: "IT Consultancy",
    description: "Plan cloud migrations, design system architecture, and improve data systems as your operations grow.",
  },
  {
    path: 'development',
    icon: (
      <svg className="size-6 text-violet-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
      </svg>
    ),
    title: "Custom Applications",
    description: "Customer-facing apps and web platforms, from a first release to an established product that needs room to grow.",
  },
  {
    icon: (
      <svg className="size-6 text-cyan-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l5.654-4.654m5.65-4.65 3.032-2.497a3 3 0 0 1 3.786 3.785l-2.498 3.032m-5.65 4.65 2.498-3.032" />
      </svg>
    ),
    title: "IT Support",
    description: "Technical support for hardware, software, networks, and cloud environments, including help with monitoring and recovery.",
  },
  {
    icon: (
      <svg className="size-6 text-emerald-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
      </svg>
    ),
    title: "Technical Writing",
    description: "Professional documentation, API guides, SoPs, and technical content tailored for developers, end users, and executive stakeholders.",
  },
  {
    icon: (
      <svg className="size-6 text-orange-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 0 1 0 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 0 1 0-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
      </svg>
    ),
    title: "Automation",
    description: "Reduce manual work with automated deployment pipelines, infrastructure as code, and scheduled jobs.",
  },
];

const securityServices = [
  {
    icon: <ScanSearch className="size-6 text-blue-700" />,
    title: 'Penetration Testing',
    description: 'Authorised testing of web applications, APIs, and network infrastructure. Receive verified findings, their business impact, and recommended fixes.',
  },
  {
    icon: <ClipboardCheck className="size-6 text-blue-700" />,
    title: 'Security Assessments',
    description: 'Review cloud and system configurations, access controls, and vulnerability exposure. Get a prioritised list of gaps and practical improvements.',
  },
  {
    icon: <Radar className="size-6 text-blue-700" />,
    title: 'Threat Analysis & Modelling',
    description: 'Identify critical assets, map data flows and trust boundaries, and prioritise the risks that could have the biggest impact on your organisation.',
  },
  {
    icon: <ShieldCheck className="size-6 text-blue-700" />,
    title: 'Hardening & Remediation',
    description: 'Turn findings into fixes with support for configuration hardening, patching, and stronger monitoring. Follow-up checks help validate the fixes.',
  },
];

const securityExpertise = [
  { title: 'AWS & network security', description: 'Identity and access management, private networks, firewall rules, and VPNs.' },
  { title: 'Application & data protection', description: 'API access controls, container isolation, TLS, and encryption at rest.' },
  { title: 'Monitoring & recovery', description: 'Security logging and alerts, patch management, backups, and disaster recovery.' },
];

function ServiceList({ services, className = '' }) {
  return (
    <ul className={`grid border-b border-slate-200 ${className}`}>
      {services.map(({ icon, title, description }) => (
        <li key={title} className="flex items-start gap-3.5 border-t border-slate-200 py-4 sm:gap-4 sm:py-5">
          <span aria-hidden="true" className="mt-0.5 shrink-0">{icon}</span>
          <div>
            <h4 className="text-base font-extrabold text-slate-900">{title}</h4>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">{description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function QuoteAction({ service, children, className = 'text-center' }) {
  return (
    <div className={`mt-6 ${className}`}>
      <a href={serviceQuoteHref(service)} className="inline-flex min-h-11 items-center rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-blue-700">
        {children}
      </a>
    </div>
  );
}

const Services = () => {
  return (
    
    <section className="site-section border-t border-slate-200 bg-white" id="services" aria-labelledby="services-heading">
      <div className="site-container">

        {/* Section header */}
        <div data-reveal=""
          className="section-header"
        >
          <h2 id="services-heading" className="section-heading">Our Services</h2>
          <p className="section-intro">
            We help organisations host applications, build software and systems, train technical teams, and assess security risks.
          </p>
        </div>

        {/* ── Hosting Plans ── */}
        <div
          id="cloud-hosting" data-reveal=""
          className="subsection-divider mb-8"
        >
          <h3 className="subsection-heading">
            Cloud Hosting &amp; Infrastructure Packages
          </h3>
          <p className="section-intro max-w-2xl">
            Choose managed web hosting, dedicated cloud servers, or infrastructure for AI and machine learning workloads.
          </p>
        </div>

        <HostingPackages />
        <QuoteAction service="cloud-hosting">Request a cloud quote</QuoteAction>

        <div id="development" className="subsection-divider grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-12">
          <div data-reveal="">
            <h3 className="subsection-heading">Software &amp; Systems Development</h3>
            <p className="section-intro max-w-2xl">
              Choose the starting point that fits your project. We can help define the scope and design a solution around your users and operations.
            </p>
            <QuoteAction service="development" className="text-left">Request a development quote</QuoteAction>
          </div>
          <ServiceList services={additionalServices.filter(({ path }) => path === 'development')} />
        </div>

        {/* ── Training ── */}
        <div
          id="training"
          className="subsection-divider"
        >
          {/* Training Header */}
          <div data-reveal="" className="mb-5">
            <h3 className="subsection-heading">Technical Training</h3>
            <p className="section-intro max-w-2xl">
              Prepare for an AWS exam or book instructor-led training tailored to your team’s tools and experience.
            </p>
          </div>

          <section id="aws-certification-packages" aria-labelledby="aws-packages-heading" className="overflow-hidden rounded-2xl border border-blue-200 bg-blue-50/50">
            <div data-reveal="" className="bg-slate-900 px-4 py-5 text-white sm:px-7 sm:py-7">
              <h4 id="aws-packages-heading" className="text-balance text-2xl font-extrabold tracking-tight sm:text-3xl">AWS Certification Packages</h4>
              <p className="mt-2 max-w-3xl text-pretty text-sm leading-relaxed text-slate-200 sm:text-base">
                Compare four levels of exam preparation, from practice questions to guided lessons, exam vouchers and hands-on labs.
                SkyView founder Albert Banda has taught AWS learners in {trainingCountryCount}+ countries.
              </p>
            </div>
            <div className="p-3 sm:p-6">
              <TrainingPackages />
              <QuoteAction service="training">Request an AWS certification quote</QuoteAction>
            </div>
          </section>
          <TrainingTopics />
          <QuoteAction service="training">Request on-demand training</QuoteAction>
        </div>

        <section id="cybersecurity" aria-labelledby="cybersecurity-heading" className="subsection-divider">
          <div data-reveal="" className="mb-6 max-w-2xl sm:mb-8">
            <h3 id="cybersecurity-heading" className="subsection-heading">Cybersecurity Services</h3>
            <p className="mt-2 text-lg font-semibold text-blue-800">How secure is your system?</p>
            <p className="section-intro">
              Find where your applications and infrastructure are exposed, understand the business impact, and know which risks to address first.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-8">
            <ServiceList services={securityServices} className="sm:grid-cols-2 sm:gap-x-6" />

            <div className="rounded-2xl bg-slate-900 p-5 text-white sm:p-6">
              <h4 className="text-lg font-extrabold tracking-tight">Security engineering expertise</h4>
              <dl className="mt-4 divide-y divide-slate-700">
                {securityExpertise.map(({ title, description }) => (
                  <div key={title} className="py-3 first:pt-0 last:pb-0">
                    <dt className="text-sm font-bold text-blue-200">{title}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-slate-200">{description}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <QuoteAction service="cybersecurity">Request a cybersecurity quote</QuoteAction>
        </section>

        <div id="professional-services" className="subsection-divider">
          <h3 className="subsection-heading mb-6">Other Professional Services</h3>
          <ServiceList services={additionalServices.filter(({ path }) => !path)} className="sm:grid-cols-2 sm:gap-x-10" />
        </div>

      </div>
    </section>
  );
};

export default Services;
