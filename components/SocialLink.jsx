import { Facebook, Instagram, Twitter } from 'lucide-react';

function LinkedInIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.451 20.451h-3.554v-5.569c0-1.328-.027-3.037-1.849-3.037-1.851 0-2.135 1.445-2.135 2.939v5.667H9.359V9h3.414v1.561h.049c.476-.9 1.637-1.849 3.369-1.849 3.601 0 4.267 2.37 4.267 5.455v6.284zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.114 20.451H3.56V9h3.554v11.451zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.226.792 24 1.771 24h20.451C23.2 24 24 23.226 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
    </svg>
  );
}

function TikTokIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.9 2.9 0 1 1-2-2.76V9.4a6.34 6.34 0 1 0 5.45 6.27V8.74a8.24 8.24 0 0 0 4.82 1.55V6.84c-.36 0-.71-.05-1.05-.15Z" />
    </svg>
  );
}

const platforms = {
  linkedin: { Icon: LinkedInIcon, name: 'LinkedIn', colour: 'text-blue-700 hover:bg-blue-100' },
  twitter: { Icon: Twitter, name: 'Twitter', colour: 'text-sky-700 hover:bg-sky-100' },
  credly: { name: 'Credly', colour: 'text-orange-700 hover:bg-orange-100' },
  instagram: { Icon: Instagram, name: 'Instagram', colour: 'text-pink-700 hover:bg-pink-100' },
  tiktok: { Icon: TikTokIcon, name: 'TikTok', colour: 'text-slate-900 hover:bg-slate-200' },
  facebook: { Icon: Facebook, name: 'Facebook', colour: 'text-blue-700 hover:bg-blue-100' },
};

export default function SocialLink({ platform, owner, href, newTab }) {
  const { Icon, name, colour } = platforms[platform];
  const label = `${owner} on ${name}`;
  const buttonClass = `inline-flex h-11 shrink-0 items-center justify-center rounded-lg bg-slate-100 ${Icon ? 'w-11' : 'px-3'}`;
  const mark = Icon
    ? <Icon aria-hidden="true" className="size-5" />
    : <span aria-hidden="true" className="text-base font-extrabold tracking-tight">{name}</span>;

  if (!href) {
    const placeholderLabel = `${label} (profile link pending)`;
    return (
      <span role="link" aria-disabled="true" aria-label={placeholderLabel} title={placeholderLabel} className={`${buttonClass} cursor-default text-slate-500`}>
        {mark}
      </span>
    );
  }

  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      target={newTab ? '_blank' : undefined}
      rel={newTab ? 'noopener noreferrer' : undefined}
      className={`${buttonClass} ${colour} transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600`}
    >
      {mark}
    </a>
  );
}
