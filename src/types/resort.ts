export type RoomType = {
  id: string;
  name: string;
  capacity: number;
  bedType: string;
  pricePerNight: number;
  features: string[];
};

export type Resort = {
  id: string;
  slug: string;
  name: string;
  location: string;
  description: string;
  rating: number;
  reviewCount: number;
  priceFrom: number;
  amenities: string[];
  images: string[];
  rooms: RoomType[];
  featured?: boolean;
};
