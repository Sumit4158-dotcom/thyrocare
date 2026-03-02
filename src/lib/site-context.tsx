"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface SiteInfo {
  phone: string;
  whatsappNumber: string;
  logoUrl: string;
  copyright: string;
}

export interface Banner {
  url: string;
  alt: string;
}

export interface Package {
  id: string;
  name: string;
  image: string;
  testCount: number;
  description: string;
  bookedCount: string;
  oldPrice: string;
  newPrice: string;
  offer: string | null;
}

export interface Testimonial {
  name: string;
  feedback: string;
  rating: number;
  image?: string;
}

export interface WhyChooseFeature {
  title: string;
  description: string;
  icon: string;
}

export interface SiteData {
  siteInfo: SiteInfo;
  banners: Banner[];
  packages: Package[];
  testimonials: Testimonial[];
  whyChooseUs: WhyChooseFeature[];
}

interface SiteContextType {
  data: SiteData;
  loading: boolean;
  error: string | null;
  refreshData: () => Promise<void>;
}

const defaultSiteData: SiteData = {
  siteInfo: {
    phone: "+91 80100 23023",
    whatsappNumber: "918010023023",
    logoUrl: "",
    copyright: "© 2024 Book My Test. All rights reserved."
  },
  banners: [],
  packages: [],
  testimonials: [],
  whyChooseUs: []
};

const SiteContext = createContext<SiteContextType | undefined>(undefined);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<SiteData>(defaultSiteData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      // Add cache busting parameter
      const response = await fetch(`/api/admin/data?t=${Date.now()}`);
      const result = await response.json();
      
      if (result.success) {
        console.log('Site data updated:', result.data.siteInfo);
        setData(result.data);
        setError(null);
      } else {
        console.error('Failed to fetch data:', result.error);
        setError('Failed to load data');
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      setError('Network error');
    } finally {
      setLoading(false);
    }
  };

  // Refresh data function
  const refreshData = async () => {
    await fetchData();
  };

  // Initial fetch
  useEffect(() => {
    fetchData();
  }, []);

  // Listen for storage events (for cross-tab updates)
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'site-data-updated') {
        fetchData();
      }
    };

    // Listen for custom event
    const handleCustomEvent = () => {
      fetchData();
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('admin-data-updated', handleCustomEvent);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('admin-data-updated', handleCustomEvent);
    };
  }, []);

  return (
    <SiteContext.Provider value={{ 
      data, 
      loading, 
      error, 
      refreshData
    }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSiteData() {
  const context = useContext(SiteContext);
  if (context === undefined) {
    throw new Error('useSiteData must be used within a SiteProvider');
  }
  return context;
}
