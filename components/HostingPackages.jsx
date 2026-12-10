import Image from 'next/image';
import { Check, ChevronDown, Cloud, Cpu, Globe } from 'lucide-react';

const hostingPlans = [
  {
    title: 'Web Hosting',
    cover: '/images/hosting-web-cover.webp',
    Icon: Globe,
    useCase: 'Websites, blogs, and online stores',
    features: [
      'Managed shared hosting environments',
      'Custom domain configuration & DNS management',
      'Enterprise-grade SSD storage solutions',
      'Optimized for WordPress & modern CMS platforms',
      'Managed daily backups & recovery',
      'Technical setup & ongoing maintenance support',
    ],
  },
  {
    title: 'VPS & Cloud Servers',
    cover: '/images/hosting-vps-cover.webp',
    Icon: Cloud,
    featured: true,
    useCase: 'APIs, applications, and business systems',
    features: [
      'Dedicated virtual server environments',
      'Scalable compute & storage resources',
      'Custom server configurations & OS selection',
      'Load balancing & traffic optimization',
      'Continuous uptime monitoring & alerts',
      'Expert DevOps support & system administration',
    ],
  },
  {
    title: 'AI / ML Infrastructure',
    cover: '/images/hosting-ai-cover.webp',
    Icon: Cpu,
    useCase: 'GPU workloads, model training, and deployment',
    features: [
      'GPU-accelerated compute infrastructure',
      'High-performance storage for large datasets',
      'Pre-configured ML frameworks & libraries',
      'Model training & deployment pipelines',
      'Secure data handling & compliance support',
      'Dedicated ML engineering consultation',
    ],
  },
];

function HostingFeatures({ features }) {
  return (
    <ul className="space-y-2 px-4 py-4 text-sm leading-snug text-neutral-700 lg:px-6 lg:pb-6">
      {features.map((feature) => (
        <li key={feature} className="flex items-start gap-2">
          <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-blue-700" strokeWidth={2.3} />
          <span>{feature}</span>
        </li>
      ))}
    </ul>
  );
}

export default function HostingPackages() {
  return (
    <div data-reveal="" className="overflow-hidden rounded-2xl border border-blue-200 bg-white">
      <div className="hidden grid-cols-3 divide-x divide-blue-200 md:grid">
        {hostingPlans.map(({ title, cover, Icon, featured, useCase, features }) => (
          <article key={title} className="hosting-card row-span-3 grid min-w-0 grid-rows-subgrid">
            <div className="relative isolate flex h-20 items-center overflow-hidden bg-slate-900 px-4 lg:px-6">
              <Image
                src={cover}
                alt=""
                fill
                sizes="(min-width: 1360px) 432px, (min-width: 768px) 33vw, 0px"
                className="hosting-cover object-cover"
              />
              <div aria-hidden="true" className={`absolute inset-0 bg-gradient-to-r ${featured ? 'from-blue-800 via-blue-800/60 to-slate-950/35' : 'from-slate-900 via-slate-900/65 to-slate-950/30'}`} />
              <span aria-hidden="true" className="relative grid size-11 place-items-center rounded-xl border border-white/35 bg-slate-950/65 text-white">
                <Icon className="size-5" strokeWidth={1.7} />
              </span>
            </div>

            <div className={`border-b border-slate-200 px-4 py-4 lg:px-6 lg:py-5 ${featured ? 'bg-blue-100' : ''}`}>
              <h4 className="text-xl font-bold leading-tight tracking-tight lg:text-2xl">{title}</h4>
              <p className="mt-1.5 text-sm leading-snug text-neutral-600">{useCase}</p>
            </div>

            <HostingFeatures features={features} />
          </article>
        ))}
      </div>

      <div className="divide-y divide-blue-200 md:hidden">
        {hostingPlans.map(({ title, Icon, featured, useCase, features }, index) => (
          <details key={title} name="hosting-packages" open={index === 0} className="group">
            <summary className={`flex min-h-[4.5rem] cursor-pointer list-none items-center gap-3 px-3 py-3 group-open:bg-blue-100 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-600 sm:px-4 [&::-webkit-details-marker]:hidden ${featured ? 'bg-blue-50' : ''}`}>
              <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue-200 text-blue-800">
                <Icon className="size-5" strokeWidth={1.7} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-base font-bold leading-snug tracking-tight">{title}</span>
                <span className="mt-0.5 block text-xs leading-snug text-neutral-600">{useCase}</span>
              </span>
              <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-blue-700 motion-safe:transition-transform group-open:rotate-180" />
            </summary>
            <HostingFeatures features={features} />
          </details>
        ))}
      </div>
    </div>
  );
}
