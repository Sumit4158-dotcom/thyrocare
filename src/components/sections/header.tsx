"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Phone, MessageCircle, LogIn } from "lucide-react";
import { useSiteData } from "@/lib/site-context";
import LoginModal from "@/components/auth/LoginModal";
import { isLoggedIn } from "@/lib/auth";

const Header: React.FC = () => {
  const { data } = useSiteData();
  const { phone, whatsappNumber, logoUrl } = data.siteInfo;
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [displayPhone, setDisplayPhone] = useState("+91 80100 23023");
  const [displayWhatsapp, setDisplayWhatsapp] = useState("918010023023");
  
  // Wait for component to mount on client
  useEffect(() => {
    setMounted(true);
    setLoggedIn(isLoggedIn());
  }, []);

  // Update display when data changes
  useEffect(() => {
    if (mounted) {
      console.log('Updating header with:', { phone, whatsappNumber });
      setDisplayPhone(phone || "+91 80100 23023");
      setDisplayWhatsapp(whatsappNumber || "918010023023");
    }
  }, [phone, whatsappNumber, mounted]);

  const formatPhone = (phone: string) => {
    return phone || "+91 80100 23023";
  };

  const cleanPhoneForTel = (phone: string) => {
    return phone.replace(/[\s\+]/g, '');
  };

  // Server-side rendering or before mount - show skeleton
  if (!mounted) {
    return (
      <header className="sticky top-0 z-50 w-full bg-white shadow-[0_2px_10px_rgba(0,0,0,0.05)] border-b border-gray-100">
        <nav className="py-2 md:py-3">
          <div className="container mx-auto max-w-[1140px] px-4 flex items-center justify-between">
            <div className="flex-1 lg:flex-none">
              <div className="h-[40px] md:h-[55px] w-[180px] bg-gray-200 animate-pulse rounded"></div>
            </div>
            <div className="flex items-center gap-2 md:gap-3">
              <div className="w-24 h-8 bg-gray-200 animate-pulse rounded"></div>
              <div className="w-24 h-8 bg-gray-200 animate-pulse rounded hidden md:block"></div>
            </div>
          </div>
        </nav>
      </header>
    );
  }

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-white shadow-[0_2px_10px_rgba(0,0,0,0.05)] border-b border-gray-100">
        <nav className="py-2 md:py-3">
          <div className="container mx-auto max-w-[1140px] px-4 flex items-center justify-between">
            {/* Logo Section */}
            <div className="flex-1 lg:flex-none">
              <a href="/" className="inline-block outline-none">
                {logoUrl ? (
                  <Image
                    src={logoUrl}
                    alt="Bookmytest Logo"
                    width={180}
                    height={55}
                    className="h-[40px] md:h-[55px] w-auto"
                    priority
                    unoptimized={true}
                  />
                ) : (
                  <div className="h-[40px] md:h-[55px] w-[180px] bg-gray-200 flex items-center justify-center text-xs text-gray-500">
                    Logo
                  </div>
                )}
              </a>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-2 md:gap-3">
              {/* Phone Number */}
              <a
                href={`tel:${cleanPhoneForTel(displayPhone)}`}
                className="flex items-center gap-1 md:gap-2 px-2 md:px-3 py-2 text-[#1e3a5f] font-bold text-xs md:text-base hover:text-[#c62828] no-underline"
              >
                <Phone className="w-3 h-3 md:w-5 md:h-5 text-[#1e3a5f]" />
                <span className="hidden sm:inline-block text-sm md:text-base font-mono">
                  {formatPhone(displayPhone)}
                </span>
              </a>

              {/* WhatsApp Button */}
              {displayWhatsapp ? (
                <a
                  href={`https://wa.me/${cleanPhoneForTel(displayWhatsapp)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden md:flex items-center gap-1.5 bg-[#25d366] text-white px-3 md:px-4 py-2 rounded-full text-xs md:text-sm font-bold hover:bg-[#1ebe5a]"
                >
                  <MessageCircle size={16} />
                  <span>WhatsApp</span>
                </a>
              ) : (
                <span className="hidden md:flex items-center gap-1.5 bg-gray-300 text-gray-500 px-3 md:px-4 py-2 rounded-full text-xs md:text-sm cursor-not-allowed">
                  <MessageCircle size={16} />
                  <span>WhatsApp</span>
                </span>
              )}

              {/* Admin Button */}
              {loggedIn ? (
                <a
                  href="/admin"
                  className="hidden md:flex items-center gap-2 bg-[#1e3a5f] text-white px-3 md:px-4 py-2 rounded text-xs md:text-sm font-bold hover:bg-[#16304f]"
                >
                  Admin 
                </a>
              ) : (
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="hidden md:flex items-center gap-2 bg-[#1e3a5f] text-white px-3 md:px-4 py-2 rounded text-xs md:text-sm font-bold hover:bg-[#16304f]"
                >
                  <LogIn size={16} />
                  Admin
                </button>
              )}
            </div>
          </div>
        </nav>
        
        {/* Debug Info */}
        <div className="absolute bottom-0 right-0 text-[10px] bg-blue-600 text-white px-2 py-0.5 rounded-tl z-50">
          📞: {displayPhone}
        </div>
      </header>

      <LoginModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} />
    </>
  );
};

export default Header;
