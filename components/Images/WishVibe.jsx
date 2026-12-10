import Image from 'next/image';

export default function WishVibeLogo() {
  return (
    <div className="relative size-[4.5rem] overflow-hidden rounded-lg bg-black">
      <Image
        src="/images/wishvibe-logo.webp"
        alt="WishVibe Platforms logo"
        width={256}
        height={288}
        className="absolute left-1/2 top-1/2 h-[7.5rem] w-auto max-w-none -translate-x-1/2 -translate-y-1/2"
      />
    </div>
  );
}
