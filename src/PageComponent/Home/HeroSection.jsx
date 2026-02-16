import Image from 'next/image'
import React from 'react'
import { GoArrowUpRight } from "react-icons/go";


const HeroSection = () => {
  return (
    <div className="w-full pt-10 sm:pt-20">
  <div className="w-11/12 mx-auto flex flex-col items-center justify-center gap-6 sm:gap-8">

    {/* Heading */}
    <h1 className="text-3xl sm:text-5xl font-medium text-[#4285F4] tracking-tight text-center">
      Google Workspace
    </h1>

    {/* Google Icon */}
    <div className="w-32 sm:w-60 mx-auto">
      <Image
        src="/googleicon.png"
        alt="google-image"
        width={200}
        height={300}
        className="w-full"
      />
    </div>

    {/* Main Text */}
    <p className="text-[#020817] text-2xl sm:text-5xl font-semibold text-center leading-snug tracking-tight px-2">
      <span className="text-[#146DE1]">किन केही</span> Businesses efficiently{" "}
      <span className="text-[#146DE1]">चल्छन्, र केही</span> daily operations{" "}
      <span className="text-[#146DE1]">मै struggle गर्छन्?</span>
    </p>

    {/* Sub Text */}
    <p className="text-[#242424] text-base sm:text-xl text-center px-4">
      Reason luck, ads वा team size होइन. Reason हो right partner with right tools.
    </p>

    {/* Coupon Image */}
    <div className="w-40 sm:w-fit">
      <Image src="/cupon.png" alt="" width={280} height={300} />
    </div>

    {/* Description */}
    <p className="text-base sm:text-xl text-center font-medium text-[#242424] tracking-tight w-full sm:w-8/12">
      Everything Your Business Needs to Work Smarter. A complete Google Workspace setup done right by Nest Nepal.
    </p>

    {/* Buttons */}
    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full sm:w-auto">
      <button className="bg-[#F25277] text-white py-2 px-4 rounded-full w-full sm:w-auto">
        15 min · Free Demo
      </button>

      <button className="flex items-center justify-center gap-2 border border-black text-black rounded-full py-2 px-4 w-full sm:w-auto">
        Get a quotation
        <GoArrowUpRight className="text-lg" />
      </button>
    </div>
  </div>

  {/* Video Section */}
  <div className="py-10 sm:py-16">
    <div className="bg-[#F2F2F2] rounded-xl w-11/12 mx-auto h-64 sm:h-156 flex items-center justify-center">
      <span className="bg-[#D9D9D9] rounded-full p-6 sm:py-10 sm:px-9 cursor-pointer">
        <Image
          src="/playbtn.png"
          alt=""
          width={60}
          height={30}
          className="ml-2 sm:ml-4"
        />
      </span>
    </div>

    <p className="text-[#242424] text-sm sm:text-lg text-center mt-3 px-4">
      Get A Free 15 Min Demo · See if it fits your business
    </p>
  </div>
</div>

  )
}

export default HeroSection