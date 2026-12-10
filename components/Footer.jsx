"use client";
import { useEffect, useRef, useState } from 'react';
import Footer_Image from './Images/Foooter'
import SocialLink from './SocialLink';
import { servicePaths, serviceQuoteHref } from '@/lib/services';

const FORM_ENDPOINT = 'https://formsubmit.co/info@skyviewanalytics.dev';
const AJAX_ENDPOINT = 'https://formsubmit.co/ajax/info@skyviewanalytics.dev';

const companySocialLinks = [
  { platform: 'linkedin', href: 'https://www.linkedin.com/company/skyview-analytics-center/' },
  { platform: 'instagram', href: 'https://www.instagram.com/skyview_analytics_centre?igsh=cmw4ZTJ3YW9sOGNi' },
  { platform: 'tiktok', href: 'https://www.tiktok.com/@skyview.analytics7' },
  { platform: 'facebook', href: 'https://www.facebook.com/profile.php?id=61596480033932' },
];

const Footer = () => {
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [service, setService] = useState('');
  const sending = useRef(false);

  useEffect(() => {
    function syncQuoteSelection() {
      const { hash } = window.location;
      const selected = servicePaths.find(({ id }) => serviceQuoteHref(id) === hash);
      if (!selected && hash !== '#quote') return;

      setService(selected?.id ?? '');
      setStatus((current) => current === 'success' ? 'idle' : current);
    }

    syncQuoteSelection();
    window.addEventListener('hashchange', syncQuoteSelection);
    return () => window.removeEventListener('hashchange', syncQuoteSelection);
  }, []);

  function handleServiceChange(event) {
    const value = event.target.value;
    setService(value);
    if (window.location.hash.startsWith('#quote')) {
      window.history.replaceState(window.history.state, '', value ? serviceQuoteHref(value) : '#quote');
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (sending.current) return;

    const form = event.currentTarget;
    const fd = new FormData(form);
    const message = fd.get('message').trim();
    if (!message) {
      form.elements.message.setCustomValidity('Please describe your project.');
      form.elements.message.reportValidity();
      return;
    }

    sending.current = true;
    setStatus('sending');
    const selected = servicePaths.find(({ id }) => id === fd.get('service'));
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch(AJAX_ENDPOINT, {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name:     fd.get('name').trim(),
          email:    fd.get('email').trim(),
          phone:    fd.get('phone').trim(),
          ...(selected ? { service: selected.label } : {}),
          message,
          _subject: 'New SkyView Analytics enquiry',
          _captcha: 'false',
        }),
      });

      if (!response.ok) throw new Error('Quote submission failed');
      const { success } = await response.json();
      if (success !== true && success !== 'true') throw new Error('Quote submission was not accepted');

      form.reset();
      setService('');
      setStatus('success');
      if (window.location.hash.startsWith('#quote-')) {
        window.history.replaceState(window.history.state, '', '#quote');
      }
    } catch {
      setStatus('error');
    } finally {
      clearTimeout(timeout);
      sending.current = false;
    }
  }

  return (
    <div className="bg-white" id="contact">

      {/* ── Contact section ────────────────────────────────────────────── */}
      <div className="site-container site-section">

        <div data-reveal=""
          className="section-header"
        >
          <h2 className="section-heading">Contact &amp; Quotes</h2>
          <p className="section-intro">
            Have a project in mind or need a tailored solution? We&apos;d love to hear from you.
          </p>
        </div>

        <section className="bg-slate-50 rounded-2xl">
          <div className="p-4 sm:p-8 lg:p-12">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-5 xl:gap-12">

              {/* Contact info */}
              <div
                className="lg:col-span-2 lg:py-6"
              >
                <p className="max-w-xl text-base font-medium text-neutral-700 leading-relaxed">
                  Have a specific requirement or need a more tailored solution? Reach out and we&apos;ll
                  respond promptly with expert guidance.
                </p>

                <div className="mt-8 space-y-3">
                  <div>
                    <a href="tel:+265887053883"
                      className="text-2xl font-bold text-blue-600 hover:text-blue-700 transition-colors">
                      +265 887 053 883
                    </a>
                  </div>
                  <div>
                    <a href="mailto:info@skyviewanalytics.dev"
                      className="inline-flex items-center gap-2 group">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-50 border border-blue-200 text-[10px] font-bold uppercase tracking-wide text-blue-600 group-hover:bg-blue-100 transition-colors">
                        <svg className="size-3" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                        </svg>
                        e-mail
                      </span>
                      <span className="text-sm text-neutral-600 group-hover:text-blue-600 transition-colors">Albert Banda</span>
                    </a>
                  </div>
                  <div>
                    <a
                      href="https://wa.me/265887053883"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <svg className="size-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                      </svg>
                      Chat on WhatsApp
                    </a>
                  </div>
                  <address className="not-italic text-sm text-neutral-500">
                    Area 47, Lilongwe, Malawi
                  </address>
                </div>

                <ul className="mt-8 flex flex-wrap gap-2">
                  {companySocialLinks.map(({ platform, href }) => (
                    <li key={platform}>
                      <SocialLink platform={platform} owner="SkyView Analytics Center" href={href} newTab />
                    </li>
                  ))}
                  <li>
                    <SocialLink platform="linkedin" owner="Albert Banda" href="https://www.linkedin.com/in/albertbanda-tech/" newTab />
                  </li>
                </ul>
              </div>

              {/* Contact form */}
              <div
                id="quote"
                className="relative min-w-0 rounded-xl bg-white p-4 sm:p-6 lg:p-8 shadow-sm border border-slate-100 lg:col-span-3"
              >
                {servicePaths.map(({ id }) => (
                  <span key={id} id={`quote-${id}`} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 size-px" />
                ))}
                {status === 'success' ? (
                  <div
                    role="status"
                    className="flex flex-col items-center justify-center h-full min-h-[280px] text-center gap-4"
                  >
                    <div
                      className="size-16 rounded-full bg-blue-100 flex items-center justify-center"
                    >
                      <svg className="size-8 text-blue-600" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-neutral-900">Message Sent!</h3>
                    <p className="text-neutral-500 text-sm max-w-xs">
                      Thanks for reaching out. We&apos;ll be in touch shortly at the email you provided.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="mt-2 text-sm text-blue-600 font-semibold hover:underline"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form
                    action={FORM_ENDPOINT}
                    method="post"
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    {status === 'error' && (
                      <div role="alert" className="rounded-lg border border-slate-300 bg-slate-100 p-3 text-sm font-medium text-neutral-900">
                        We couldn&apos;t confirm delivery. Your details are still here. Try again or email{' '}
                        <a href="mailto:info@skyviewanalytics.dev" className="font-semibold underline">
                          info@skyviewanalytics.dev
                        </a>
                      </div>
                    )}

                    <h3 className="text-xl font-bold tracking-tight text-neutral-900">Request a quote</h3>
                    <div>
                      <label htmlFor="quote-service" className="mb-1.5 block text-sm font-semibold text-neutral-700">Service</label>
                      <select
                        id="quote-service" name="service" value={service} onChange={handleServiceChange}
                        className="w-full rounded-lg border border-slate-200 bg-white p-3 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-blue-300"
                      >
                        <option value="">General enquiry</option>
                        {servicePaths.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-neutral-700" htmlFor="name">Full name</label>
                      <input
                        name="name" id="name" type="text" autoComplete="name" pattern={'.*\\S.*'} required
                        className="w-full rounded-lg border border-slate-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 transition-shadow"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-sm font-semibold text-neutral-700" htmlFor="email">Email address</label>
                        <input
                          name="email" id="email" type="email" autoComplete="email" required
                          className="w-full rounded-lg border border-slate-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 transition-shadow"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-sm font-semibold text-neutral-700" htmlFor="phone">Phone (optional)</label>
                        <input
                          name="phone" id="phone" type="tel" autoComplete="tel"
                          className="w-full rounded-lg border border-slate-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 transition-shadow"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-neutral-700" htmlFor="message">Project details</label>
                      <textarea
                        name="message" id="message" rows="4" required
                        onInput={(event) => event.currentTarget.setCustomValidity('')}
                        className="w-full resize-y rounded-lg border border-slate-200 p-3 text-sm transition-shadow focus:outline-none focus:ring-2 focus:ring-blue-300"
                      />
                    </div>

                    <div>
                      <button
                        type="submit"
                        disabled={status === 'sending'}
                        className="inline-flex items-center gap-2 px-8 py-3 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
                      >
                        {status === 'sending' ? (
                          <>
                            <svg className="size-4 motion-safe:animate-spin" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                            </svg>
                            Sending…
                          </>
                        ) : (
                          'Send Enquiry'
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>

            </div>
          </div>
        </section>
      </div>

      {/* ── Footer strip ───────────────────────────────────────────────── */}
      <footer className="border-t border-slate-100">
        <div className="site-container py-10">
          <div className="grid gap-8 lg:grid-cols-5 items-start">

            <div className="relative h-36 sm:h-48 lg:col-span-2 lg:h-full lg:min-h-36">
              <Footer_Image />
            </div>

            <div className="lg:col-span-3">
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-neutral-600 mb-1">Call us</p>
                  <a href="tel:+265887053883"
                    className="block text-xl font-bold text-neutral-900 hover:text-blue-600 transition-colors">
                    +265 887 053 883
                  </a>
                  <a href="mailto:info@skyviewanalytics.dev"
                    className="inline-flex items-center gap-2 mt-1 group">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-50 border border-blue-200 text-[10px] font-bold uppercase tracking-wide text-blue-600 group-hover:bg-blue-100 transition-colors">
                      <svg className="size-3" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                      </svg>
                      e-mail
                    </span>
                    <span className="text-xs text-neutral-500 group-hover:text-blue-600 transition-colors">Albert Banda</span>
                  </a>
                  <ul className="mt-3 space-y-1 text-sm text-neutral-500">
                    <li>Mon – Fri: 8 am – 5 pm</li>
                    <li>Sat – Sun: 9 am – 3 pm</li>
                  </ul>
                </div>

                <div>
                  <p className="font-semibold text-neutral-900 mb-4">Services</p>
                  <ul className="space-y-2 text-sm">
                    {servicePaths.map(({ id, label }) => (
                      <li key={id}>
                        <a href={`#${id}`} className="text-neutral-500 hover:text-blue-600 transition-colors">{label}</a>
                      </li>
                    ))}
                    <li><a href="#professional-services" className="text-neutral-500 hover:text-blue-600 transition-colors">Other professional services</a></li>
                  </ul>
                </div>

                <div>
                  <p className="font-semibold text-neutral-900 mb-4">Company</p>
                  <ul className="space-y-2 text-sm">
                    {[
                      { label: "About SkyView", href: "#hero" },
                      { label: "Cropcare case study", href: "#cropcare-case-study" },
                      { label: "Expertise", href: "#credentials" },
                      { label: "Our Team", href: "#team" },
                    ].map(item => (
                      <li key={item.label}>
                        <a href={item.href} className="text-neutral-500 hover:text-blue-600 transition-colors">
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {companySocialLinks.map(({ platform, href }) => (
                      <li key={platform}>
                        <SocialLink platform={platform} owner="SkyView Analytics Center" href={href} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 border-t border-slate-100 pt-6">
                <p className="text-xs text-neutral-500">
                  &copy; {new Date().getFullYear()} SkyView Analytics Center. All rights reserved.
                </p>
              </div>
            </div>

          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
