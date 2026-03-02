"use client";
import React from "react";

const LabVideo: React.FC = () => {
  const videoUrls = [
    "https://www.youtube.com/embed/E3yK57e_PV8?autoplay=0&mute=1",
    "https://www.youtube.com/embed/njMgF-DK7lA?autoplay=0&mute=1",
  ];

  return (
    <section
      className="relative overflow-hidden py-[60px]"
      style={{
        backgroundImage: "radial-gradient(#e5e5e5 1px, transparent 1px)",
        backgroundSize: "20px 20px",
      }}
    >
      <div className="container px-4 mx-auto max-w-[1140px]">
        <div className="flex flex-col items-center mb-10 text-center">
          <span className="block text-[#c62828] text-[12px] font-bold tracking-[2px] uppercase mb-2">
            Lab Video
          </span>
          <h2 className="text-[#1e3a5f] text-[32px] md:text-[36px] font-bold leading-tight m-0">
            Our Lab
          </h2>
          <div className="w-[50px] h-[2px] bg-[#c62828] mt-4 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center justify-center">
          {videoUrls.map((url, index) => (
            <div
              key={index}
              className="relative w-full aspect-video bg-white rounded-[8px] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-[#e5e5e5] transition-transform duration-300 hover:-translate-y-1"
            >
              <iframe
                src={url}
                title={`Our Lab Walkthrough - Video ${index + 1}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute top-0 left-0 w-full h-full"
              ></iframe>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LabVideo;
