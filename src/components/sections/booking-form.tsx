"use client";
import React, { useState } from "react";
import { CheckCircle, AlertCircle, Loader2 } from "lucide-react";

interface FormData {
  package: string;
  persons: string;
  mobile: string;
  email: string;
  address: string;
  pincode: string;
  appointment_date: string;
  appointment_time: string;
  report_type: string;
  remark: string;
}

interface FormErrors {
  package?: string;
  persons?: string;
  mobile?: string;
  email?: string;
  address?: string;
  pincode?: string;
  appointment_date?: string;
  appointment_time?: string;
}

const BookingForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    package: "",
    persons: "",
    mobile: "",
    email: "",
    address: "",
    pincode: "",
    appointment_date: "",
    appointment_time: "",
    report_type: "Hard copy Reports not required. No extra charges",
    remark: ""
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });

  // Package options - ideally should come from database
  const packageOptions = [
    "DIABEFREELIFE MINI",
    "WELLNESS BASIC",
    "HOLISTIC HEALTH ADVANCED",
    "COMPLETE HEALTH CHECK WITH VITAMINS",
    "EXECUTIVE FULL BODY HEALTH CHECKUP",
    "WELLNESS MALE PACKAGE",
    "WELLNESS FEMALE PACKAGE",
    "AAROGYAM X",
    "AAROGYAM XL",
    "FOOD INTOLERANCE PROFILE"
  ];

  // Time slots
  const timeSlots = [
    "06:00 AM - 07:00 AM",
    "07:00 AM - 08:00 AM",
    "08:00 AM - 09:00 AM",
    "09:00 AM - 10:00 AM",
    "10:00 AM - 11:00 AM"
  ];

  // Report options
  const reportOptions = [
    "Hard copy Reports not required. No extra charges",
    "Hard copy Reports required. Extra Rs 75/- charges"
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error for this field
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Validate package
    if (!formData.package) {
      newErrors.package = "Please select a package";
    }

    // Validate persons
    if (!formData.persons) {
      newErrors.persons = "Please select number of persons";
    }

    // Validate mobile
    if (!formData.mobile) {
      newErrors.mobile = "Mobile number is required";
    } else if (!/^[6-9]\d{9}$/.test(formData.mobile)) {
      newErrors.mobile = "Please enter a valid 10-digit Indian mobile number";
    }

    // Validate email (optional but if provided, should be valid)
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Validate address
    if (!formData.address) {
      newErrors.address = "Address is required";
    }

    // Validate pincode
    if (!formData.pincode) {
      newErrors.pincode = "Pincode is required";
    } else if (!/^\d{6}$/.test(formData.pincode)) {
      newErrors.pincode = "Please enter a valid 6-digit pincode";
    }

    // Validate appointment date
    if (!formData.appointment_date) {
      newErrors.appointment_date = "Please select appointment date";
    }

    // Validate appointment time
    if (!formData.appointment_time) {
      newErrors.appointment_time = "Please select appointment time";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      setSubmitStatus({
        type: 'error',
        message: 'Please fix the errors in the form'
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    try {
      const response = await fetch('/api/bookings/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitStatus({
          type: 'success',
          message: 'Booking submitted successfully! We will contact you shortly.'
        });
        
        // Reset form
        setFormData({
          package: "",
          persons: "",
          mobile: "",
          email: "",
          address: "",
          pincode: "",
          appointment_date: "",
          appointment_time: "",
          report_type: "Hard copy Reports not required. No extra charges",
          remark: ""
        });
        setErrors({});
      } else {
        setSubmitStatus({
          type: 'error',
          message: result.error || 'Failed to submit booking. Please try again.'
        });
      }
    } catch (error) {
      console.error('Booking submission error:', error);
      setSubmitStatus({
        type: 'error',
        message: 'Network error. Please check your connection and try again.'
      });
    } finally {
      setIsSubmitting(false);
      
      // Auto hide success message after 5 seconds
      if (submitStatus.type === 'success') {
        setTimeout(() => {
          setSubmitStatus({ type: null, message: '' });
        }, 5000);
      }
    }
  };

  // Get tomorrow's date for min date
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  return (
    <section className="bg-[#f8f9fa] py-[60px]" id="book-appoinment">
      <div className="container px-4 mx-auto max-w-[1140px]">
        <div className="max-w-[770px] mx-auto">
          <div className="bg-white rounded-[8px] border border-[#e5e5e5] shadow-[0_10px_30px_rgba(0,0,0,0.08)] p-6 md:p-10">
            <div className="flex items-start gap-4 mb-6">
              <div className="bg-[#c62828] p-2 rounded-full mt-1 shrink-0">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <div>
                <h2 className="text-[24px] font-bold text-[#1e3a5f] text-left mb-1 m-0">
                  Book Your Health Checkup Now
                </h2>
                <p className="text-[14px] text-[#6c757d] mb-0">
                  Choose from variety of Packages made just for you.
                </p>
              </div>
            </div>

            {/* Status Message */}
            {submitStatus.type && (
              <div className={`mb-4 p-4 rounded-lg flex items-center gap-2 ${
                submitStatus.type === 'success' 
                  ? 'bg-green-50 border border-green-200 text-green-700' 
                  : 'bg-red-50 border border-red-200 text-red-700'
              }`}>
                {submitStatus.type === 'success' ? (
                  <CheckCircle size={20} className="shrink-0" />
                ) : (
                  <AlertCircle size={20} className="shrink-0" />
                )}
                <p className="text-sm font-medium">{submitStatus.message}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <select
                    name="package"
                    value={formData.package}
                    onChange={handleChange}
                    className={`w-full h-[45px] px-3 bg-white border ${
                      errors.package ? 'border-red-500' : 'border-[#e5e5e5]'
                    } rounded-[4px] text-[14px] text-[#333] focus:outline-none focus:ring-1 focus:ring-[#1e3a5f]`}
                  >
                    <option value="">Select Package</option>
                    {packageOptions.map((pkg) => (
                      <option key={pkg} value={pkg}>{pkg}</option>
                    ))}
                  </select>
                  {errors.package && (
                    <p className="text-[11px] text-red-500 font-medium mt-1">{errors.package}</p>
                  )}
                </div>
                <div>
                  <select
                    name="persons"
                    value={formData.persons}
                    onChange={handleChange}
                    className={`w-full h-[45px] px-3 bg-white border ${
                      errors.persons ? 'border-red-500' : 'border-[#e5e5e5]'
                    } rounded-[4px] text-[14px] text-[#333] focus:outline-none focus:ring-1 focus:ring-[#1e3a5f]`}
                  >
                    <option value="">Select No of Person or Samples</option>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                      <option key={num} value={num}>{num}</option>
                    ))}
                  </select>
                  {errors.persons && (
                    <p className="text-[11px] text-red-500 font-medium mt-1">{errors.persons}</p>
                  )}
                </div>
                <div>
                  <input
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    placeholder="Mobile no"
                    maxLength={10}
                    className={`w-full h-[45px] px-3 bg-white border ${
                      errors.mobile ? 'border-red-500' : 'border-[#e5e5e5]'
                    } rounded-[4px] text-[14px] text-[#333] focus:outline-none focus:ring-1 focus:ring-[#1e3a5f]`}
                  />
                  <p className={`text-[11px] font-medium mt-1 ${
                    errors.mobile ? 'text-red-500' : 'text-[#c62828]'
                  }`}>
                    {errors.mobile || "Only 10 Digit Indian Mobile No"}
                  </p>
                </div>
                <div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email ID"
                    className={`w-full h-[45px] px-3 bg-white border ${
                      errors.email ? 'border-red-500' : 'border-[#e5e5e5]'
                    } rounded-[4px] text-[14px] text-[#333] focus:outline-none focus:ring-1 focus:ring-[#1e3a5f]`}
                  />
                  {errors.email && (
                    <p className="text-[11px] text-red-500 font-medium mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Address (with landmark)"
                  rows={3}
                  className={`w-full p-3 bg-white border ${
                    errors.address ? 'border-red-500' : 'border-[#e5e5e5]'
                  } rounded-[4px] text-[14px] text-[#333] focus:outline-none focus:ring-1 focus:ring-[#1e3a5f] resize-none`}
                ></textarea>
                {errors.address && (
                  <p className="text-[11px] text-red-500 font-medium mt-1">{errors.address}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    placeholder="Enter Pin Code"
                    maxLength={6}
                    className={`w-full h-[45px] px-3 bg-white border ${
                      errors.pincode ? 'border-red-500' : 'border-[#e5e5e5]'
                    } rounded-[4px] text-[14px] text-[#333] focus:outline-none focus:ring-1 focus:ring-[#1e3a5f]`}
                  />
                  {errors.pincode && (
                    <p className="text-[11px] text-red-500 font-medium mt-1">{errors.pincode}</p>
                  )}
                </div>
                <div>
                  <input
                    type="date"
                    name="appointment_date"
                    value={formData.appointment_date}
                    onChange={handleChange}
                    min={minDate}
                    className={`w-full h-[45px] px-3 bg-[#f8f9fa] border ${
                      errors.appointment_date ? 'border-red-500' : 'border-[#e5e5e5]'
                    } rounded-[4px] text-[14px] text-[#333] focus:outline-none focus:ring-1 focus:ring-[#1e3a5f]`}
                  />
                  {errors.appointment_date && (
                    <p className="text-[11px] text-red-500 font-medium mt-1">{errors.appointment_date}</p>
                  )}
                </div>
                <div>
                  <select
                    name="appointment_time"
                    value={formData.appointment_time}
                    onChange={handleChange}
                    className={`w-full h-[45px] px-3 bg-white border ${
                      errors.appointment_time ? 'border-red-500' : 'border-[#e5e5e5]'
                    } rounded-[4px] text-[14px] text-[#333] focus:outline-none focus:ring-1 focus:ring-[#1e3a5f]`}
                  >
                    <option value="">Select Appointment Time</option>
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                  {errors.appointment_time && (
                    <p className="text-[11px] text-red-500 font-medium mt-1">{errors.appointment_time}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <select
                    name="report_type"
                    value={formData.report_type}
                    onChange={handleChange}
                    className="w-full h-[45px] px-3 bg-white border border-[#e5e5e5] rounded-[4px] text-[14px] text-[#333] focus:outline-none focus:ring-1 focus:ring-[#1e3a5f]"
                  >
                    {reportOptions.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <input
                    type="text"
                    name="remark"
                    value={formData.remark}
                    onChange={handleChange}
                    placeholder="Remark (optional)"
                    className="w-full h-[45px] px-3 bg-white border border-[#e5e5e5] rounded-[4px] text-[14px] text-[#333] focus:outline-none focus:ring-1 focus:ring-[#1e3a5f]"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full md:w-auto px-10 h-[48px] bg-[#c62828] hover:bg-[#b71c1c] text-white font-bold text-[16px] rounded-[4px] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    'BOOK NOW'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;
