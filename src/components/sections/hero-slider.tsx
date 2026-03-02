"use client";
import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useSiteData } from "@/lib/site-context";

const HeroSlider = () => {
  const { data } = useSiteData();
  const slides = data.banners;
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, [slides.length]);

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  if (!slides.length) return null;

  return (
    <section className="relative w-full overflow-hidden bg-white" id="home">
      <div className="relative w-full">
        <div className="relative overflow-hidden" style={{ paddingBottom: "31.25%" }}>
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
            >
              <Image
                src={slide.url}
                alt={slide.alt}
                fill
                priority={index === 0}
                className="object-cover"
                sizes="100vw"
              />
            </div>
          ))}
        </div>

        {/* Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentSlide === index
                  ? "bg-[#1e3a5f] border-2 border-white"
                  : "bg-white/50 border border-transparent"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-0 top-0 bottom-0 z-20 w-[10%] group flex items-center justify-center hover:bg-black/5 outline-none transition-all"
          aria-label="Previous slide"
        >
          <div className="bg-black/20 group-hover:bg-black/40 text-white rounded-full p-2 transition-all">
            <ChevronLeft size={24} strokeWidth={3} />
          </div>
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-0 top-0 bottom-0 z-20 w-[10%] group flex items-center justify-center hover:bg-black/5 outline-none transition-all"
          aria-label="Next slide"
        >
          <div className="bg-black/20 group-hover:bg-black/40 text-white rounded-full p-2 transition-all">
            <ChevronRight size={24} strokeWidth={3} />
          </div>
        </button>
      </div>
    </section>
  );
};

export default HeroSlider;
