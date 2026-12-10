import Image from 'next/image';

export default function ChinsisiImage() {
  return (
    <Image
      src="/images/chinsisi-mollen.webp"
      alt="Chinsisi Mollen"
      width={80}
      height={80}
      className="size-20 object-cover"
    />
  );
}
