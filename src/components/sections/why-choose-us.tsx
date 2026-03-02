"use client";
import React from "react";
import Image from "next/image";
import { useSiteData } from "@/lib/site-context";

const WhyChooseUs = () => {
  const { data } = useSiteData();
  const features = data.whyChooseUs;

  return (
    <section className="bg-white py-[60px] md:py-[80px]">
      <div className="container mx-auto px-4 max-w-[1140px]">
        <div className="text-center mb-12">
          <p className="text-[#c62828] text-[13px] font-bold uppercase tracking-wider mb-2">
            Best Lab In India
          </p>
          <div className="relative inline-block pb-3">
            <h2 className="text-[#1e3a5f] text-[32px] font-bold m-0 text-center">
              Why Choose Us?
            </h2>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60px] h-[2px] bg-[#c62828]"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white border border-[#f0f0f0] rounded-[8px] p-6 text-center shadow-[0_10px_30px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_15px_35px_rgba(0,0,0,0.08)] flex flex-col items-center"
            >
              <div className="mb-6 w-[60px] h-[60px] flex items-center justify-center border border-[#efefef] rounded-[8px] p-3">
                <Image
                  src={feature.icon}
                  alt={feature.title}
                  width={40}
                  height={40}
                  className="object-contain"
                />
              </div>
              <h3 className="text-[#1e3a5f] text-[18px] font-bold mb-3 leading-tight">
                {feature.title}
              </h3>
              <p className="text-[#6c757d] text-[14px] leading-[1.6] m-0">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
