// Central site data store - edit from /admin panel

export type Package = {
  id: string;
  name: string;
  image: string;
  testCount: number;
  description: string;
  bookedCount: string;
  oldPrice: string;
  newPrice: string;
  offer: string | null;
};

export type Banner = {
  url: string;
  alt: string;
};

export type Testimonial = {
  name: string;
  feedback: string;
  rating: number;
};

export type WhyChooseFeature = {
  title: string;
  description: string;
  icon: string;
};

export type SiteInfo = {
  phone: string;
  whatsappNumber: string;
  logoUrl: string;
  copyright: string;
};

export type SiteData = {
  siteInfo: SiteInfo;
  banners: Banner[];
  packages: Package[];
  testimonials: Testimonial[];
  whyChooseUs: WhyChooseFeature[];
};

export const defaultSiteData: SiteData = {
  siteInfo: {
    phone: "+91 80100 23023",
    whatsappNumber: "918010023023",
    logoUrl:
      "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/images/05xpy0ex_ecglogo-1.png",
    copyright:
      "Copyright © 2024 Bookmytest. All rights reserved. Design By SD Web Solutions",
  },
  banners: [
    {
      url: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/images/banner-1-2.jpg",
      alt: "Launching Jaanch - Specialised Packages",
    },
    {
      url: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/images/banner-2-3.jpg",
      alt: "Health Checkup Banners",
    },
    {
      url: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/images/banner-3-4.jpg",
      alt: "Thyrocare Promotional Banner",
    },
  ],
  packages: [
    {
      id: "pkg_17",
      name: "DIABEFREELIFE MINI",
      image:
        "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/images/52xhxiko_yirdiabefreelife-mini-5.jpeg",
      testCount: 4,
      description: "",
      bookedCount: "55",
      oldPrice: "1299",
      newPrice: "599",
      offer: null,
    },
    {
      id: "pkg_1",
      name: "WELLNESS BASIC",
      image:
        "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/images/rqukud1y_ogiwellness-basic-6.jpeg",
      testCount: 66,
      description:
        "This package includes Vitamin Profile, Diabetes Profile, Thyroid, Lipid Profile, Liver Profile, Kidney Profile, Iron Deficiency Profile, CBC.",
      bookedCount: "50",
      oldPrice: "1299",
      newPrice: "999",
      offer: "1+1 Offer @ Rs 1798",
    },
    {
      id: "pkg_18",
      name: "HOLISTIC HEALTH ADVANCED",
      image:
        "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/images/cgqbgwwk_dfeholistic-health-advanced-7.jpeg",
      testCount: 71,
      description: "",
      bookedCount: "65",
      oldPrice: "1899",
      newPrice: "1299",
      offer: "1+1 Offer @ Rs 2598",
    },
    {
      id: "pkg_22",
      name: "COMPLETE HEALTH CHECK WITH VITAMINS",
      image:
        "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/images/syuja35z_4ekcheckup-vitamins-8.jpeg",
      testCount: 122,
      description: "",
      bookedCount: "0",
      oldPrice: "6000",
      newPrice: "1599",
      offer: "1+1 Offer @ Rs 2999",
    },
    {
      id: "pkg_23",
      name: "EXECUTIVE FULL BODY HEALTH CHECKUP",
      image:
        "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/images/rbfxudkt_upccouple-offer-9.jpeg",
      testCount: 127,
      description: "EXECUTIVE FULL BODY HEALTH CHECKUP",
      bookedCount: "30",
      oldPrice: "2200",
      newPrice: "1599",
      offer: "1+1 Offer @ Rs 2999",
    },
    {
      id: "pkg_19",
      name: "WELLNESS MALE PACKAGE",
      image:
        "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/images/xlhtx1ts_2wwsenior-male-10.jpeg",
      testCount: 127,
      description: "",
      bookedCount: "68",
      oldPrice: "5000",
      newPrice: "2399",
      offer: null,
    },
    {
      id: "pkg_20",
      name: "WELLNESS FEMALE PACKAGE",
      image:
        "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/images/i0aufkdt_x5g4-12.jpeg",
      testCount: 127,
      description: "",
      bookedCount: "72",
      oldPrice: "5000",
      newPrice: "2399",
      offer: null,
    },
    {
      id: "pkg_24",
      name: "AAROGYAM X",
      image:
        "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/images/e1w2w0cp_qvs3-13.jpeg",
      testCount: 139,
      description: "",
      bookedCount: "40",
      oldPrice: "7599",
      newPrice: "5299",
      offer: null,
    },
    {
      id: "pkg_21",
      name: "FOOD INTOLERANCE PROFILE",
      image:
        "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/images/enrk34jdfood-intolerance-profile-14.jpeg",
      testCount: 218,
      description: "",
      bookedCount: "25",
      oldPrice: "10999",
      newPrice: "6500",
      offer: null,
    },
  ],
  testimonials: [
    {
      name: "Sourav Dey",
      feedback:
        "Medical Representative who had came for collections of the blood sample was very polite in his behaviour and also on time collection of blood sample. And foremost the report was genuine and fast.",
      rating: 5,
    },
    {
      name: "Pahamza Pattur",
      feedback:
        "Service punctual as per appointment. Technician is well trained in sample collection and preservation. Reports posting is also very prompt.",
      rating: 5,
    },
    {
      name: "Cherukuru Venkataramanaiah",
      feedback:
        "Excellent system and no delays right from the placing order to till the results of blood samples received on line. I give references to my friends and relatives.",
      rating: 5,
    },
  ],
  whyChooseUs: [
    {
      title: "Free Sample Collection",
      description:
        "Our certified Phlebotomists will collect samples from the comfort of your doorstep.",
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/icons/icon-1-8.png",
    },
    {
      title: "Fully Automated Labs",
      description:
        "Our test centers share e-reports within 24-48 hours of sample collection.",
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/icons/icon-2-9.png",
    },
    {
      title: "'On-time' Mantra",
      description: "Report on-time, Home Collection in Less than 60 Mins",
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/icons/icon-3-10.png",
    },
    {
      title: "2000 mn+ Tests carried out",
      description:
        "With presence in over 500 cities, we are able to cater to most of our customers.",
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6723544e-04cd-42ab-9df0-c6782d91494a-bookmytest-in/assets/icons/icon-4-11.png",
    },
  ],
};
