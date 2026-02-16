import { DM_Sans } from "next/font/google";
import Image from "next/image";
import React from "react";
const dmSans = DM_Sans({
  weight: ["400", "500", "700"],
});

const About = () => {
  const logo = [
    {
      path: "/image1.png",
    },
    {
      path: "/image2.png",
    },
    {
      path: "/image3.png",
    },
    {
      path: "/image4.png",
    },
    {
      path: "/image5.png",
    },
    {
      path: "/image6.png",
    },
    {
      path: "/image7.png",
    },
  ];
  const features = [
  {
    title: "Storage",
    items: ["30GB Pooled Storage per user"],
  },
  {
    title: "Communicate",
    items: [
      "Secured & Personalized Gmail",
      "Always in Track with Schedule",
      "HD Video Calls (100 Users)",
      "Gossip Secretly in your Group",
    ],
  },
  {
    title: "Collaborate",
    items: [
      "Documents with Google Docs",
      "Data Insights with Google Sheets",
      "Present with Google Slides",
      "Surveys, To-dos and Many More",
    ],
  },
  {
    title: "Control",
    items: [
      "Basic Security & Admin Control",
      "Standard Endpoint Management",
      "Smart Search with Workspace",
      "Vault for eDiscovery",
      "Backup options for Drive and Gmail",
    ],
  },
];

  
  return (
    <div className="w-full">

  {/* Trusted Section */}
  <div className="w-11/12 sm:w-10/12 mx-auto flex flex-col gap-10 mt-10">

    <p className="text-center text-lg sm:text-2xl text-[#3D4755] w-full sm:w-5/12 mx-auto tracking-tight">
      Trusted by 1,000+ Nepali businesses on their growth journey.{" "}
      <span className="text-[#146DE1]">अब तपाईंको team तयार छ?</span>
    </p>

    <div className="w-full flex flex-wrap justify-center sm:justify-between gap-6">
      {logo.map((val, i) => (
        <Image
          src={val.path}
          alt=""
          key={i}
          width={80}
          height={300}
          className="h-8 w-auto sm:h-auto"
        />
      ))}
    </div>

  </div>

  {/* Google Workspace Heading Section */}
  <div className="py-14 sm:py-20">
    <div className="w-11/12 sm:w-6/12 mx-auto flex flex-col gap-6 items-center">

      <h2 className="text-2xl sm:text-[47px] tracking-tight text-center leading-snug mb-3">
        के{" "}
        <span className="font-medium text-[#4285F4]">
          Google Workspace
        </span>{" "}
        तपाईंको business growth{" "}
        <span className="text-[#146DE1]">को लागि</span> best fit{" "}
        <span className="text-[#146DE1]">हो?</span>
      </h2>

      <p className="text-center text-base sm:text-2xl w-full sm:w-5/6 leading-snug">
        Tailored Plans तपाईंको Online Presence को हरेक पहलुलाई Elevate र Empower गर्न।
      </p>

      <Image
        src="/googleicon.png"
        alt="google-image"
        width={200}
        height={300}
        className="w-28 sm:w-40"
      />
    </div>

    {/* Pricing & Features Section */}
    <div className="w-11/12 sm:w-10/12 mx-auto flex flex-col sm:flex-row gap-14 sm:gap-10 py-14 sm:py-24">

      {/* LEFT CARD */}
      <div className="w-full sm:w-1/3 sm:pr-7 sm:border-r border-[#DADCE0] space-y-4 text-center">
        <h2 className="text-[#202124] text-2xl sm:text-[28px] font-semibold">
          Starter
        </h2>

        <p className="text-[#202124] text-3xl sm:text-5xl tracking-tight">
          Rs. 499{" "}
          <span className="text-[#808183] text-2xl sm:text-4xl relative">
            560
            <span className="absolute left-0 top-1/2 w-full h-0.5 bg-red-500 rotate-12"></span>
          </span>
        </p>

        <p className="text-[#5F6368] text-sm sm:text-base">per user / month,</p>
        <p className="text-[#5F6368] text-sm sm:text-base">1 year commitment</p>

        <button className="border mx-auto border-[#40C351] flex gap-3 items-center rounded-xl py-2 px-4 bg-[#40C35126]">
          <Image src="/Whatsapp.png" alt="Whatsapp" width={20} height={20} />
          <span className="text-sm sm:text-base font-medium text-[#11A925]">Contact Sales</span>
        </button>
      </div>

      {/* RIGHT FEATURES */}
      <div className="flex flex-col sm:flex-row gap-10 sm:gap-20 flex-1">

        {/* LEFT COLUMN */}
        <div className="flex flex-col gap-8">
          {features.slice(0, 2).map((section) => (
            <div key={section.title}>
              <h2 className={`mb-2 text-[#020817] text-base font-semibold ${dmSans.className}`}>
                {section.title}
              </h2>

              <ul className="space-y-2">
                {section.items.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-sm text-[#202124]">
                    <Image src="/storageimg.png" alt="" width={16} height={16} className="mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* RIGHT COLUMN */}
        <div className="flex flex-col gap-8">
          {features.slice(2).map((section) => (
            <div key={section.title}>
              <h2 className={`mb-2 text-[#020817] text-base font-semibold ${dmSans.className}`}>
                {section.title}
              </h2>

              <ul className="space-y-2">
                {section.items.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-sm text-[#202124]">
                    <Image src="/storageimg.png" alt="" width={16} height={16} className="mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </div>
  </div>

</div>

  );
};

export default About;
