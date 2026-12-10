import Image from 'next/image';

export default function ComfortImage() {
  return (
    <Image
      src="/images/comfort-kanene.webp"
      alt="Comfort Kanene"
      width={80}
      height={80}
      className="size-20 object-cover"
    />
  );
}
