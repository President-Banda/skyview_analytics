import Image from 'next/image';
import { Check, Cloud, Cpu, Globe } from 'lucide-react';

const hostingPlans = [
  {
    title: 'Web Hosting',
    cover: '/images/hosting-web-cover.webp',
    Icon: Globe,
    useCase: 'Ideal for startups, portfolios, and small business websites needing reliable online presence without infrastructure complexity.',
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
    popular: true,
    useCase: 'Perfect for growing applications, SaaS products, and businesses requiring dedicated resources with full control and scalability.',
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
    useCase: 'Built for data science teams, AI startups, and enterprises running machine learning models, deep learning, and big data analytics.',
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

export default function HostingPackages() {
  return (
    <div data-reveal-group="" className="grid gap-4 md:grid-cols-3 md:gap-y-0 lg:gap-x-5">
      {hostingPlans.map(({ title, cover, Icon, popular, useCase, features }) => (
        <article
          key={title}
          data-reveal=""
          className={`hosting-card group grid min-w-0 grid-rows-[auto_auto_1fr] overflow-hidden rounded-2xl border bg-white md:row-span-3 md:grid-rows-subgrid ${popular ? 'border-blue-500 ring-1 ring-blue-200' : 'border-slate-200'}`}
        >
          <div className="relative isolate flex min-h-44 flex-col justify-between gap-10 overflow-hidden bg-slate-900 p-4 sm:min-h-52 sm:p-5">
            <Image
              src={cover}
              alt=""
              fill
              sizes="(min-width: 1360px) 425px, (min-width: 768px) 33vw, 100vw"
              className="hosting-cover object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-slate-950/5" />
            <div aria-hidden="true" className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/20 motion-safe:transition-colors motion-safe:duration-300" />

            <div className="relative flex flex-wrap items-start justify-between gap-2">
              <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full border border-white/35 bg-slate-950/80 text-white">
                <Icon className="size-5" strokeWidth={1.7} />
              </span>
              {popular && <span className="rounded-full bg-blue-100 px-2.5 py-1 text-xs font-bold text-neutral-900">Most Popular</span>}
            </div>
            <h4 className="relative text-balance text-2xl font-bold leading-tight tracking-tight text-white">{title}</h4>
          </div>

          <p className="mx-4 border-b border-slate-200 py-4 text-sm leading-relaxed text-neutral-600 sm:mx-5">{useCase}</p>
          <ul className="space-y-2.5 p-4 text-sm leading-snug text-neutral-700 sm:p-5">
            {features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5">
                <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-blue-700" strokeWidth={2.3} />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
