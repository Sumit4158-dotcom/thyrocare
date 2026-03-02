"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { 
  Plus, Trash2, Save, ArrowLeft, GripVertical, Edit2, 
  Check, X, Upload, Image as ImageIcon, LogOut, Calendar,
  Eye, Phone, Mail, MapPin, Clock, Filter, Search, ChevronLeft, ChevronRight,
  Users, FileText, AlertCircle
} from "lucide-react";
import { isLoggedIn, getCurrentUser, logout, AdminUser } from "@/lib/auth";
import { useSiteData } from "@/lib/site-context";

// Types
interface SiteInfo {
  phone: string;
  whatsappNumber: string;
  logoUrl: string;
  copyright: string;
}

interface Banner {
  url: string;
  alt: string;
  file?: File | null;
}

interface Package {
  id: string;
  name: string;
  image: string;
  imageFile?: File | null;
  testCount: number;
  description: string;
  bookedCount: string;
  oldPrice: string;
  newPrice: string;
  offer: string | null;
}

interface Testimonial {
  name: string;
  feedback: string;
  rating: number;
  image?: string;
  imageFile?: File | null;
}

interface WhyChooseFeature {
  title: string;
  description: string;
  icon: string;
  iconFile?: File | null;
}

interface Booking {
  id: number;
  package: string;
  persons: number;
  mobile: string;
  email?: string;
  address?: string;
  pincode?: string;
  appointment_date?: string;
  appointment_time?: string;
  report_type?: string;
  remark?: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  created_at: string;
  updated_at: string;
}

interface SiteData {
  siteInfo: SiteInfo;
  banners: Banner[];
  packages: Package[];
  testimonials: Testimonial[];
  whyChooseUs: WhyChooseFeature[];
}

type Tab = "site" | "banners" | "packages" | "testimonials" | "why" | "bookings";

function generateId() {
  return "pkg_" + Math.random().toString(36).slice(2, 9);
}

export default function AdminPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>("site");
  const [savedMsg, setSavedMsg] = useState("");
  const [loading, setLoading] = useState(true);
  const [authChecked, setAuthChecked] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [user, setUser] = useState<AdminUser | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [local, setLocal] = useState<SiteData>({
    siteInfo: {
      phone: "",
      whatsappNumber: "",
      logoUrl: "",
      copyright: ""
    },
    banners: [],
    packages: [],
    testimonials: [],
    whyChooseUs: []
  });

  // Booking state
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingFilters, setBookingFilters] = useState({
    status: 'all',
    search: '',
    fromDate: '',
    toDate: ''
  });
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [updatingBooking, setUpdatingBooking] = useState(false);
  const [bookingPagination, setBookingPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    pages: 1
  });

  // Get site context refresh function
  const { refreshData: refreshSiteData } = useSiteData();

  // Check authentication first
  useEffect(() => {
    const checkAuth = () => {
      const loggedIn = isLoggedIn();
      
      if (!loggedIn) {
        console.log('Not authenticated, redirecting to home');
        router.push('/');
        return;
      }
      
      const currentUser = getCurrentUser();
      if (!currentUser) {
        console.log('No user data, redirecting to home');
        router.push('/');
        return;
      }
      
      setUser(currentUser);
      setAuthChecked(true);
      console.log('Authentication successful for:', currentUser.username);
    };
    
    checkAuth();
  }, [router]);

  // Load data from MySQL API only after auth check
  useEffect(() => {
    if (authChecked) {
      fetchData();
    }
  }, [authChecked]);

  // Fetch bookings when tab is active or filters change
  useEffect(() => {
    if (authChecked && activeTab === 'bookings') {
      fetchBookings();
    }
  }, [authChecked, activeTab, bookingFilters, bookingPagination.page]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/admin/data?t=${Date.now()}`);
      const result = await response.json();
      
      if (result.success) {
        setLocal({
          siteInfo: result.data.siteInfo,
          banners: result.data.banners || [],
          packages: result.data.packages || [],
          testimonials: result.data.testimonials || [],
          whyChooseUs: result.data.whyChooseUs || []
        });
      } else {
        console.error('Failed to fetch data:', result.error);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchBookings = async () => {
    try {
      setBookingLoading(true);
      const params = new URLSearchParams({
        page: bookingPagination.page.toString(),
        limit: bookingPagination.limit.toString(),
        ...(bookingFilters.status !== 'all' && { status: bookingFilters.status }),
        ...(bookingFilters.search && { search: bookingFilters.search }),
        ...(bookingFilters.fromDate && { fromDate: bookingFilters.fromDate }),
        ...(bookingFilters.toDate && { toDate: bookingFilters.toDate })
      });

      console.log('Fetching bookings with params:', params.toString());

      const response = await fetch(`/api/admin/bookings?${params}`);
      const result = await response.json();
      
      if (result.success) {
        console.log('Bookings fetched:', result.data);
        setBookings(result.data);
        setBookingPagination(prev => ({
          ...prev,
          total: result.pagination.total,
          pages: result.pagination.pages
        }));
      } else {
        console.error('Failed to fetch bookings:', result.error);
      }
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setBookingLoading(false);
    }
  };

  const updateBookingStatus = async (id: number, data: Partial<Booking>) => {
    setUpdatingBooking(true);
    try {
      const response = await fetch(`/api/admin/bookings/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      
      const result = await response.json();
      
      if (result.success) {
        await fetchBookings();
        setShowBookingModal(false);
        setSavedMsg("Booking updated successfully!");
        setTimeout(() => setSavedMsg(""), 2000);
      } else {
        alert('Error updating booking: ' + result.error);
      }
    } catch (error) {
      console.error('Error updating booking:', error);
      alert('Failed to update booking');
    } finally {
      setUpdatingBooking(false);
    }
  };

  // Handle logout
  const handleLogout = () => {
    logout();
  };

  // Image upload function
  const uploadImage = async (file: File): Promise<string> => {
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();
      
      if (result.success) {
        return result.url;
      } else {
        throw new Error(result.error || 'Upload failed');
      }
    } catch (error) {
      console.error('Upload error:', error);
      throw error;
    } finally {
      setUploading(false);
    }
  };

  const save = async () => {
    try {
      setUploading(true);
      
      const updatedLocal = { ...local };

      // Upload banner images
      for (let i = 0; i < updatedLocal.banners.length; i++) {
        const banner = updatedLocal.banners[i];
        if (banner.file) {
          const url = await uploadImage(banner.file);
          updatedLocal.banners[i].url = url;
          delete updatedLocal.banners[i].file;
        }
      }

      // Upload package images
      for (let i = 0; i < updatedLocal.packages.length; i++) {
        const pkg = updatedLocal.packages[i];
        if (pkg.imageFile) {
          const url = await uploadImage(pkg.imageFile);
          updatedLocal.packages[i].image = url;
          delete updatedLocal.packages[i].imageFile;
        }
      }

      // Upload testimonial images
      for (let i = 0; i < updatedLocal.testimonials.length; i++) {
        const testimonial = updatedLocal.testimonials[i];
        if (testimonial.imageFile) {
          const url = await uploadImage(testimonial.imageFile);
          updatedLocal.testimonials[i].image = url;
          delete updatedLocal.testimonials[i].imageFile;
        }
      }

      // Upload why choose us icons
      for (let i = 0; i < updatedLocal.whyChooseUs.length; i++) {
        const feature = updatedLocal.whyChooseUs[i];
        if (feature.iconFile) {
          const url = await uploadImage(feature.iconFile);
          updatedLocal.whyChooseUs[i].icon = url;
          delete updatedLocal.whyChooseUs[i].iconFile;
        }
      }

      // Save to database
      const response = await fetch('/api/admin/save', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedLocal),
      });

      const result = await response.json();

      if (result.success) {
        setSavedMsg("Saved! Updating website...");
        
        await fetchData();
        await refreshSiteData();
        
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('admin-data-updated'));
          localStorage.setItem('site-data-updated', Date.now().toString());
        }
        
        setTimeout(() => setSavedMsg(""), 2000);
      } else {
        setSavedMsg("Error saving!");
        setTimeout(() => setSavedMsg(""), 2000);
      }
    } catch (error) {
      console.error('Error saving data:', error);
      setSavedMsg("Error saving!");
      setTimeout(() => setSavedMsg(""), 2000);
    } finally {
      setUploading(false);
    }
  };

  const reset = () => {
    fetchData();
  };

  const handleFileSelect = (file: File, callback: (url: string, file: File) => void) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      callback(reader.result as string, file);
    };
    reader.readAsDataURL(file);
  };

  // --- Site Info helpers ---
  const setSiteInfo = (key: keyof SiteInfo, val: string) => {
    setLocal((prev) => ({
      ...prev,
      siteInfo: { ...prev.siteInfo, [key]: val },
    }));
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file, (url, fileObj) => {
        setLocal((prev) => ({
          ...prev,
          siteInfo: { ...prev.siteInfo, logoUrl: url },
        }));
      });
    }
  };

  // --- Banners ---
  const addBanner = () => {
    setLocal((prev) => ({
      ...prev,
      banners: [...prev.banners, { url: "", alt: "", file: null }],
    }));
  };
  
  const updateBanner = (i: number, key: keyof Banner, val: string) => {
    setLocal((prev) => {
      const banners = [...prev.banners];
      banners[i] = { ...banners[i], [key]: val };
      return { ...prev, banners };
    });
  };

  const handleBannerImageUpload = (i: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file, (url, fileObj) => {
        setLocal((prev) => {
          const banners = [...prev.banners];
          banners[i] = { ...banners[i], url, file: fileObj };
          return { ...prev, banners };
        });
      });
    }
  };
  
  const removeBanner = (i: number) => {
    setLocal((prev) => ({
      ...prev,
      banners: prev.banners.filter((_, idx) => idx !== i),
    }));
  };

  // --- Packages ---
  const addPackage = () => {
    const newPkg: Package = {
      id: generateId(),
      name: "NEW PACKAGE",
      image: "",
      imageFile: null,
      testCount: 0,
      description: "",
      bookedCount: "0",
      oldPrice: "0",
      newPrice: "0",
      offer: null,
    };
    setLocal((prev) => ({ ...prev, packages: [...prev.packages, newPkg] }));
  };
  
  const updatePackage = (i: number, key: keyof Package, val: string | number | null) => {
    setLocal((prev) => {
      const packages = [...prev.packages];
      packages[i] = { ...packages[i], [key]: val } as Package;
      return { ...prev, packages };
    });
  };

  const handlePackageImageUpload = (i: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file, (url, fileObj) => {
        setLocal((prev) => {
          const packages = [...prev.packages];
          packages[i] = { ...packages[i], image: url, imageFile: fileObj };
          return { ...prev, packages };
        });
      });
    }
  };
  
  const removePackage = (i: number) => {
    setLocal((prev) => ({ ...prev, packages: prev.packages.filter((_, idx) => idx !== i) }));
  };
  
  const movePackage = (i: number, dir: -1 | 1) => {
    setLocal((prev) => {
      const packages = [...prev.packages];
      const j = i + dir;
      if (j < 0 || j >= packages.length) return prev;
      [packages[i], packages[j]] = [packages[j], packages[i]];
      return { ...prev, packages };
    });
  };

  // --- Testimonials ---
  const addTestimonial = () => {
    setLocal((prev) => ({
      ...prev,
      testimonials: [...prev.testimonials, { name: "", feedback: "", rating: 5, image: "", imageFile: null }],
    }));
  };
  
  const updateTestimonial = (i: number, key: keyof Testimonial, val: string | number) => {
    setLocal((prev) => {
      const testimonials = [...prev.testimonials];
      testimonials[i] = { ...testimonials[i], [key]: val } as Testimonial;
      return { ...prev, testimonials };
    });
  };

  const handleTestimonialImageUpload = (i: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file, (url, fileObj) => {
        setLocal((prev) => {
          const testimonials = [...prev.testimonials];
          testimonials[i] = { ...testimonials[i], image: url, imageFile: fileObj };
          return { ...prev, testimonials };
        });
      });
    }
  };
  
  const removeTestimonial = (i: number) => {
    setLocal((prev) => ({ ...prev, testimonials: prev.testimonials.filter((_, idx) => idx !== i) }));
  };

  // --- Why Choose Us ---
  const addFeature = () => {
    setLocal((prev) => ({
      ...prev,
      whyChooseUs: [...prev.whyChooseUs, { title: "", description: "", icon: "", iconFile: null }],
    }));
  };
  
  const updateFeature = (i: number, key: keyof WhyChooseFeature, val: string) => {
    setLocal((prev) => {
      const whyChooseUs = [...prev.whyChooseUs];
      whyChooseUs[i] = { ...whyChooseUs[i], [key]: val };
      return { ...prev, whyChooseUs };
    });
  };

  const handleFeatureIconUpload = (i: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file, (url, fileObj) => {
        setLocal((prev) => {
          const whyChooseUs = [...prev.whyChooseUs];
          whyChooseUs[i] = { ...whyChooseUs[i], icon: url, iconFile: fileObj };
          return { ...prev, whyChooseUs };
        });
      });
    }
  };
  
  const removeFeature = (i: number) => {
    setLocal((prev) => ({ ...prev, whyChooseUs: prev.whyChooseUs.filter((_, idx) => idx !== i) }));
  };

  const tabs: { id: Tab; label: string }[] = [
    { id: "site", label: "Site Info" },
    { id: "banners", label: "Banners" },
    { id: "packages", label: "Packages" },
    { id: "testimonials", label: "Testimonials" },
    { id: "why", label: "Why Choose Us" },
    { id: "bookings", label: "Bookings" },
  ];

  const getStatusBadge = (status: string) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      confirmed: 'bg-green-100 text-green-800 border-green-200',
      cancelled: 'bg-red-100 text-red-800 border-red-200',
      completed: 'bg-purple-100 text-purple-800 border-purple-200'
    };
    return colors[status as keyof typeof colors] || colors.pending;
  };

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatAppointmentDate = (dateStr?: string) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  // Show loading while checking auth or loading data
  if (!authChecked || loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1e3a5f] mx-auto"></div>
          <p className="mt-4 text-gray-600">
            {!authChecked ? 'Checking authentication...' : 'Loading data...'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Top Bar */}
      <div className="bg-[#1e3a5f] text-white px-6 py-4 flex items-center justify-between shadow-lg sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <a href="/" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors text-sm">
            <ArrowLeft size={16} />
            Back to Site
          </a>
          <div className="w-px h-5 bg-white/20" />
          <h1 className="text-lg font-bold">Admin Panel</h1>
          {user && (
            <span className="text-xs bg-white/10 px-2 py-1 rounded-full hidden md:block">
              {user.username} ({user.role})
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          {(uploading || savedMsg) && (
            <span className={`text-sm font-semibold flex items-center gap-1 ${
              uploading ? "text-yellow-300" : savedMsg.includes("Error") ? "text-red-300" : "text-green-300"
            }`}>
              {uploading ? (
                <>
                  <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white"></div>
                  Uploading...
                </>
              ) : (
                <>
                  <Check size={14} /> {savedMsg}
                </>
              )}
            </span>
          )}
          <button
            onClick={reset}
            className="px-4 py-1.5 rounded border border-white/30 text-sm hover:bg-white/10 transition-colors"
          >
            Reset
          </button>
          <button
            onClick={save}
            disabled={uploading}
            className="flex items-center gap-2 bg-[#c62828] hover:bg-[#b71c1c] px-5 py-1.5 rounded font-bold text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save size={14} />
            {uploading ? 'Saving...' : 'Save Changes'}
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-1.5 rounded font-bold text-sm transition-colors"
            title="Logout"
          >
            <LogOut size={14} />
            <span className="hidden md:inline">Logout</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex gap-1 bg-white rounded-xl p-1.5 shadow-sm border border-gray-200 mb-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 min-w-[100px] py-2.5 px-4 rounded-lg text-sm font-semibold transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? "bg-[#1e3a5f] text-white shadow"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {tab.label}
              {tab.id === 'bookings' && bookings.length > 0 && (
                <span className="ml-2 bg-red-500 text-white px-2 py-0.5 rounded-full text-xs">
                  {bookings.length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Site Info Tab */}
        {activeTab === "site" && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-[#1e3a5f] mb-6">Site Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Field label="Phone Number">
                <input
                  className="input-style"
                  value={local.siteInfo.phone}
                  onChange={(e) => setSiteInfo("phone", e.target.value)}
                  placeholder="+91 80100 23023"
                />
              </Field>
              <Field label="WhatsApp Number">
                <input
                  className="input-style"
                  value={local.siteInfo.whatsappNumber}
                  onChange={(e) => setSiteInfo("whatsappNumber", e.target.value)}
                  placeholder="918010023023"
                />
              </Field>
              <Field label="Logo" className="md:col-span-2">
                <div className="flex items-start gap-4">
                  <div className="flex-1">
                    <input
                      className="input-style"
                      value={local.siteInfo.logoUrl}
                      onChange={(e) => setSiteInfo("logoUrl", e.target.value)}
                      placeholder="Logo URL"
                    />
                  </div>
                  <div className="relative">
                    <input
                      type="file"
                      id="logo-upload"
                      accept="image/*"
                      onChange={handleLogoUpload}
                      className="hidden"
                    />
                    <label
                      htmlFor="logo-upload"
                      className="flex items-center gap-2 bg-[#1e3a5f] text-white px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer hover:bg-[#16304f] transition-colors"
                    >
                      <Upload size={16} />
                      Upload
                    </label>
                  </div>
                </div>
                {local.siteInfo.logoUrl && (
                  <div className="mt-4">
                    <img src={local.siteInfo.logoUrl} alt="Logo" className="h-20 w-auto object-contain border rounded p-2" />
                  </div>
                )}
              </Field>
              <Field label="Copyright" className="md:col-span-2">
                <input
                  className="input-style"
                  value={local.siteInfo.copyright}
                  onChange={(e) => setSiteInfo("copyright", e.target.value)}
                />
              </Field>
            </div>
          </div>
        )}

        {/* Banners Tab */}
        {activeTab === "banners" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-[#1e3a5f]">Hero Banners</h2>
              <button onClick={addBanner} className="btn-add">
                <Plus size={16} /> Add Banner
              </button>
            </div>
            {local.banners.map((banner, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
                <div className="flex justify-between mb-4">
                  <h3 className="font-semibold">Banner #{i + 1}</h3>
                  <button onClick={() => removeBanner(i)} className="text-red-600 hover:text-red-800">
                    <Trash2 size={18} />
                  </button>
                </div>
                <div className="grid gap-4">
                  <Field label="Image URL">
                    <input
                      className="input-style"
                      value={banner.url}
                      onChange={(e) => updateBanner(i, "url", e.target.value)}
                      placeholder="https://..."
                    />
                  </Field>
                  <Field label="Alt Text">
                    <input
                      className="input-style"
                      value={banner.alt}
                      onChange={(e) => updateBanner(i, "alt", e.target.value)}
                      placeholder="Alt text"
                    />
                  </Field>
                  {banner.url && (
                    <img src={banner.url} alt={banner.alt} className="max-h-40 object-cover rounded" />
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Packages Tab */}
        {activeTab === "packages" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-[#1e3a5f]">Packages</h2>
              <button onClick={addPackage} className="btn-add">
                <Plus size={16} /> Add Package
              </button>
            </div>
            {local.packages.map((pkg, i) => (
              <PackageEditor
                key={pkg.id}
                pkg={pkg}
                index={i}
                total={local.packages.length}
                onUpdate={(key, val) => updatePackage(i, key, val)}
                onRemove={() => removePackage(i)}
                onMove={(dir) => movePackage(i, dir)}
                onImageUpload={(e) => handlePackageImageUpload(i, e)}
              />
            ))}
          </div>
        )}

        {/* Testimonials Tab */}
        {activeTab === "testimonials" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-[#1e3a5f]">Testimonials</h2>
              <button onClick={addTestimonial} className="btn-add">
                <Plus size={16} /> Add Testimonial
              </button>
            </div>
            {local.testimonials.map((t, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
                <div className="flex justify-between mb-4">
                  <h3 className="font-semibold">{t.name || 'New Testimonial'}</h3>
                  <button onClick={() => removeTestimonial(i)} className="text-red-600 hover:text-red-800">
                    <Trash2 size={18} />
                  </button>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <Field label="Name">
                    <input
                      className="input-style"
                      value={t.name}
                      onChange={(e) => updateTestimonial(i, "name", e.target.value)}
                    />
                  </Field>
                  <Field label="Rating">
                    <select
                      className="input-style"
                      value={t.rating}
                      onChange={(e) => updateTestimonial(i, "rating", parseInt(e.target.value))}
                    >
                      {[1,2,3,4,5].map(r => <option key={r} value={r}>{r} Star</option>)}
                    </select>
                  </Field>
                  <Field label="Feedback" className="md:col-span-2">
                    <textarea
                      className="input-style"
                      value={t.feedback}
                      onChange={(e) => updateTestimonial(i, "feedback", e.target.value)}
                      rows={3}
                    />
                  </Field>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Why Choose Us Tab */}
        {activeTab === "why" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-[#1e3a5f]">Why Choose Us</h2>
              <button onClick={addFeature} className="btn-add">
                <Plus size={16} /> Add Feature
              </button>
            </div>
            {local.whyChooseUs.map((f, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
                <div className="flex justify-between mb-4">
                  <h3 className="font-semibold">{f.title || 'New Feature'}</h3>
                  <button onClick={() => removeFeature(i)} className="text-red-600 hover:text-red-800">
                    <Trash2 size={18} />
                  </button>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <Field label="Title">
                    <input
                      className="input-style"
                      value={f.title}
                      onChange={(e) => updateFeature(i, "title", e.target.value)}
                    />
                  </Field>
                  <Field label="Icon URL">
                    <input
                      className="input-style"
                      value={f.icon}
                      onChange={(e) => updateFeature(i, "icon", e.target.value)}
                    />
                  </Field>
                  <Field label="Description" className="md:col-span-2">
                    <textarea
                      className="input-style"
                      value={f.description}
                      onChange={(e) => updateFeature(i, "description", e.target.value)}
                      rows={3}
                    />
                  </Field>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bookings Tab */}
        {activeTab === "bookings" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-[#1e3a5f]">Booking Management</h2>
            
            {/* Filters */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Search</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Mobile, Email, Package..."
                      value={bookingFilters.search}
                      onChange={(e) => setBookingFilters(prev => ({ ...prev, search: e.target.value, page: 1 }))}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1e3a5f] focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Status</label>
                  <select
                    value={bookingFilters.status}
                    onChange={(e) => setBookingFilters(prev => ({ ...prev, status: e.target.value, page: 1 }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1e3a5f] focus:border-transparent"
                  >
                    <option value="all">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">From Date</label>
                  <input
                    type="date"
                    value={bookingFilters.fromDate}
                    onChange={(e) => setBookingFilters(prev => ({ ...prev, fromDate: e.target.value, page: 1 }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1e3a5f] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">To Date</label>
                  <input
                    type="date"
                    value={bookingFilters.toDate}
                    onChange={(e) => setBookingFilters(prev => ({ ...prev, toDate: e.target.value, page: 1 }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1e3a5f] focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Bookings Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">ID</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Package</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Customer Details</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Appointment</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Created</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {bookingLoading ? (
                      <tr>
                        <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                          <div className="flex justify-center items-center gap-2">
                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-[#1e3a5f]"></div>
                            Loading bookings...
                          </div>
                        </td>
                      </tr>
                    ) : bookings.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                          <AlertCircle className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                          No bookings found
                        </td>
                      </tr>
                    ) : (
                      bookings.map((booking) => (
                        <tr key={booking.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 text-sm font-medium text-gray-900">#{booking.id}</td>
                          <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">
                            {booking.package}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex flex-col gap-1">
                              <div className="flex items-center gap-1 text-sm">
                                <Phone className="w-3 h-3 text-gray-400" />
                                <span className="font-medium">{booking.mobile}</span>
                              </div>
                              {booking.email && (
                                <div className="flex items-center gap-1 text-xs text-gray-500">
                                  <Mail className="w-3 h-3" />
                                  <span className="truncate max-w-[200px]">{booking.email}</span>
                                </div>
                              )}
                              {booking.persons && (
                                <div className="flex items-center gap-1 text-xs text-gray-500">
                                  <Users className="w-3 h-3" />
                                  <span>{booking.persons} persons</span>
                                </div>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex flex-col gap-1">
                              <div className="flex items-center gap-1 text-sm">
                                <Calendar className="w-3 h-3 text-gray-400" />
                                <span>{formatAppointmentDate(booking.appointment_date)}</span>
                              </div>
                              <div className="flex items-center gap-1 text-xs text-gray-500">
                                <Clock className="w-3 h-3" />
                                <span>{booking.appointment_time}</span>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusBadge(booking.status)}`}>
                              {booking.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-500">
                            {new Date(booking.created_at).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4">
                            <button
                              onClick={() => {
                                setSelectedBooking(booking);
                                setShowBookingModal(true);
                              }}
                              className="text-[#1e3a5f] hover:text-[#c62828] transition-colors"
                              title="View Details"
                            >
                              <Eye size={18} />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {bookingPagination.pages > 1 && (
                <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
                  <div className="text-sm text-gray-600">
                    Showing {((bookingPagination.page - 1) * bookingPagination.limit) + 1} to{' '}
                    {Math.min(bookingPagination.page * bookingPagination.limit, bookingPagination.total)} of{' '}
                    {bookingPagination.total} results
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setBookingPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                      disabled={bookingPagination.page === 1}
                      className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      onClick={() => setBookingPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                      disabled={bookingPagination.page === bookingPagination.pages}
                      className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Bottom save button - hide on bookings tab */}
        {activeTab !== 'bookings' && (
          <div className="mt-8 flex justify-end gap-3">
            <button onClick={reset} className="px-6 py-2 rounded-lg border border-gray-300 text-sm font-semibold hover:bg-gray-100">
              Reset Changes
            </button>
            <button onClick={save} disabled={uploading} className="flex items-center gap-2 bg-[#c62828] hover:bg-[#b71c1c] text-white px-6 py-2 rounded-lg font-bold text-sm disabled:opacity-50">
              {uploading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  Saving...
                </>
              ) : (
                <>
                  <Save size={16} />
                  Save All Changes
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Booking Details Modal */}
      {showBookingModal && selectedBooking && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowBookingModal(false)} />
          
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden mx-4">
            <div className="bg-[#1e3a5f] text-white px-6 py-4 flex items-center justify-between sticky top-0">
              <h2 className="text-xl font-bold">Booking Details #{selectedBooking.id}</h2>
              <button onClick={() => setShowBookingModal(false)} className="text-white/80 hover:text-white">
                <X size={20} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
              {/* Status Badge */}
              <div className="flex justify-between items-start mb-6">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold border ${getStatusBadge(selectedBooking.status)}`}>
                  {selectedBooking.status.toUpperCase()}
                </span>
                <span className="text-sm text-gray-500">
                  Booked: {formatDate(selectedBooking.created_at)}
                </span>
              </div>

              {/* Customer Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-4">
                  <h3 className="font-semibold text-[#1e3a5f] text-lg border-b pb-2">Contact Information</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <Phone className="w-5 h-5 text-gray-400 mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm text-gray-600">Mobile Number</p>
                        <p className="font-medium text-lg">{selectedBooking.mobile}</p>
                      </div>
                    </div>
                    
                    {selectedBooking.email && (
                      <div className="flex items-start gap-3">
                        <Mail className="w-5 h-5 text-gray-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm text-gray-600">Email Address</p>
                          <p className="font-medium">{selectedBooking.email}</p>
                        </div>
                      </div>
                    )}

                    <div className="flex items-start gap-3">
                      <Users className="w-5 h-5 text-gray-400 mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm text-gray-600">Number of Persons</p>
                        <p className="font-medium">{selectedBooking.persons}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-[#1e3a5f] text-lg border-b pb-2">Location Details</h3>
                  <div className="space-y-3">
                    {selectedBooking.address && (
                      <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-gray-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm text-gray-600">Address</p>
                          <p className="font-medium">{selectedBooking.address}</p>
                          {selectedBooking.pincode && (
                            <p className="text-sm text-gray-600 mt-1">Pincode: {selectedBooking.pincode}</p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Booking Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-4">
                  <h3 className="font-semibold text-[#1e3a5f] text-lg border-b pb-2">Package Details</h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-600">Package Name</p>
                      <p className="font-medium">{selectedBooking.package}</p>
                    </div>
                    
                    {selectedBooking.report_type && (
                      <div>
                        <p className="text-sm text-gray-600">Report Type</p>
                        <p className="font-medium">{selectedBooking.report_type}</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-[#1e3a5f] text-lg border-b pb-2">Appointment Details</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <Calendar className="w-5 h-5 text-gray-400 mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm text-gray-600">Date</p>
                        <p className="font-medium">{formatAppointmentDate(selectedBooking.appointment_date)}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-gray-400 mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm text-gray-600">Time</p>
                        <p className="font-medium">{selectedBooking.appointment_time}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Remark */}
              {selectedBooking.remark && (
                <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1 flex items-center gap-1">
                    <FileText className="w-4 h-4" />
                    Customer Remark
                  </p>
                  <p className="text-gray-800">{selectedBooking.remark}</p>
                </div>
              )}

              {/* Update Status */}
              <div className="border-t pt-6">
                <h3 className="font-semibold text-[#1e3a5f] text-lg mb-4">Update Booking Status</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-1">Status</label>
                    <select
                      value={selectedBooking.status}
                      onChange={(e) => setSelectedBooking(prev => prev ? { ...prev, status: e.target.value as any } : null)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1e3a5f] focus:border-transparent"
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end gap-3">
                  <button
                    onClick={() => setShowBookingModal(false)}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => updateBookingStatus(selectedBooking.id, { status: selectedBooking.status })}
                    disabled={updatingBooking}
                    className="flex items-center gap-2 bg-[#1e3a5f] text-white px-6 py-2 rounded-lg hover:bg-[#16304f] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {updatingBooking ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        Updating...
                      </>
                    ) : (
                      <>
                        <Check size={16} />
                        Update Status
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .input-style {
          width: 100%;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          padding: 8px 12px;
          font-size: 14px;
          outline: none;
          transition: border-color 0.15s, box-shadow 0.15s;
          font-family: inherit;
          background: white;
        }
        .input-style:focus {
          border-color: #1e3a5f;
          box-shadow: 0 0 0 3px rgba(30,58,95,0.08);
        }
        .btn-add {
          display: flex;
          align-items: center;
          gap: 6px;
          background: #1e3a5f;
          color: white;
          border: none;
          border-radius: 8px;
          padding: 8px 16px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.15s;
        }
        .btn-add:hover { background: #16304f; }
      `}</style>
    </div>
  );
}

// Package Editor Component
function PackageEditor({
  pkg,
  index,
  total,
  onUpdate,
  onRemove,
  onMove,
  onImageUpload,
}: {
  pkg: Package;
  index: number;
  total: number;
  onUpdate: (key: keyof Package, val: string | number | null) => void;
  onRemove: () => void;
  onMove: (dir: -1 | 1) => void;
  onImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="flex items-center gap-3 p-4 cursor-pointer hover:bg-gray-50" onClick={() => setExpanded(!expanded)}>
        <div className="flex flex-col gap-1">
          <button onClick={(e) => { e.stopPropagation(); onMove(-1); }} disabled={index === 0} className="text-gray-400 hover:text-gray-600 disabled:opacity-20">▲</button>
          <button onClick={(e) => { e.stopPropagation(); onMove(1); }} disabled={index === total - 1} className="text-gray-400 hover:text-gray-600 disabled:opacity-20">▼</button>
        </div>
        {pkg.image ? (
          <img src={pkg.image} alt={pkg.name} className="w-16 h-12 object-cover rounded border" />
        ) : (
          <div className="w-16 h-12 bg-gray-100 rounded border flex items-center justify-center">
            <ImageIcon size={20} className="text-gray-400" />
          </div>
        )}
        <div className="flex-1">
          <p className="font-bold text-[#1e3a5f]">{pkg.name || "Untitled Package"}</p>
          <p className="text-xs text-gray-500">₹{pkg.newPrice} · {pkg.testCount} tests</p>
        </div>
        <span className="text-xs text-gray-400">{expanded ? "▲" : "▼"}</span>
        <button onClick={(e) => { e.stopPropagation(); onRemove(); }} className="text-red-600 hover:text-red-800">
          <Trash2 size={18} />
        </button>
      </div>
      {expanded && (
        <div className="border-t p-5">
          <div className="grid grid-cols-2 gap-4">
            <Field label="Name" className="col-span-2">
              <input className="input-style" value={pkg.name} onChange={(e) => onUpdate("name", e.target.value)} />
            </Field>
            <Field label="Image" className="col-span-2">
              <div className="flex gap-4">
                <input className="input-style flex-1" value={pkg.image} onChange={(e) => onUpdate("image", e.target.value)} />
                <input type="file" id={`pkg-${index}`} accept="image/*" onChange={onImageUpload} className="hidden" />
                <label htmlFor={`pkg-${index}`} className="bg-[#1e3a5f] text-white px-4 py-2 rounded cursor-pointer">Upload</label>
              </div>
            </Field>
            <Field label="Tests">
              <input type="number" className="input-style" value={pkg.testCount} onChange={(e) => onUpdate("testCount", parseInt(e.target.value) || 0)} />
            </Field>
            <Field label="Booked">
              <input className="input-style" value={pkg.bookedCount} onChange={(e) => onUpdate("bookedCount", e.target.value)} />
            </Field>
            <Field label="Old Price">
              <input className="input-style" value={pkg.oldPrice} onChange={(e) => onUpdate("oldPrice", e.target.value)} />
            </Field>
            <Field label="New Price">
              <input className="input-style" value={pkg.newPrice} onChange={(e) => onUpdate("newPrice", e.target.value)} />
            </Field>
            <Field label="Description" className="col-span-2">
              <textarea className="input-style" value={pkg.description} onChange={(e) => onUpdate("description", e.target.value)} rows={3} />
            </Field>
            <Field label="Offer" className="col-span-2">
              <input className="input-style" value={pkg.offer || ''} onChange={(e) => onUpdate("offer", e.target.value || null)} />
            </Field>
          </div>
        </div>
      )}
    </div>
  );
}

// Field Component
function Field({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">{label}</label>
      {children}
    </div>
  );
}
