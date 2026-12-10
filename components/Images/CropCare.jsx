import Image from "next/image"

const CropCare = () => {
  return (
     <div>
        <Image
        src="/images/dark_green.png" 
        alt="Cropcare Malawi"
        width={120}
        height={100}
        className="h-auto w-auto max-h-24 max-w-28 rounded-lg object-contain"
        >

        </Image>
    </div>
  )
}

export default CropCare
