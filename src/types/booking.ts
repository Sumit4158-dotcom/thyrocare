export interface Booking {
  id?: number;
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
  status?: 'pending' | 'confirmed' | 'cancelled';
  created_at?: string;
}

export interface BookingResponse {
  success: boolean;
  data?: Booking;
  error?: string;
  message?: string;
}

export interface BookingsResponse {
  success: boolean;
  data?: Booking[];
  error?: string;
  total?: number;
}
