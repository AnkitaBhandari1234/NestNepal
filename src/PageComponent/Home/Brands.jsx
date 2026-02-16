import Image from 'next/image'
import React from 'react'

const Brands = () => {
  return (
    <div className="w-11/12 mx-auto py-16">

  {/* Heading */}
  <div className="flex flex-col items-center gap-4 w-full sm:w-7/12 mx-auto text-center">
    <h1 className="text-[#020205] text-2xl sm:text-[38px] leading-snug tracking-tight">
      Brands using Google Workspace to succeed online,
      <span className="text-[#4285F4] font-semibold"> कसरी?</span>
    </h1>
    <p className="text-base sm:text-xl text-[#212121] w-full sm:w-5/7 font-semibold">
      कसरी teams Google Workspace सँग productivity बढाउँछन् र समय बचत गर्छन्।
    </p>
  </div>

  {/* Image andFeatures */}
  <div className="flex flex-col sm:flex-row items-start gap-8 mt-10">

    {/* Image */}
    <div className="w-full sm:w-1/2">
      <Image
        src="/brands.png"
        alt="Brands using Google Workspace"
        width={2000}
        height={300}
        className="w-full h-auto"
      />
    </div>

    {/* Features */}
    <div className="flex flex-col gap-6 w-full sm:w-1/2">

      {/* Main Feature */}
      <div className="relative flex flex-col gap-2 pl-4">
        <span className="bg-[#1A73E8] w-0.5 h-6 absolute top-0 left-0 sm:h-6"></span>

        <h4 className="text-lg sm:text-[23px] leading-7 text-[#202124]">
          Your files, all in one place
        </h4>
        <p className="text-sm sm:text-lg text-[#5F6368] font-light leading-6 sm:leading-7 tracking-tight pr-0 sm:pr-8">
          Edit and organize Google Docs, Sheets, Slides, Microsoft Office files, and PDFs in real-time. Plus, access over 100 other file types!
        </p>

        <span className="bg-[#E8EAED] w-0.5 h-24 absolute left-0 bottom-0 sm:h-24"></span>
      </div>

      {/* Sub-features */}
      {["Annotate PDFs", "AI-powered search", "Activity view"].map((item, i) => (
        <div key={i} className="flex gap-3 items-center ">
          <span className="bg-[#E8EAED] w-0.5 h-7"></span>
          <h3 className="text-base sm:text-[20px] text-[#5F6368]">{item}</h3>
        </div>
      ))}

    </div>

  </div>
</div>

  )
}

export default Brands