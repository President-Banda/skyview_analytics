import Image from 'next/image';

export default function AlbertImage({ sizes }) {
  return (
    <Image
      src="/images/albert_headshot.jpg"
      alt="Albert Banda"
      fill
      sizes={sizes}
      className="object-cover object-top"
    />
  );
}
