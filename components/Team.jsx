import RichardImage from './Images/Richard';
import BrightImage from './Images/Bright';
import ChinsisiImage from './Images/Chinsisi';
import ComfortImage from './Images/Comfort';
import SocialLink from './SocialLink';

const members = [
  {
    Image: RichardImage,
    name: 'Richard Malombe',
    role: 'Marketing & Branding',
    bio: 'Leads brand strategy, digital campaigns, and client communications.',
  },
  {
    Image: ComfortImage,
    name: 'Comfort Kanene',
    role: 'Marketing & Branding',
    bio: 'Develops the brand and shapes creative strategy for client engagement.',
    linkedin: 'https://www.linkedin.com/in/comfort-kanene-650185269/',
  },
  {
    Image: BrightImage,
    name: 'Bright Ngongonda',
    role: 'Operations Manager',
    bio: 'Oversees daily operations, service delivery, and client support.',
    linkedin: 'https://www.linkedin.com/in/bright-ngongonda/',
  },
  {
    Image: ChinsisiImage,
    name: 'Chinsisi Mollen',
    role: 'Finance Administrator',
    bio: 'Manages finances, billing, and business administration.',
  },
];

export default function Team() {
  return (
    <section id="team" data-reveal="" aria-labelledby="team-heading" className="mx-auto mt-10 max-w-6xl sm:mt-12">
      <h3 id="team-heading" className="mb-5 text-2xl font-extrabold tracking-tight text-slate-900">Meet the Team</h3>
      <div className="grid gap-3 min-[360px]:grid-cols-2 lg:grid-cols-4 lg:gap-4">
        {members.map(({ Image, name, role, bio, linkedin }) => (
          <article key={name} className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-4 text-center lg:p-5">
            <div className="mb-3 size-20 overflow-hidden rounded-full bg-slate-50">
              <Image />
            </div>
            <h4 className="font-bold text-slate-900">{name}</h4>
            <p className="mt-1 text-xs font-semibold text-blue-700">{role}</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{bio}</p>
            <div className="mt-auto flex flex-wrap justify-center gap-2 pt-3">
              <SocialLink platform="linkedin" owner={name} href={linkedin} />
              {!linkedin && <SocialLink platform="twitter" owner={name} />}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
