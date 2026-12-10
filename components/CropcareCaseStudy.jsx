import { CheckCircle2, Server, Smartphone } from 'lucide-react';
import ChimwemweImage from './Images/Chimwemwe';

export default function CropcareCaseStudy() {
  return (
    <section id="cropcare-case-study" aria-labelledby="cropcare-heading" className="site-section bg-slate-50">
      <div className="site-container">
        <article data-reveal="" className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
          <div className="p-5 sm:p-8 lg:p-10">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-blue-700">Case study · Cropcare Malawi</p>
            <h2 id="cropcare-heading" className="section-heading">Taking a mobile app’s API live</h2>

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:mt-8 lg:gap-6">
              <div className="rounded-xl bg-slate-50 p-4 sm:p-5">
                <Smartphone aria-hidden="true" className="mb-3 size-5 text-blue-700" />
                <h3 className="text-base font-bold text-slate-900">What Cropcare needed</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Cropcare needed API-only hosting for its mobile app. Most of the hosting packages it found bundled cPanel and email.
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4 sm:p-5">
                <Server aria-hidden="true" className="mb-3 size-5 text-blue-700" />
                <h3 className="text-base font-bold text-slate-900">What SkyView delivered</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  SkyView provisioned a lightweight virtual private server (VPS), set up the backend and database, and automated the deployment.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center bg-slate-900 p-5 text-white sm:p-8 lg:p-10">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-200">
              <CheckCircle2 aria-hidden="true" className="size-4" />
              The outcome
            </h3>
            <p className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">Live in a few hours</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-200">
              Cropcare had a working API endpoint its mobile app could call.
            </p>

            <figure className="mt-5 border-t border-white/20 pt-5 sm:mt-6">
              <blockquote className="text-sm leading-relaxed text-slate-100">
                &ldquo;All I did was invite the team to the repo and they set it up for me in a few hours, fully functional.&rdquo;
              </blockquote>
              <figcaption className="mt-4 flex items-center gap-3 text-sm">
                <div aria-hidden="true" className="size-9 shrink-0 overflow-hidden rounded-full">
                  <ChimwemweImage />
                </div>
                <div>
                  <p className="font-bold">Chimwemwe Vinkhumbo</p>
                  <p className="text-slate-300">Mobile App Developer · Cropcare Malawi</p>
                </div>
              </figcaption>
            </figure>
          </div>
        </article>
      </div>
    </section>
  );
}
