import { ChevronDown } from 'lucide-react';
import Image from 'next/image';
import { certifications, otherCredentials, trainingCountryCount } from '@/lib/credentials';
import CultureCarousel from './CultureCarousel';
import CultureTrace from './CultureTrace';
import CredentialStack from './CredentialStack';
import AlbertImage from './Images/Albert';
import Team from './Team';
import SocialLink from './SocialLink';

const founderCredentials = [...certifications, ...otherCredentials];

function CredentialList({ title, items }) {
  return (
    <div>
      <h4 className="mb-3 font-bold text-neutral-900">{title}</h4>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map(({ name, issuer, type, badge }) => (
          <li key={name} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
            {badge && <Image src={badge.image} alt="" width={56} height={56} unoptimized className="size-12 shrink-0 object-contain sm:size-14" />}
            <div className="min-w-0">
              <p className="text-sm font-bold leading-snug text-neutral-900">
                {badge ? (
                  <a href={badge.url} className="rounded-sm text-blue-800 underline decoration-blue-300 underline-offset-2 hover:decoration-current focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
                    {name}
                  </a>
                ) : name}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-600">{issuer} · {type}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Credentials() {
  return (
    <section id="credentials" aria-labelledby="expertise-heading" className="site-section bg-white">
      <div className="site-container">
        <div data-reveal="" className="section-header">
          <h2 id="expertise-heading" className="section-heading">Expertise You Can Trust</h2>
          <p className="section-intro">
            At SkyView, engineering and continuous learning go together. We make time to practise, teach, and share what works.
          </p>
        </div>

        <CultureTrace>
          <CultureCarousel />

          <section id="founder-spotlight" className="subsection-divider" aria-labelledby="founder-heading">
            <h3 id="founder-heading" className="subsection-heading mb-5">Founder Spotlight</h3>
            <article data-reveal="" className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="grid sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.18fr)_minmax(0,1.1fr)]">
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-800 sm:aspect-auto sm:min-h-[21rem]">
                  <AlbertImage sizes="(min-width: 1360px) 345px, (min-width: 1024px) 27vw, (min-width: 640px) 44vw, 100vw" />
                </div>
                <div className="flex min-w-0 flex-col justify-center p-5 sm:p-7 xl:p-8">
                  <p className="mb-2 text-sm font-semibold text-neutral-700">Founder, CEO and CTO</p>
                  <h4 className="text-3xl font-bold leading-tight tracking-tight text-neutral-900 sm:text-4xl">Albert Banda</h4>
                  <p className="mt-3 max-w-xl text-pretty text-base leading-relaxed text-neutral-600">
                    Albert leads SkyView’s engineering work across cloud infrastructure, DevOps, and backend systems.
                    He builds and runs platforms with automated deployments, monitoring, and recovery in mind. He also
                    teaches cloud engineering as a Champion AWS Authorized Instructor.
                  </p>

                  <dl className="mt-5 grid max-w-lg grid-cols-2 gap-4 border-y border-slate-100 py-4">
                    <div className="flex flex-col gap-1">
                      <dt className="order-last text-sm leading-snug text-neutral-600">AWS and Linux Foundation certifications</dt>
                      <dd className="text-2xl font-bold leading-none text-neutral-900">{certifications.length}</dd>
                    </div>
                    <div className="flex flex-col gap-1">
                      <dt className="order-last text-sm leading-snug text-neutral-600">Countries reached through AWS training</dt>
                      <dd className="text-2xl font-bold leading-none text-neutral-900">{trainingCountryCount}+</dd>
                    </div>
                  </dl>

                  <div className="mt-5 flex items-center gap-2">
                    <SocialLink platform="credly" owner="Albert Banda" href="https://www.credly.com/users/albert-banda" />
                    <SocialLink platform="linkedin" owner="Albert Banda" href="https://www.linkedin.com/in/albertbanda-tech/" />
                  </div>
                </div>
                <CredentialStack credentials={founderCredentials} />
              </div>

              <details id="credential-list" className="group border-t border-slate-200 bg-slate-50">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-2 px-5 py-3 text-sm font-bold text-neutral-900 hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-600 sm:px-8 [&::-webkit-details-marker]:hidden">
                  View the full credential list
                  <ChevronDown aria-hidden="true" className="size-4 shrink-0 motion-safe:transition-transform group-open:rotate-180" />
                </summary>
                <div className="space-y-5 px-5 pb-5 sm:px-8 sm:pb-8">
                  <p className="text-sm text-neutral-600">
                    {founderCredentials.length} credentials across certifications, instructor recognition, and training.
                  </p>
                  <CredentialList title="AWS and Linux Foundation certifications" items={certifications} />
                  <CredentialList title="Additional credentials" items={otherCredentials} />
                </div>
              </details>
            </article>
          </section>

          <Team />
        </CultureTrace>
      </div>
    </section>
  );
}
