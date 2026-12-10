import Dennis_Image    from './Images/Dennis'
import MosesAvatar     from './Images/Moses'
import Zakudimba_Logo  from './Images/Zakudimba'
import WishVibeLogo    from './Images/WishVibe'
import AuxanoSpotlight from './AuxanoSpotlight'
import CropcareCaseStudy from './CropcareCaseStudy'

const StarIcon = () => (
  <svg className="size-4 text-yellow-400 fill-yellow-400" viewBox="0 0 24 24">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
  </svg>
);

const testimonials = [
  {
    stars: 5,
    Logo: Zakudimba_Logo,
    quote: "Switched from my previous hosting provider and never faced any issues with speed, availability, nor resources. With assistance from the technical team, I never experienced an outage.",
    Avatar: Dennis_Image,
    name: "Dennis Makwakwa",
    role: "Software Developer · Zakudimba",
    rating: "4.6",
  },
  {
    stars: 5,
    Logo: WishVibeLogo,
    quote: "Honestly, the website SkyView built for us looks even more beautiful than the likes of Meta. The attention to detail, the animations, the speed: everything exceeded what I thought was possible in Malawi. Absolutely world-class service.",
    Avatar: MosesAvatar,
    name: "Moses Nyirenda",
    role: "Founder · WishVibe Platforms",
    rating: "5.0",
  },
];

export default function ClientWork() {
  return (
    <section id="client-stories" aria-labelledby="client-stories-heading" className="site-section border-y border-slate-200 bg-slate-50">
      <div className="site-container">
        <div data-reveal="" className="section-header">
          <h2 id="client-stories-heading" className="section-heading">Client Work &amp; Testimonials</h2>
        </div>

        <div className="space-y-6">
          <CropcareCaseStudy />
          <AuxanoSpotlight />
        </div>

        <h3 className="subsection-heading mb-5 mt-10 sm:mt-12">What Our Clients Say</h3>
        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map(({ stars, Logo, quote, Avatar, name, role, rating }) => (
            <div
              key={name}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-6 flex flex-col gap-5 hover:shadow-md transition-shadow"
            >
              <div className="flex gap-0.5">
                {[...Array(stars)].map((_, i) => <StarIcon key={i} />)}
              </div>

              <div className="flex h-[4.5rem] shrink-0 items-center">
                <Logo />
              </div>

              <blockquote className="text-slate-700 text-base leading-relaxed flex-1">
                &ldquo;{quote}&rdquo;
              </blockquote>

              <footer className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 sm:gap-3 pt-4 border-t border-gray-100">
                <div className="size-9 sm:size-12 rounded-full overflow-hidden">
                  <Avatar />
                </div>
                <div>
                  <p className="font-bold text-slate-900">{name}</p>
                  <p className="text-sm text-slate-500">{role}</p>
                </div>
                <div className="ms-auto text-right">
                  <p className="text-xl font-extrabold tabular-nums text-slate-900">{rating}</p>
                  <p className="text-xs text-slate-500">out of 5</p>
                </div>
              </footer>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
