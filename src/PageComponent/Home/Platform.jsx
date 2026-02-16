import Image from 'next/image'
import React from 'react'
import { GoArrowUpRight } from 'react-icons/go'

const Platform = () => {
  const platformtools=[
    {
      name:'Premium AI built-in',
      desc:'Do your best work faster with the Gemini app, NotebookLM, and Gemini in Gmail, Docs, Sheets, and more.'

    },
    {
      name:'Tools born in the Cloud',
      desc:'Collaborate in real time, from anydevice, across tools that are always up-to-date.'

    },
    {
      name:'Enterprise-grade security',
      desc:'Protect your emails, files, and meetings with AI-powered security and compliance controls.'

    },
  ]
  return (
    <div className="w-11/12 mx-auto flex flex-col items-center gap-10 py-16">

  {/* Heading */}
  <div className="text-center text-[#020205] leading-snug">
    <h1 className="text-2xl sm:text-4xl">
      <span className="text-[#146DE1] tracking-tighter">सबै</span> Tools{" "}
      <span className="text-[#146DE1]">एउटै</span> Platform मा
    </h1>
    <span className="text-[#146DE1] text-xl sm:text-2xl">Google Workspace</span>
  </div>

  {/* Tools Grid */}
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10 text-center w-full">
    {platformtools.map((val, i) => (
      <div key={i} className="flex flex-col gap-2 px-2">
        <h2 className="text-[#202124] text-xl sm:text-2xl leading-7 tracking-[-0.25px]">
          {val.name}
        </h2>
        <p className="text-[#4D4D4D] text-base sm:text-lg leading-6 sm:leading-7 tracking-[0.1px]">
          {val.desc}
        </p>
      </div>
    ))}
  </div>

  {/* Button */}
  <button className="w-fit flex items-center justify-center gap-2 border border-[#000000] text-[#000000] rounded-full py-2 px-4 mt-6">
    Get a quotation <GoArrowUpRight className="text-xl" />
  </button>

  {/* Google Workspace Includes Image */}
  <div className="flex flex-col gap-6 items-center w-full sm:w-9/10 mt-8">
    <h3 className="text-[#202124] font-bold text-xl sm:text-2xl leading-7">
      Google Workspace includes:
    </h3>
    <Image
      src="/platformtools.png"
      alt="Platform Tools"
      width={1000}
      height={100}
      className="w-full h-auto"
    />
  </div>

</div>

  )
}

export default Platform