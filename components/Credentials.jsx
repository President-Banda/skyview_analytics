import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { certifications, otherCredentials, trainingCountryCount } from '@/lib/credentials';
import AlbertImage from './Images/Albert';
import Team from './Team';

function CredentialList({ title, items }) {
  return (
    <div>
      <h4 className="mb-3 font-bold text-slate-900">{title}</h4>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map(({ name, issuer, type }) => (
          <li key={name} className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-sm font-bold leading-snug text-slate-900">{name}</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">{issuer} · {type}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Credentials() {
  return (
    <section id="credentials" aria-labelledby="expertise-heading" className="site-section bg-slate-50">
      <div className="site-container">
        <h2 id="expertise-heading" className="section-heading section-header">Expertise You Can Trust</h2>

        <article data-reveal="" className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:grid-cols-[minmax(0,23rem)_minmax(0,1fr)]">
          <div className="relative aspect-[4/3] overflow-hidden bg-slate-800 sm:aspect-[16/9] md:aspect-auto md:min-h-[23rem]">
            <AlbertImage sizes="(min-width: 1024px) 368px, (min-width: 768px) 40vw, 100vw" />
          </div>
          <div className="flex flex-col justify-center p-5 sm:p-8 lg:p-10">
            <p className="mb-2 text-sm font-semibold text-blue-700">Founder, CEO and CTO</p>
            <h3 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">Albert Banda</h3>
            <p className="mt-3 max-w-xl text-pretty text-base leading-relaxed text-slate-600">
              Albert leads SkyView’s engineering work across cloud infrastructure, DevOps, and backend systems.
              He builds and runs platforms with automated deployments, monitoring, and recovery in mind. He also
              teaches cloud engineering as a Champion AWS Authorized Instructor.
            </p>

            <dl className="mt-5 grid grid-cols-2 gap-4 border-y border-slate-100 py-4 sm:mt-6 sm:max-w-lg">
              <div className="flex flex-col gap-1">
                <dt className="order-last text-sm leading-snug text-slate-600">AWS and Linux Foundation certifications</dt>
                <dd className="text-2xl font-extrabold leading-none text-slate-900">{certifications.length}</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="order-last text-sm leading-snug text-slate-600">Countries reached through AWS training</dt>
                <dd className="text-2xl font-extrabold leading-none text-slate-900">{trainingCountryCount}+</dd>
              </div>
            </dl>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
              <a href="#credential-list" className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-blue-600 px-3 text-sm font-semibold text-white hover:bg-blue-700">
                View credentials <ArrowDown aria-hidden="true" className="size-4" />
              </a>
              <div className="flex items-center gap-4">
                <a href="https://www.credly.com/users/albert-banda" className="inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-blue-700 hover:underline">
                  Credly <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
                <a href="https://www.linkedin.com/in/albertbanda-tech/" className="inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-blue-700 hover:underline">
                  LinkedIn <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              </div>
            </div>
          </div>
        </article>

        <Team />

        <div id="credential-list" className="mx-auto mt-12 max-w-6xl sm:mt-16">
          <h3 className="text-2xl font-extrabold tracking-tight text-slate-900">Albert’s credentials</h3>
          <p className="mb-6 mt-2 text-sm leading-relaxed text-slate-600">
            {certifications.length + otherCredentials.length} credentials earned across certifications, instructor recognition, and training.
          </p>
          <div className="space-y-6">
            <CredentialList title="AWS and Linux Foundation certifications" items={certifications} />
            <CredentialList title="Additional credentials" items={otherCredentials} />
          </div>
        </div>
      </div>
    </section>
  );
}
