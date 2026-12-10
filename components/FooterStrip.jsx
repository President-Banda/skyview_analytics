import { servicePaths } from '@/lib/services';
import SocialLink from './SocialLink';

const companyLinks = [
  { label: 'About SkyView', href: '#hero' },
  { label: 'Cropcare case study', href: '#cropcare-case-study' },
  { label: 'Expertise', href: '#credentials' },
  { label: 'Our Team', href: '#team' },
  { label: 'Affiliates', href: '#affiliates' },
];

const footerLink = 'rounded-sm text-blue-100 hover:text-white hover:underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300';

export default function FooterStrip({ socialLinks }) {
  return (
    <footer className="overflow-hidden rounded-2xl bg-gradient-to-br from-blue-900 via-slate-900 to-slate-950 text-white" aria-label="Site footer">
      <div className="border-b border-white/15">
        <div className="grid grid-cols-2 gap-x-5 gap-y-6 pb-7 sm:px-3 lg:grid-cols-[minmax(16rem,1.35fr)_minmax(0,1fr)_minmax(0,0.9fr)_minmax(14rem,1fr)] lg:gap-y-0 lg:px-8 lg:pb-0">
          <div className="relative isolate col-span-2 overflow-hidden bg-[radial-gradient(ellipse_at_bottom_right,_rgb(var(--brand-blue)/0.24),_transparent_74%)] px-3 py-7 lg:col-span-1 lg:py-10 lg:pl-0">
            <a href="#hero" aria-label="SkyView Analytics Center home" className="inline-flex items-center gap-3 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300">
              <svg aria-hidden="true" viewBox="872 743 256 243" className="size-10 shrink-0 fill-current text-blue-300 sm:size-12">
                <defs>
                  <g id="footer-skyview-mark">
                    <polygon points="973.64 957.48 945.49 984.23 873.22 984.23 873.22 898.86 892.62 880.43 914.22 900.97 902.97 911.64 902.98 954.48 933.6 954.48 952.05 936.95 973.64 957.48" />
                    <polygon points="1112.92 904.66 1112.92 984.24 1077.78 984.24 1034.59 984.23 1034.57 984.23 1006.43 957.49 1028.01 936.97 1046.45 954.49 1083.16 954.49 1083.16 917.43 1065.85 900.99 1087.44 880.46 1112.92 904.66" />
                    <polygon points="1126.78 819.99 1125.96 869.59 1096.85 840.49 1083.78 853.35 1083.44 853.69 1076.54 860.24 1071.36 865.18 1049.76 885.7 1011.91 921.66 1011.9 921.64 990.27 942.14 990.03 941.92 968.42 921.38 945.1 899.23 930.57 885.43 908.97 864.92 902.97 859.22 896.94 853.49 873.22 830.95 873.22 744.55 944.38 744.55 975.7 774.3 990.03 787.91 1004.35 774.3 1014.66 764.51 1006.07 757.1 1054.87 744.01 1044.2 789.95 1037.32 784.03 1011.63 808.43 990.02 828.95 968.42 808.43 932.49 774.3 902.97 774.3 902.97 818.18 930.57 844.38 952.17 864.91 990.02 900.86 990.38 901.21 1025.17 868.14 1049.75 844.64 1075.7 819.33 1101.24 794.45 1122.26 815.47 1126.78 819.99" />
                  </g>
                </defs>
                <use href="#footer-skyview-mark" />
              </svg>
              <span>
                <span className="block text-3xl font-bold leading-none tracking-tight sm:text-4xl">SkyView</span>
                <span className="mt-1 block text-xs font-semibold uppercase tracking-widest">Analytics Center</span>
              </span>
            </a>
            <p className="mt-3 text-sm text-blue-100">Lilongwe, Malawi</p>
            <svg aria-hidden="true" viewBox="872 743 256 243" className="pointer-events-none absolute -bottom-28 -right-12 -z-10 w-72 -rotate-[9deg] fill-none stroke-current text-blue-400/35 lg:-bottom-32 lg:w-80" strokeWidth={1.2}>
              <use href="#footer-skyview-mark" />
            </svg>
          </div>

          <nav aria-labelledby="footer-services-heading" className="min-w-0 px-3 lg:px-0 lg:py-9">
            <h2 id="footer-services-heading" className="mb-3 text-sm font-bold">Services</h2>
            <ul className="space-y-2 text-sm">
              {servicePaths.map(({ id, label }) => (
                <li key={id}><a href={`#${id}`} className={footerLink}>{label}</a></li>
              ))}
              <li><a href="#professional-services" className={footerLink}>Other professional services</a></li>
            </ul>
          </nav>

          <nav aria-labelledby="footer-company-heading" className="min-w-0 px-3 lg:px-0 lg:py-9">
            <h2 id="footer-company-heading" className="mb-3 text-sm font-bold">Company</h2>
            <ul className="space-y-2 text-sm">
              {companyLinks.map(({ label, href }) => (
                <li key={href}><a href={href} className={footerLink}>{label}</a></li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 min-w-0 px-3 lg:col-span-1 lg:px-0 lg:py-9">
            <h2 className="mb-3 text-sm font-bold">Contact</h2>
            <address className="flex flex-col items-start gap-1.5 text-sm not-italic">
              <a href="tel:+265887053883" className={`${footerLink} text-base font-semibold !text-white`}>+265 887 053 883</a>
              <a href="mailto:info@skyviewanalytics.dev" className={footerLink}>info@skyviewanalytics.dev</a>
            </address>
            <p className="mt-3 text-sm leading-relaxed text-blue-100">
              Mon – Fri: 8 am – 5 pm<br />Sat – Sun: 9 am – 3 pm
            </p>
          </div>
        </div>
      </div>

      <div id="footer-meta" className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-3 py-3 sm:px-6 lg:px-8">
        <p className="min-w-28 flex-1 text-xs text-blue-100">&copy; {new Date().getFullYear()} SkyView Analytics Center</p>
        <ul aria-label="SkyView social media" className="flex flex-wrap gap-1.5 sm:gap-2">
          {socialLinks.map(({ platform, href }) => (
            <li key={platform}><SocialLink platform={platform} owner="SkyView Analytics Center" href={href} onDark /></li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
