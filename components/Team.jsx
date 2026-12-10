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
    <section id="team" data-reveal="" aria-labelledby="team-heading" className="subsection-divider">
      <h3 id="team-heading" className="subsection-heading mb-5">Meet the Team</h3>
      <ul className="grid border-b border-slate-200 md:grid-cols-2 md:gap-x-8 lg:gap-x-12">
        {members.map(({ Image, name, role, bio, linkedin }) => (
          <li key={name} className="flex items-start gap-4 border-t border-slate-200 py-5 lg:gap-5">
            <div className="size-20 shrink-0 overflow-hidden rounded-full bg-slate-100">
              <Image />
            </div>
            <div className="min-w-0">
              <h4 className="text-lg font-bold leading-tight text-neutral-900">{name}</h4>
              <p className="mt-1 text-sm font-semibold text-neutral-700">{role}</p>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{bio}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <SocialLink platform="linkedin" owner={name} href={linkedin} />
                {!linkedin && <SocialLink platform="twitter" owner={name} />}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
