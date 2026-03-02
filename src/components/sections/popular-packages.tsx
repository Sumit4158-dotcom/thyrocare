"use client";
import React from "react";
import Image from "next/image";
import { useSiteData } from "@/lib/site-context";

const labFeaturesLeft = [
  {
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/icons/lab-1.jpg",
    text: "Processed at Thyrocare Lab",
  },
  {
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/icons/barcode-2.jpg",
    text: "Unique Barcode Tracking",
  },
  {
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/icons/search-3.jpg",
    text: "Abnormal Value Re-Checked",
  },
];

const labFeaturesRight = [
  {
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/icons/cap-ico-4.jpg",
    text: "CAP, NABL, ISO 9001",
  },
  {
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/icons/home-ico-5.jpg",
    text: "FREE Home Sample Pickup",
  },
  {
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/icons/online-6.jpg",
    text: "Online Report Delivery",
  },
];

const PopularPackages = () => {
  const { data } = useSiteData();
  const packages = data.packages;

  return (
    <section className="section-padding bg-[#f8f9fa]" id="aboutus">
      <div className="container mx-auto px-4 max-w-[1140px]">
        <div className="mb-10 text-center">
          <p className="text-[#6c757d] text-[14px] uppercase tracking-wider mb-2">
            Best Test Packages For You
          </p>
          <h2 className="text-[#1e3a5f] text-[32px] font-bold leading-tight">
            Popular Test Packages
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px]">
          {packages.map((pkg) => (
            <div className="col-span-1" key={pkg.id} id={pkg.id}>
              <div className="package-card flex flex-col h-full bg-white border border-[#f0f0f0] rounded-[8px] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:-translate-y-[5px]">
                <div className="relative w-full aspect-[16/9] overflow-hidden">
                  <Image
                    src={pkg.image}
                    alt={pkg.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>

                <div className="p-[20px] flex flex-col flex-grow">
                  <div className="min-h-[120px]">
                    <h3 className="text-[#1e3a5f] text-[18px] font-bold leading-tight uppercase mb-2">
                      {pkg.name}
                    </h3>
                    {pkg.description && (
                      <p className="text-[12px] text-[#6c757d] leading-[1.4] mb-2 line-clamp-2">
                        {pkg.description}
                      </p>
                    )}
                    <div className="text-[#1e3a5f] font-semibold text-[14px] mb-2">
                      ({pkg.testCount} Tests)
                    </div>
                    <p className="text-[12px] text-[#333333] mb-4">
                      <span className="font-bold text-[#1e3a5f]">
                        {pkg.bookedCount}
                      </span>{" "}
                      Booked This Week
                    </p>
                  </div>

                  <div className="mt-auto">
                    <div className="flex flex-col gap-1 mb-4">
                      <div className="flex items-baseline gap-2">
                        <span className="text-[22px] font-extrabold text-[#333333]">
                          ₹{pkg.newPrice}
                        </span>
                        <del className="text-[#c62828] text-[16px]">
                          ₹{pkg.oldPrice}
                        </del>
                      </div>
                      {pkg.offer && (
                        <span className="inline-block bg-[#c62828] text-white text-[11px] px-2 py-0.5 rounded-sm w-fit font-bold animate-pulse">
                          {pkg.offer}
                        </span>
                      )}
                    </div>

                    <a
                      href="#book-appoinment"
                      className="block w-full text-center py-[10px] bg-[#c62828] text-white font-bold rounded-[8px] hover:bg-[#b71c1c] transition-all uppercase text-[14px]"
                    >
                      Book Now
                    </a>
                  </div>
                </div>

                <hr className="border-t border-[#eee]" />
                <div className="p-4 bg-[#fcfcfc] grid grid-cols-2 gap-2">
                  <ul className="space-y-1.5">
                    {labFeaturesLeft.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-1.5 text-[10px] text-[#6c757d]"
                      >
                        <Image
                          src={feature.icon}
                          width={16}
                          height={16}
                          alt=""
                          className="shrink-0"
                        />
                        <span className="leading-tight">{feature.text}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="space-y-1.5">
                    {labFeaturesRight.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-1.5 text-[10px] text-[#6c757d]"
                      >
                        <Image
                          src={feature.icon}
                          width={16}
                          height={16}
                          alt=""
                          className="shrink-0"
                        />
                        <span className="leading-tight">{feature.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularPackages;
