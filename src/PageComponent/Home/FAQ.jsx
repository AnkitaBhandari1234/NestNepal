import React from 'react'

import { IoIosArrowDown } from 'react-icons/io'

const FAQ = () => {
    const faqquestion=[
        {
          question:'Is Google Workspace compatible with my current email client?',
        },
        {
          question:'Can I transfer my current Google Workspace account to Nest Nepal?',
        },
        {
          question:'Are there any fees for transferring a domain to Nest Nepal?',
        },
        {
          question:'Are there any hidden charges for Nest Nepal Customers?',
        },
        {
          question:'What all does Gsuite productivity suite include?',
        },
       
    ]
  return (
  <div className="w-11/12 sm:w-6/12 mx-auto py-16">

  {/* Heading */}
  <h1 className="text-2xl sm:text-[40px] text-[#111111] text-center sm:text-left">
    Frequently Asked Questions <span className="text-[#146DE1]">(FAQs)</span>
  </h1>

  {/* FAQ List */}
  <div className="mt-8 flex flex-col gap-6">
    {faqquestion.map((val, i) => (
      <div key={i} className="flex flex-col w-full">

        {/* Divider */}
        <span className="border-t border-b border-[#D4DBE0] my-4 sm:my-10"></span>

        {/* Question Row */}
        <div className="flex justify-between items-center text-[#111111] text-base sm:text-xl cursor-pointer">
          <h2 className="font-light">{val.question}</h2>
          <IoIosArrowDown className="text-lg sm:text-xl" />
        </div>

      </div>
    ))}
  </div>

</div>

  )
}

export default FAQ