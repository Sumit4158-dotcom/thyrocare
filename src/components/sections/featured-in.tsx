"use client";
import React from "react";
import Image from "next/image";

const FeaturedIn = () => {
  const mediaLogos = [
    {
      name: "CNBC",
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/images/1-25.png",
    },
    {
      name: "Inc42",
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/images/2-26.png",
    },
    {
      name: "The Times of India",
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/images/3-27.png",
    },
    {
      name: "Forbes India",
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/images/4-28.png",
    },
    {
      name: "TimesNow",
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/images/5-29.png",
    },
  ];

  return (
    <section
      className="py-[60px]"
      style={{ backgroundColor: "#ffffff", borderTop: "1px solid #f0f0f0" }}
    >
      <div className="container mx-auto px-4 max-w-[1140px]">
        <div className="text-center mb-8">
          <h2 className="text-[32px] font-bold leading-[1.2] mb-6 text-[#1e3a5f]">
            Featured In
          </h2>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6">
          {mediaLogos.map((logo, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-4 bg-white rounded-lg border border-[#e5e5e5] transition-all duration-300 hover:shadow-md hover:-translate-y-1"
              style={{
                width: "180px",
                height: "90px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
              }}
            >
              <div className="relative w-full h-full flex items-center justify-center">
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={104}
                  height={60}
                  className="object-contain grayscale hover:grayscale-0 transition-all duration-300"
                  priority={index < 3}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedIn;
