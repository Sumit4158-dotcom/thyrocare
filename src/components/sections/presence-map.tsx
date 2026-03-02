"use client";
import React from 'react';
import Image from 'next/image';

const PresenceMap = () => {
  return (
    <section className="bg-white py-[60px]" id="presence">
      <div className="container mx-auto max-w-[1140px] px-4">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-[#1e3a5f] text-[32px] font-bold mb-3 tracking-tight">Our Presence</h2>
          <div className="w-[60px] h-[3px] bg-[#c62828] mx-auto"></div>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Statistics Content */}
          <div className="w-full lg:w-1/2 order-2 lg:order-1">
            <div className="mb-12">
              <h3 className="text-[#1e3a5f] text-[28px] font-bold mb-8">Lab Network</h3>
              
              <div className="grid grid-cols-2 gap-y-8 gap-x-4 mb-10">
                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    <svg width="20" height="24" viewBox="0 0 24 24" fill="#c62828" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 0c-4.198 0-8 3.403-8 7.602 0 4.198 3.469 9.21 8 16.398 4.531-7.188 8-12.2 8-16.398 0-4.199-3.801-7.602-8-7.602zm0 11c-1.657 0-3-1.343-3-3s1.343-3 3-3 3 1.343 3 3-1.343 3-3 3z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-[24px] font-bold text-[#1e3a5f]">01</span>
                      <span className="text-[14px] font-bold text-[#1e3a5f]">CPL</span>
                    </div>
                    <p className="text-[13px] text-[#6c757d] font-medium leading-tight">Central<br />Processing Lab</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    <svg width="20" height="24" viewBox="0 0 24 24" fill="#673ab7" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 0c-4.198 0-8 3.403-8 7.602 0 4.198 3.469 9.21 8 16.398 4.531-7.188 8-12.2 8-16.398 0-4.199-3.801-7.602-8-7.602zm0 11c-1.657 0-3-1.343-3-3s1.343-3 3-3 3 1.343 3 3-1.343 3-3 3z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-[24px] font-bold text-[#1e3a5f]">20</span>
                      <span className="text-[14px] font-bold text-[#1e3a5f]">RPL</span>
                    </div>
                    <p className="text-[13px] text-[#6c757d] font-medium leading-tight">Regional<br />Processing Lab</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    <svg width="20" height="24" viewBox="0 0 24 24" fill="#fb8c00" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 0c-4.198 0-8 3.403-8 7.602 0 4.198 3.469 9.21 8 16.398 4.531-7.188 8-12.2 8-16.398 0-4.199-3.801-7.602-8-7.602zm0 11c-1.657 0-3-1.343-3-3s1.343-3 3-3 3 1.343 3 3-1.343 3-3 3z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-[24px] font-bold text-[#1e3a5f]">03</span>
                      <span className="text-[14px] font-bold text-[#1e3a5f]">ZPL</span>
                    </div>
                    <p className="text-[13px] text-[#6c757d] font-medium leading-tight">Zonal<br />Processing Lab</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    <svg width="20" height="24" viewBox="0 0 24 24" fill="#4caf50" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 0c-4.198 0-8 3.403-8 7.602 0 4.198 3.469 9.21 8 16.398 4.531-7.188 8-12.2 8-16.398 0-4.199-3.801-7.602-8-7.602zm0 11c-1.657 0-3-1.343-3-3s1.343-3 3-3 3 1.343 3 3-1.343 3-3 3z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-[24px] font-bold text-[#1e3a5f]">05</span>
                      <span className="text-[14px] font-bold text-[#1e3a5f]">SPL</span>
                    </div>
                    <p className="text-[13px] text-[#6c757d] font-medium leading-tight">Satellite<br />Processing Lab</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-dashed border-[#d4d4d8] pt-6">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#1e3a5f]"></div>
                  <p className="text-[#1e3a5f] text-[20px] font-bold mb-0">
                    98% reports <span className="text-[#c62828] font-semibold">released within</span> 6 hours
                  </p>
                </div>
                <p className="text-[#c62828] text-[18px] opacity-70 ml-3.5">
                  of sample reaching the laboratory
                </p>
              </div>
            </div>

            {/* Counters */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <div className="text-center p-6 bg-[#f8f9fa] rounded-lg border border-[#e5e5e5]">
                <h4 className="text-[#1e3a5f] text-[32px] font-extrabold mb-1">31</h4>
                <p className="text-[#6c757d] text-[14px] font-medium uppercase tracking-wider">Labs Across India</p>
              </div>
              <div className="text-center p-6 bg-[#f8f9fa] rounded-lg border border-[#e5e5e5]">
                <h4 className="text-[#1e3a5f] text-[32px] font-extrabold mb-1">3500</h4>
                <p className="text-[#6c757d] text-[14px] font-medium uppercase tracking-wider">Service Cities</p>
              </div>
              <div className="text-center p-6 bg-[#f8f9fa] rounded-lg border border-[#e5e5e5]">
                <h4 className="text-[#1e3a5f] text-[32px] font-extrabold mb-1">200 mn+</h4>
                <p className="text-[#6c757d] text-[14px] font-medium uppercase tracking-wider">Happy Customers</p>
              </div>
            </div>
          </div>

          {/* Interactive Map Section */}
          <div className="w-full lg:w-1/2 order-1 lg:order-2 flex justify-center">
            <div className="relative w-full max-w-[500px]">
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/images/banner-map-21.png"
                alt="India Presence Map"
                width={500}
                height={600}
                className="w-full h-auto object-contain"
                priority
              />
              {/* Note: In a real interactive map, these would be absolute positioned dots or SVG paths */}
              <div className="absolute top-[18%] left-[45%] w-2 h-2 rounded-full bg-[#c62828] shadow-[0_0_8px_rgba(198,40,40,0.8)] animate-pulse"></div>
              <div className="absolute top-[35%] left-[30%] w-2 h-2 rounded-full bg-[#673ab7] shadow-[0_0_8px_rgba(103,58,183,0.8)] animate-pulse"></div>
              <div className="absolute top-[60%] left-[38%] w-2 h-2 rounded-full bg-[#fb8c00] shadow-[0_0_8px_rgba(251,140,0,0.8)] animate-pulse"></div>
              <div className="absolute top-[55%] left-[55%] w-2 h-2 rounded-full bg-[#4caf50] shadow-[0_0_8px_rgba(76,175,80,0.8)] animate-pulse"></div>
              <div className="absolute bottom-[20%] right-[30%] w-1.5 h-1.5 rounded-full bg-[#1e3a5f] opacity-60"></div>
              <div className="absolute top-[40%] right-[25%] w-1.5 h-1.5 rounded-full bg-[#1e3a5f] opacity-60"></div>
            </div>
          </div>
        </div>
      </div>
      
      </section>
  );
};

export default PresenceMap;