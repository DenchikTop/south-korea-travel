import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Tour = {
  id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  duration: string;
  image_url: string;
  featured: boolean;
  created_at: string;
};

export type Client = {
  id: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  notes: string;
  created_at: string;
};

export type Booking = {
  id: string;
  client_id: string;
  tour_id: string;
  booking_date: string;
  tour_date: string;
  participants: number;
  status: string;
  total_price: number;
  created_at: string;
};
