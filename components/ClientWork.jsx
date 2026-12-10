import { Star } from 'lucide-react';
import Dennis_Image    from './Images/Dennis'
import MosesAvatar     from './Images/Moses'
import Zakudimba_Logo  from './Images/Zakudimba'
import WishVibeLogo    from './Images/WishVibe'
import AuxanoSpotlight from './AuxanoSpotlight'
import CropcareCaseStudy from './CropcareCaseStudy'

const testimonials = [
  {
    Logo: Zakudimba_Logo,
    quote: "Switched from my previous hosting provider and never faced any issues with speed, availability, nor resources. With assistance from the technical team, I never experienced an outage.",
    Avatar: Dennis_Image,
    name: "Dennis Makwakwa",
    role: "Software Developer · Zakudimba",
    rating: "4.6",
  },
  {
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
        <div className="grid divide-y divide-slate-300 border-y border-slate-300 md:grid-cols-2 md:divide-x md:divide-y-0">
          {testimonials.map(({ Logo, quote, Avatar, name, role, rating }) => (
            <figure
              key={name}
              className="flex min-w-0 flex-col gap-4 py-5 sm:py-6 md:px-7 md:first:pl-0 md:last:pr-0 lg:gap-5 lg:px-10"
            >
              <div className="flex items-center justify-between gap-3">
                <Logo />
                <p className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold tabular-nums text-neutral-800">
                  <Star aria-hidden="true" className="size-4 fill-blue-400 text-blue-700" />
                  {rating} <span className="font-normal text-neutral-500">out of 5</span>
                </p>
              </div>

              <blockquote className="flex-1 text-pretty text-lg font-medium leading-relaxed text-neutral-800">
                <p>&ldquo;{quote}&rdquo;</p>
              </blockquote>

              <figcaption className="flex items-center gap-3">
                <div className="size-9 sm:size-12 rounded-full overflow-hidden">
                  <Avatar />
                </div>
                <div>
                  <p className="font-bold text-neutral-900">{name}</p>
                  <p className="text-sm text-neutral-500">{role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

      </div>
    </section>
  );
}
