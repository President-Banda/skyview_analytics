import Image from 'next/image'

const Richard_Image = () => {
  return (
    <div>
        <Image
        src="/images/richard.png" 
        alt="Richard Malombe"
        width={80}
        height={80}
        className="size-20 object-cover"
        >

        </Image>
    </div>
  )
}

export default Richard_Image
