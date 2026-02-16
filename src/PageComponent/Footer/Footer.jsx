import Image from 'next/image'
import React from 'react'

const Footer = () => {
  return (
    <div className="relative bg-[linear-gradient(90deg,#0234F8,#011F92)] mx-5 rounded-xl py-9 mb-5 px-5 flex flex-col gap-10 overflow-hidden ">

  {/* Top Section */}
  <div className="flex sm:flex-row flex-col gap-y-7 justify-between w-11/12 mx-auto relative z-10">
    <div className="w-fit h-8">
      <Image
        src="/footerlogo.png"
        alt="footer-logo"
        width={800}
        height={200}
        className="object-cover w-full h-full"
      />
    </div>
    <div className="text-base font-medium text-[#DDDDDD]">
      <p>Nepal</p>
      <p>Call us : +977 986-160-1174</p>
      <p>Kupondole, Lalitpur, Nepal</p>
      <p>support@nestsms.com</p>
    </div>
  </div>

  {/* Nest Nepali Image for Desktop */}
  <div className="w-11/12 mx-auto h-50 hidden sm:block">
    <Image
      src="/nestnepali.png"
      alt="image"
      width={900}
      height={300}
      className="object-contain w-full h-full"
    />
  </div>

  {/* Nest Nepali Image for Mobile */}
  <div className="absolute w-full h-full ml-38   sm:hidden flex ">
    <Image
      src="/nestnepali.png"
      alt="Nest Nepali"
      width={900}
      height={300}
      className="object-contain h-full w-full  rotate-90 "
    />
   
  </div>

  {/* Bottom Section */}
  <div className="text-[#DDDDDD] flex sm:flex-row flex-col gap-y-5 justify-between sm:items-center w-11/12 mx-auto relative z-10">
    <h2>Google Workspace</h2>
    <div className="flex sm:flex-row flex-col sm:items-center gap-4 text-sm">
      <span>Why google workspace?</span>
      <span>Pricing</span>
      <span>Get A Quotation</span>
    </div>
  </div>

</div>

  )
}

export default Footer