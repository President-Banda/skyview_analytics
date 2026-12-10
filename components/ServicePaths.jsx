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
      <div data-reveal="" className="site-container">
        <h2 id="service-paths-heading" className="section-heading mb-5 sm:mb-7">What can we help you do?</h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {servicePaths.map(({ id, label, title, description, detailsLabel }) => {
            const Icon = serviceIcons[id];

            return (
              <article key={id} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-blue-300">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                    <Icon aria-hidden="true" size={20} strokeWidth={1.8} />
                  </span>
                  <p className="text-xs font-bold uppercase tracking-wide text-blue-800">{label}</p>
                </div>
                <h3 className="text-pretty text-xl font-extrabold leading-tight tracking-tight text-slate-900">{title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{description}</p>
                <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-slate-100 pt-3">
                  <a href={`#${id}`} className="motion-link inline-flex min-h-9 items-center gap-1.5 rounded-sm text-sm font-semibold text-blue-700 hover:underline">
                    {detailsLabel}
                    <ArrowRight aria-hidden="true" className="motion-link-arrow size-3.5 shrink-0" />
                  </a>
                  <a href={serviceQuoteHref(id)} aria-label={`Get a quote for ${label}`} className="ml-auto inline-flex min-h-9 items-center rounded-md bg-slate-100 px-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-blue-100 hover:text-blue-800">
                    Get a quote
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
