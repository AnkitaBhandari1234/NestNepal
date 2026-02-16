import Image from 'next/image'
import React from 'react'

const NewsLetter = () => {
  return (
 <div className="py-16 sm:py-28">

  <div className="w-11/12 sm:w-10/12 mx-auto bg-[#F2F2F28F] rounded-xl flex flex-col sm:flex-row gap-8">

    {/*  Text Section */}
   
    <div className="w-full  p-6 sm:p-20  flex flex-col gap-6">

      <Image
        src="/googleicon.png"
        alt="Google Icon"
        width={1000}
        height={300}
        className="w-40 sm:w-90 h-auto object-cover "
      />

      <h4 className="text-xl sm:text-[30px] font-bold text-[#333333] tracking-tight text-center sm:text-left">
        Prefer to talk to sales directly?
      </h4>

      <p className="text-base sm:text-[20px] text-[#333333] tracking-tight leading-7 sm:leading-8 text-center sm:text-left">
        तपाईंको company को unique requirements अनुसार तयार गरिएको solution सँग efficiency र collaboration maximize गर्नुहोस्।
      </p>

      <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 items-center justify-center sm:justify-start   ">

        <div className="border-2 border-[#40C351] flex gap-2 items-center rounded-xl py-2 px-3.5 bg-[#40C35126] cursor-pointer sm:w-72 ">
          <Image src="/Whatsapp.png" alt="Whatsapp" width={20} height={20} className="object-cover w-6 h-auto" />
          <h2 className="text-sm sm:text-base font-medium text-[#11A925] ">Message On Whatsapp</h2>
        </div>

        <span className="hidden sm:block bg-[#B9B9B9] w-0.5 h-7"></span>

        <p className="text-sm sm:text-base text-[#000000] text-center sm:text-left  ">call: +977 9864333517</p>

      </div>

    </div>

    {/* Image Section */}
    <div className="relative w-full h-64 sm:h-124">
      <Image
        src="/rainbowbg.png"
        alt="Rainbow Background"
        width={850}
        height={200}
        className="w-full h-full object-cover rounded-xl"
      />
      <Image
        src="/person.png"
        alt="Person"
        width={2000}
        height={800}
        className="absolute top-0 left-0 w-full h-full object-cover rounded-xl"
      />
    </div>

  </div>
</div>

  )
}

export default NewsLetter