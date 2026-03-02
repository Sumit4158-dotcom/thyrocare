"use client";
import React from "react";
import { useSiteData } from "@/lib/site-context";

const MobilePackageHighlights = () => {
  const { data } = useSiteData();

  return (
    <section
      className="lg:hidden block py-[30px] bg-[#f8f9fa]"
      id="features"
    >
      <div className="container px-[15px] mx-auto max-w-[1140px]">
        <div className="flex flex-wrap -mx-[7px]">
          {data.packages.map((pkg) => (
            <div
              key={pkg.id}
              className="w-1/2 px-[7px] mb-[15px]"
            >
              <a href={`#${pkg.id}`} className="block no-underline">
                <div
                  className="bg-white rounded-[8px] overflow-hidden border border-[#f0f0f0] transition-transform duration-300 ease-in-out hover:-translate-y-1 relative"
                  style={{ boxShadow: "0 10px 30px rgba(0, 0, 0, 0.08)" }}
                >
                  <div className="p-[10px] text-center">
                    <h5 className="text-[#1e3a5f] text-[12px] font-bold leading-[1.2] uppercase mb-[5px] min-h-[30px] flex items-center justify-center">
                      {pkg.name}
                    </h5>
                    <h6 className="text-[#6c757d] text-[10px] font-normal mb-[5px]">
                      ({pkg.testCount} Tests)
                    </h6>
                    <h4 className="text-[#333333] text-[14px] font-extrabold m-0">
                      <del className="text-[#c62828] mr-[5px] font-normal text-[11px]">
                        ₹{pkg.oldPrice}
                      </del>
                      ₹{pkg.newPrice}
                    </h4>
                  </div>
                  {pkg.offer && (
                    <div className="bg-[#c62828] text-white text-[9px] font-bold py-[3px] px-[5px] text-center">
                      {pkg.offer}
                    </div>
                  )}
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MobilePackageHighlights;
