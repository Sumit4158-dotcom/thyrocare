"use client";
import React from "react";
import Image from "next/image";
import { useSiteData } from "@/lib/site-context";

const Footer = () => {
  const { data } = useSiteData();
  const { whatsappNumber, copyright } = data.siteInfo;

  return (
    <footer className="w-full bg-[#f8f9fa] pt-8 font-sans">
      <div className="container mx-auto px-4 flex justify-center pb-8 border-b border-gray-200">
        <a
          href={`https://wa.me/${whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:opacity-90 transition-opacity"
        >
          <Image
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/images/whatsapp-order-22.png"
            alt="Book Now Via WhatsApp"
            width={240}
            height={60}
            className="h-auto w-auto max-w-[240px]"
          />
        </a>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div className="flex flex-col gap-4">
            <h5 className="text-[#1e3a5f] font-bold text-base mb-1">
              Download the App for Free
            </h5>
            <div className="flex flex-wrap gap-3">
              <a href="#" className="hover:scale-105 transition-transform">
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/images/down-app-play-store-23.png"
                  alt="Get it on Google Play"
                  width={135}
                  height={40}
                  className="h-10 w-auto"
                />
              </a>
              <a href="#" className="hover:scale-105 transition-transform">
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/images/download-apple-24.png"
                  alt="Download on the App Store"
                  width={135}
                  height={40}
                  className="h-10 w-auto"
                />
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-4 md:items-center">
            <div className="w-full md:w-fit">
              <h5 className="text-[#1e3a5f] font-bold text-base mb-4">
                Follow us
              </h5>
              <div className="flex gap-2">
                <a
                  href="#"
                  className="w-8 h-8 rounded-sm bg-[#E1306C] flex items-center justify-center text-white hover:opacity-80 transition-opacity"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    stroke="currentColor"
                    fill="none"
                    strokeWidth="2"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-8 h-8 rounded-sm bg-[#1877F2] flex items-center justify-center text-white hover:opacity-80 transition-opacity"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="currentColor"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-8 h-8 rounded-sm bg-[#FF0000] flex items-center justify-center text-white hover:opacity-80 transition-opacity"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="currentColor"
                  >
                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
                    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-8 h-8 rounded-sm bg-black flex items-center justify-center text-white hover:opacity-80 transition-opacity"
                >
                  <span className="font-bold text-sm">X</span>
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h5 className="text-[#1e3a5f] font-bold text-base mb-1">
              Our Payment Partner
            </h5>
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap gap-4 items-center">
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/icons/icon-5-12.png"
                  alt="Google Pay"
                  width={40}
                  height={20}
                  className="opacity-70 hover:opacity-100 transition-all"
                />
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/icons/icon-6-13.png"
                  alt="Paytm"
                  width={40}
                  height={20}
                  className="opacity-70 hover:opacity-100 transition-all"
                />
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/icons/icon-7-14.png"
                  alt="PhonePe"
                  width={60}
                  height={20}
                  className="opacity-70 hover:opacity-100 transition-all"
                />
              </div>
              <div className="flex flex-wrap gap-4 items-center">
                <span className="text-[#EB001B] font-bold text-xs italic">Mastercard</span>
                <span className="text-[#00A4E4] font-bold text-xs">Maestro</span>
                <span className="text-[#1A1F71] font-bold text-xs italic">VISA</span>
                <span className="text-[#0070AB] font-bold text-sm italic">RuPay</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full bg-[#c62828] py-3 text-white text-center text-xs md:text-sm">
        <div className="container mx-auto px-4">{copyright}</div>
      </div>

      {/* Floating WhatsApp button */}
      <a
        href={`https://wa.me/${whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-50 flex items-center gap-2 bg-[#25d366] text-white px-4 py-3 rounded-full shadow-lg hover:bg-[#1ebe5a] transition-colors font-bold text-sm"
      >
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.438 9.889-9.886.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.44-9.89 9.889-.001 2.225.586 3.891 1.746 5.634l-.999 3.648 3.743-.985zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.149-.173.198-.297.297-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z" />
        </svg>
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </footer>
  );
};

export default Footer;
