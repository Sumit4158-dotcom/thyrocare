"use client";
import React from 'react';
import Image from 'next/image';

const Accreditations = () => {
  // Asset mapping based on section-specific assets provided
  const accreditationLogos = [
    {
      id: 'nabl',
      src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/images/iso-logo-1-16.png',
      alt: 'NABL Accreditation',
    },
    {
      id: 'cap',
      src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/images/iso-logo-2-17.png',
      alt: 'CAP Accredited',
    },
    {
      id: 'ngsp',
      src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/images/iso-logo-3-18.png',
      alt: 'NGSP Certification',
    },
    {
      id: 'iso',
      src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/images/iso-logo-4-19.png',
      alt: 'ISO 9001 Certification',
    },
    {
      id: 'icmr',
      src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/images/iso-logo-5-20.png',
      alt: 'ICMR Registered',
    },
  ];

  return (
    <section 
      id="accreditations" 
      className="section-padding bg-background relative overflow-hidden"
      style={{ 
        paddingTop: '60px', 
        paddingBottom: '60px',
        borderTop: '1px solid #f0f0f0'
      }}
    >
      {/* Background Pattern Match */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] pointer-events-none" />

      <div className="container relative z-10">
        <div className="row justify-center">
          <div className="col-md-12 text-center mb-8">
            <h2 
              className="text-[#1e3a5f] font-bold" 
              style={{ 
                fontSize: '2rem', 
                lineHeight: '1.2', 
                marginBottom: '40px',
                fontFamily: 'var(--font-display)'
              }}
            >
              Our Accreditations
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12 lg:gap-16">
          {accreditationLogos.map((logo) => (
            <div 
              key={logo.id} 
              className="flex items-center justify-center transition-transform hover:scale-105 duration-300"
              style={{
                width: '120px',
                height: '120px',
                borderRadius: '50%',
                backgroundColor: '#ffffff',
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.05)',
                padding: '10px',
                border: '1px solid #eeeeee'
              }}
            >
              <div className="relative w-full h-full">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  fill
                  style={{ objectFit: 'contain' }}
                  className="p-1"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};

export default Accreditations;