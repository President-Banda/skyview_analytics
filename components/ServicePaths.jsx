import { ArrowRight, Cloud, Code2, GraduationCap, ShieldCheck } from 'lucide-react';
import { servicePaths, serviceQuoteHref } from '@/lib/services';

const serviceIcons = {
  'cloud-hosting': Cloud,
  development: Code2,
  training: GraduationCap,
  cybersecurity: ShieldCheck,
};

export default function ServicePaths() {
  return (
    <section id="service-paths" aria-labelledby="service-paths-heading" className="border-y border-blue-100 bg-slate-50 py-9 sm:py-12">
      <div className="site-container grid items-start gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)] lg:gap-12">
        <h2 id="service-paths-heading" data-reveal="" className="section-heading max-w-sm">What can we help you do?</h2>
        <ul data-reveal-group="" className="divide-y divide-slate-200 border-y border-slate-200">
          {servicePaths.map(({ id, label, title, description }) => {
            const Icon = serviceIcons[id];

            return (
              <li key={id} data-reveal="" className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-1 py-4 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center sm:gap-x-5">
                <Icon aria-hidden="true" className="mt-1 size-6 text-blue-700 sm:mt-0" strokeWidth={1.7} />
                <div>
                  <h3 className="text-xl font-extrabold leading-tight tracking-tight text-slate-900">
                    <a href={`#${id}`} data-section-magnet="" className="motion-link inline-flex items-center gap-2 rounded-sm hover:text-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600">
                      {title}
                      <ArrowRight aria-hidden="true" className="motion-link-arrow size-4 shrink-0 text-blue-700" />
                    </a>
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{description}</p>
                </div>
                <a href={serviceQuoteHref(id)} aria-label={`Get a quote for ${label}`} className="col-start-2 inline-flex min-h-9 w-fit items-center rounded-sm text-sm font-bold text-blue-800 underline decoration-blue-300 underline-offset-4 hover:decoration-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:col-start-auto">
                  Get a quote
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
