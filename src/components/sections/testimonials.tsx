"use client";
import React from "react";
import Image from "next/image";
import { Star } from "lucide-react";
import { useSiteData } from "@/lib/site-context";

const Testimonials = () => {
  const { data } = useSiteData();
  const testimonials = data.testimonials;

  return (
    <section className="relative w-full overflow-hidden bg-[#f8f9fa] py-[60px]">
      <div className="container relative z-10 mx-auto px-4 max-w-[1140px]">
        <div className="mb-12 flex flex-col items-center md:flex-row md:items-start md:justify-center">
          <div className="mr-0 mb-6 md:mr-8 md:mb-0">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/images/Google-Review-Logo-15.png"
              alt="Google Reviews"
              width={180}
              height={60}
              className="h-auto w-[180px] object-contain"
            />
          </div>
          <div className="text-center md:text-left">
            <span className="block text-[12px] font-bold tracking-widest text-[#c62828] uppercase">
              FEEDBACK
            </span>
            <h2 className="mt-1 !mb-1 text-[32px] font-bold text-[#1e3a5f]">
              Patient&apos;s Testimonials
            </h2>
            <p className="text-[14px] text-[#6c757d]">Trusted by Thousands</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="flex flex-col rounded-lg bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="mb-4 flex gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="#f1c40f" className="text-[#f1c40f]" />
                ))}
              </div>
              <p className="mb-6 flex-grow text-[14px] leading-[1.6] text-[#333333]">
                {testimonial.feedback}
              </p>
              <h4 className="text-[16px] font-bold text-[#1e3a5f]">
                {testimonial.name}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
