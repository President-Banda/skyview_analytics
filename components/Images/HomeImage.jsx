import Image from "next/image"

const HomeImage = () => {
  return (
    <div>
        <Image
        src="/images/image.jpeg" 
        alt=""
        width={550}
        height={600}
        sizes="(min-width: 1280px) 550px, (min-width: 768px) 48vw, 100vw"
        preload
        className="h-auto w-full rounded-lg"
        />
    </div>
  )
}

export default HomeImage
