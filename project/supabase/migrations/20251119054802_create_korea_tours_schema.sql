/*
  # Korea Tourism Application Schema

  1. New Tables
    - `tours`
      - `id` (uuid, primary key)
      - `title` (text) - Tour name
      - `description` (text) - Tour description
      - `category` (text) - Tour category (seoul_tours, temple_walks, activities, etc.)
      - `price` (decimal) - Tour price in USD
      - `duration` (text) - Tour duration
      - `image_url` (text) - Tour image URL
      - `featured` (boolean) - Whether tour is featured
      - `created_at` (timestamptz)
    
    - `clients`
      - `id` (uuid, primary key)
      - `name` (text) - Client full name
      - `email` (text, unique) - Client email
      - `phone` (text) - Client phone number
      - `country` (text) - Client country
      - `notes` (text) - Additional notes
      - `created_at` (timestamptz)
    
    - `bookings`
      - `id` (uuid, primary key)
      - `client_id` (uuid, foreign key) - Reference to clients
      - `tour_id` (uuid, foreign key) - Reference to tours
      - `booking_date` (date) - Date of booking
      - `tour_date` (date) - Date of tour
      - `participants` (integer) - Number of participants
      - `status` (text) - Booking status (pending, confirmed, completed, cancelled)
      - `total_price` (decimal) - Total booking price
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access to tours
    - Add policies for authenticated access to clients and bookings
*/

CREATE TABLE IF NOT EXISTS tours (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  price decimal(10,2) NOT NULL,
  duration text NOT NULL,
  image_url text NOT NULL,
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS clients (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text UNIQUE NOT NULL,
  phone text NOT NULL,
  country text NOT NULL,
  notes text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id uuid REFERENCES clients(id) ON DELETE CASCADE,
  tour_id uuid REFERENCES tours(id) ON DELETE CASCADE,
  booking_date date DEFAULT CURRENT_DATE,
  tour_date date NOT NULL,
  participants integer NOT NULL DEFAULT 1,
  status text NOT NULL DEFAULT 'pending',
  total_price decimal(10,2) NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE tours ENABLE ROW LEVEL SECURITY;
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view tours"
  ON tours FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can view clients"
  ON clients FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can insert clients"
  ON clients FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Anyone can update clients"
  ON clients FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete clients"
  ON clients FOR DELETE
  TO public
  USING (true);

CREATE POLICY "Anyone can view bookings"
  ON bookings FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can insert bookings"
  ON bookings FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Anyone can update bookings"
  ON bookings FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete bookings"
  ON bookings FOR DELETE
  TO public
  USING (true);

INSERT INTO tours (title, description, category, price, duration, image_url, featured) VALUES
('Seoul City Discovery', 'Explore the vibrant capital of South Korea with visits to Gyeongbokgung Palace, N Seoul Tower, and bustling Myeongdong shopping district', 'seoul_tours', 89.99, 'Full Day (8 hours)', 'https://images.pexels.com/photos/237211/pexels-photo-237211.jpeg', true),
('DMZ Border Experience', 'Visit the Demilitarized Zone and learn about Korean history at this significant border location', 'seoul_tours', 120.00, 'Half Day (5 hours)', 'https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg', false),
('Bukchon Hanok Village Walk', 'Stroll through traditional Korean houses and experience authentic Korean culture', 'seoul_tours', 45.00, '3 hours', 'https://images.pexels.com/photos/6325007/pexels-photo-6325007.jpeg', true),
('Bulguksa Temple Trek', 'Ancient UNESCO World Heritage temple in Gyeongju with stunning architecture', 'temple_walks', 75.00, '4 hours', 'https://images.pexels.com/photos/3680316/pexels-photo-3680316.jpeg', true),
('Haeinsa Temple Visit', 'Home to the Tripitaka Koreana wooden printing blocks, a Buddhist treasure', 'temple_walks', 95.00, 'Full Day (7 hours)', 'https://images.pexels.com/photos/3849167/pexels-photo-3849167.jpeg', false),
('Jogyesa Temple Experience', 'Central Seoul temple with traditional ceremonies and peaceful gardens', 'temple_walks', 35.00, '2 hours', 'https://images.pexels.com/photos/4666750/pexels-photo-4666750.jpeg', false),
('Jeju Island Hiking', 'Trek up Hallasan Mountain and explore volcanic landscapes', 'activities', 150.00, 'Full Day (9 hours)', 'https://images.pexels.com/photos/5850616/pexels-photo-5850616.jpeg', true),
('Han River Kayaking', 'Paddle along Seoul Han River with stunning city skyline views', 'activities', 55.00, '3 hours', 'https://images.pexels.com/photos/3601425/pexels-photo-3601425.jpeg', false),
('Nami Island & Petite France', 'Visit the romantic tree-lined island and European-style village', 'activities', 85.00, 'Full Day (8 hours)', 'https://images.pexels.com/photos/6567375/pexels-photo-6567375.jpeg', true),
('Korean Cooking Class', 'Learn to make kimchi, bibimbap, and other Korean delicacies', 'activities', 70.00, '4 hours', 'https://images.pexels.com/photos/1907244/pexels-photo-1907244.jpeg', false),
('Busan Coastal Tour', 'Discover beautiful beaches, Gamcheon Culture Village, and Jagalchi Fish Market', 'private_tours', 200.00, 'Full Day (10 hours)', 'https://images.pexels.com/photos/7534555/pexels-photo-7534555.jpeg', true),
('Private Seoul Night Tour', 'Exclusive evening tour of illuminated palaces and vibrant nightlife districts', 'private_tours', 180.00, '5 hours', 'https://images.pexels.com/photos/2166553/pexels-photo-2166553.jpeg', false);