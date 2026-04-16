export interface Stylist {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  image: string;
  bookingUrl: string;
  suiteNumber: string;
}

export interface Suite {
  id: string;
  type: string;
  description: string;
  images: string[];
  amenities: string[];
}
