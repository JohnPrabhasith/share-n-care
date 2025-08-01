/*
  # Initial Schema for Food Waste Management Platform

  1. New Tables
    - users
      - Stores user information for both donors and recipients
      - Includes role (donor/recipient), contact details, and location
    
    - food_listings
      - Stores food donation listings
      - Includes details about food items, quantity, expiry, and status
    
    - donations
      - Tracks donation matches between donors and recipients
      - Includes pickup/delivery details and status
    
    - impact_metrics
      - Tracks platform impact statistics
      - Stores data about food saved, meals provided, etc.

  2. Security
    - RLS enabled on all tables
    - Policies for data access based on user roles
*/

-- Create enum types
CREATE TYPE user_role AS ENUM ('donor', 'recipient');
CREATE TYPE listing_status AS ENUM ('available', 'reserved', 'completed', 'expired');
CREATE TYPE donation_status AS ENUM ('pending', 'accepted', 'in_transit', 'completed', 'cancelled');

-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_id UUID REFERENCES auth.users(id),
  role user_role NOT NULL,
  organization_name TEXT,
  contact_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  postal_code TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Food listings table
CREATE TABLE food_listings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  donor_id UUID REFERENCES users(id) NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  quantity NUMERIC NOT NULL,
  quantity_unit TEXT NOT NULL,
  category TEXT NOT NULL,
  expiry_date TIMESTAMPTZ NOT NULL,
  pickup_instructions TEXT,
  status listing_status DEFAULT 'available',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Donations table
CREATE TABLE donations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  listing_id UUID REFERENCES food_listings(id) NOT NULL,
  donor_id UUID REFERENCES users(id) NOT NULL,
  recipient_id UUID REFERENCES users(id) NOT NULL,
  pickup_time TIMESTAMPTZ,
  status donation_status DEFAULT 'pending',
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Impact metrics table
CREATE TABLE impact_metrics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  food_saved_kg NUMERIC DEFAULT 0,
  meals_provided INTEGER DEFAULT 0,
  carbon_saved_kg NUMERIC DEFAULT 0,
  donor_id UUID REFERENCES users(id),
  recipient_id UUID REFERENCES users(id),
  donation_id UUID REFERENCES donations(id),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE food_listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE donations ENABLE ROW LEVEL SECURITY;
ALTER TABLE impact_metrics ENABLE ROW LEVEL SECURITY;

-- RLS Policies

-- Users policies
CREATE POLICY "Users can read their own data"
  ON users
  FOR SELECT
  TO authenticated
  USING (auth_id = auth.uid());

CREATE POLICY "Users can update their own data"
  ON users
  FOR UPDATE
  TO authenticated
  USING (auth_id = auth.uid());

-- Food listings policies
CREATE POLICY "Anyone can view available listings"
  ON food_listings
  FOR SELECT
  TO authenticated
  USING (status = 'available' OR donor_id = (SELECT id FROM users WHERE auth_id = auth.uid()));

CREATE POLICY "Donors can create listings"
  ON food_listings
  FOR INSERT
  TO authenticated
  WITH CHECK (donor_id = (SELECT id FROM users WHERE auth_id = auth.uid()));

CREATE POLICY "Donors can update their listings"
  ON food_listings
  FOR UPDATE
  TO authenticated
  USING (donor_id = (SELECT id FROM users WHERE auth_id = auth.uid()));

-- Donations policies
CREATE POLICY "Users can view their donations"
  ON donations
  FOR SELECT
  TO authenticated
  USING (
    donor_id = (SELECT id FROM users WHERE auth_id = auth.uid()) OR
    recipient_id = (SELECT id FROM users WHERE auth_id = auth.uid())
  );

CREATE POLICY "Recipients can create donation requests"
  ON donations
  FOR INSERT
  TO authenticated
  WITH CHECK (
    recipient_id = (SELECT id FROM users WHERE auth_id = auth.uid()) AND
    status = 'pending'
  );

-- Impact metrics policies
CREATE POLICY "Users can view impact metrics"
  ON impact_metrics
  FOR SELECT
  TO authenticated
  USING (true);

-- Functions and Triggers
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_food_listings_updated_at
  BEFORE UPDATE ON food_listings
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_donations_updated_at
  BEFORE UPDATE ON donations
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();