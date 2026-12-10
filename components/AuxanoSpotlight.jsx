import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

export default function AuxanoSpotlight() {
  return (
    <article id="auxano-farm" aria-labelledby="auxano-farm-heading" data-reveal="" className="project-spotlight grid items-center gap-6 overflow-hidden rounded-2xl bg-slate-900 p-5 text-white sm:p-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-10 lg:p-10">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-blue-200">Project spotlight</p>
        <h3 id="auxano-farm-heading" className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">Auxano Farm</h3>
        <p className="mt-3 max-w-md text-pretty text-base leading-relaxed text-neutral-200">
          SkyView built an online storefront where Auxano Farm customers can browse fresh produce and poultry and place orders.
        </p>
        <a href="https://auxanofarm.online/" className="motion-link mt-4 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-blue-200 underline decoration-blue-200/60 underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-200">
          Visit Auxano Farm <ArrowUpRight aria-hidden="true" className="motion-link-arrow size-4 shrink-0" />
        </a>
      </div>

      <div className="rounded-xl border border-white/20 bg-white/10 p-1.5 sm:p-2">
        <div className="aspect-[800/526] overflow-hidden rounded-lg bg-slate-200">
          <Image
            src="/images/auxano-farm.webp"
            alt="Auxano Farm’s homepage with a link to shop for farm products"
            width={800}
            height={526}
            sizes="(min-width: 1360px) 690px, (min-width: 768px) 54vw, 100vw"
            className="project-spotlight-image h-auto w-full"
          />
        </div>
      </div>
    </article>
  );
}
