import Image from 'next/image'
import React from 'react'

const Solutions = () => {
    const solutions=[
        {
            image:'/solution1.png',
            name:'For enterprise',
            desc:'Secure collaboration tools for enterprise , with premium AI and enterprise-grade security built in for all the ways work is changing.'
        },
        {
            image:'/solution2.png',
            name:'For small business',
            desc:'Tools for small businesses  that help teams and individuals  with everyday tasks like scheduling appointments and email marketing.'
        },
        {
            image:'/solution3.png',
            name:'For new business',
            desc:'Essentials tools for new businesses  and startups , including business email domains,online file sharing and storage, and more.'
        },
    ]
  return (
   <div className="w-11/12 mx-auto flex flex-col items-center gap-10 py-16">

  {/* Heading */}
  <div className="text-center text-[#020205] w-full sm:w-5/10 leading-snug">
    <h1 className="text-2xl sm:text-4xl">Solutions for businesses,</h1>
    <span className="text-[#146DE1] text-xl sm:text-2xl font-semibold">
      साना देखि ठूला सबैका लागि
    </span>
    <p className="text-base sm:text-[23px] text-[#212121] leading-snug tracking-tight mt-4 sm:mt-6">
      No matter the size, Google Workspace ले तपाईंको business को सबै needs पूरा गर्छ
    </p>
  </div>

  {/* Solutions Grid */}
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10 w-full">
    {solutions.map((val, i) => (
      <div key={i} className="flex flex-col gap-4 items-center">
        <Image
          src={val.image}
          alt={val.name}
          width={200}
          height={100}
          className="border border-[#DADCE0] rounded-[20px] w-full h-auto"
        />
        <div className="text-center flex flex-col gap-2">
          <h3 className="text-lg sm:text-[22px] text-[#202124]">{val.name}</h3>
          <p className="text-[#5F6368] text-sm sm:text-[17px] font-light tracking-tight leading-snug">
            {val.desc}
          </p>
        </div>
      </div>
    ))}
  </div>

</div>

  )
}

export default Solutions