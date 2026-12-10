import { ArrowRight } from 'lucide-react';
import { certifications, trainingCountryCount } from '@/lib/credentials';
import HomeImage from './Images/HomeImage';

const stats = [
  { value: certifications.length, label: 'AWS & Linux Foundation Certifications' },
  { value: `${trainingCountryCount}+`, label: 'Countries Reached Through AWS Training' },
  { value: 1, label: 'Client Certification' },
  { value: 2021, label: 'Founded in Lilongwe, Malawi' },
  { value: 'AWS', label: 'Champion Authorized Instructor' },
];

export default function Header() {
  return (
    <section id="hero" className="relative isolate overflow-hidden bg-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-32 -top-40 size-[600px] rounded-full bg-blue-100 opacity-60 blur-3xl" />
        <div className="absolute -left-24 bottom-0 size-[400px] rounded-full bg-indigo-100 opacity-40 blur-3xl" />
      </div>

      <div data-reveal="" className="site-container py-10 sm:py-12 lg:py-14">
        <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-12">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-blue-500" />
              <span className="text-xs font-bold uppercase tracking-wide text-blue-700">Based in Lilongwe, Malawi</span>
            </div>

            <h1 className="text-balance text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Professional technology services{' '}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">for your organisation</span>
            </h1>

            <p className="mt-5 max-w-prose text-pretty text-base leading-relaxed text-slate-600 sm:text-lg">
              SkyView Analytics Center provides cloud infrastructure, software development,
              technical training, and cybersecurity services for organisations in Malawi and internationally.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#service-paths" className="motion-link inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600">
                Explore Services <ArrowRight aria-hidden="true" className="motion-link-arrow size-4 shrink-0" />
              </a>
              <a href="#credentials" className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600">
                View Credentials
              </a>
            </div>
          </div>

          <div className="relative hidden w-full max-w-[29rem] justify-self-end md:block">
            <div aria-hidden="true" className="absolute inset-0 -z-[1] -mb-4 -ms-4 me-4 mt-4 rounded-2xl bg-gradient-to-tr from-blue-100 via-white/0 to-indigo-50 lg:-mb-6 lg:-ms-6 lg:me-6 lg:mt-6" />
            <HomeImage />
          </div>
        </div>
      </div>
    </section>
  );
}

export function HeroProof() {
  return (
    <section aria-label="SkyView experience and clients" className="bg-white">
      <div data-reveal="" className="site-container py-7 sm:py-9">
        <div className="grid grid-cols-2 gap-x-4 gap-y-5 border-b border-slate-100 pb-6 text-center sm:grid-cols-5 sm:pb-8">
          {stats.map(({ value, label }) => (
            <div key={label} className="last:col-span-2 sm:last:col-span-1">
              <p className={`text-2xl font-extrabold tabular-nums sm:text-3xl ${value === 'AWS' ? 'text-blue-600' : 'text-slate-900'}`}>
                {value}
              </p>
              <p className="mx-auto mt-1 max-w-40 text-balance text-xs leading-snug text-slate-600 sm:text-sm">{label}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">Trusted by</p>
          <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2">
            {['Zakudimba', 'Cropcare Malawi', 'WishVibe'].map((name) => (
              <span key={name} className="text-sm font-semibold text-slate-600">{name}</span>
            ))}
            <a href="#auxano-farm" className="text-sm font-semibold text-slate-600 underline underline-offset-4 hover:text-blue-700">Auxano Farm</a>
          </div>
        </div>
      </div>
    </section>
  );
}
