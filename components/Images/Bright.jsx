import Image from 'next/image';

export default function BrightImage() {
  return (
    <div className="relative size-full overflow-hidden">
      <Image
        src="/images/bright-ngongonda.webp"
        alt="Bright Ngongonda"
        width={640}
        height={638}
        sizes="147px"
        className="absolute -left-[43%] -top-[23%] h-auto w-[184%] max-w-none"
      />
    </div>
  );
}
