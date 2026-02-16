import React from 'react'
import GoogleImage from '../../../public/google.png'
import offerImage from '../../../public/offer.png'
import Image from 'next/image'


const Header = () => {
  return (
  <div className="flex items-center justify-between 
                w-11/12 sm:w-10/12 mx-auto mt-5 gap-3">

  {/* Google Image */}
  <Image
    src={GoogleImage}
    alt="google-image"
    width={250}
    height={300}
    className="object-cover w-20 sm:w-63"
  />

  {/* Offer Image */}
  <Image
    src={offerImage}
    alt="Valentine-offer-text"
    width={250}
    height={300}
    className="object-cover w-20 sm:w-63"
  />

  {/* Button */}
  <div className="border border-[#40C351] 
                  flex gap-2 items-center justify-center
                  rounded-lg py-1.5 px-2 sm:py-2 sm:px-3.5
                  bg-[#40C35126] cursor-pointer">

    <Image
      src="/Whatsapp.png"
      alt="image"
      width={20}
      height={20}
      className="object-cover w-4 sm:w-6 h-auto"
    />

    <h2 className="text-xs sm:text-base font-medium text-[#11A925] whitespace-nowrap">
      Contact Sales
    </h2>
  </div>

</div>

  )
}

export default Header