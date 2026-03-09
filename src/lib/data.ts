import { Resort } from "@/types/resort";

export const resorts: Resort[] = [
  {
    id: "r1",
    slug: "ocean-pearl-goa",
    name: "Ocean Pearl Goa",
    location: "Goa, India",
    description:
      "Beachfront resort with tropical gardens, ocean-view suites, and sunset dining experiences.",
    rating: 4.8,
    reviewCount: 324,
    priceFrom: 189,
    amenities: ["Infinity Pool", "Beach Access", "Spa", "Kids Club", "Airport Transfer"],
    images: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1400&q=80"
    ],
    featured: true,
    rooms: [
      {
        id: "rm101",
        name: "Deluxe Sea View",
        capacity: 2,
        bedType: "King Bed",
        pricePerNight: 220,
        features: ["Balcony", "Breakfast Included", "Smart TV"]
      },
      {
        id: "rm102",
        name: "Family Lagoon Suite",
        capacity: 4,
        bedType: "2 Queen Beds",
        pricePerNight: 320,
        features: ["Living Area", "Bathtub", "Mini Bar"]
      }
    ]
  },
  {
    id: "r2",
    slug: "pinecrest-mountain-retreat",
    name: "Pinecrest Mountain Retreat",
    location: "Manali, India",
    description:
      "A cozy alpine stay with valley views, bonfire evenings, and guided nature trails.",
    rating: 4.6,
    reviewCount: 211,
    priceFrom: 149,
    amenities: ["Heated Pool", "Bonfire", "Mountain Tours", "Cafe"],
    images: [
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1455587734955-081b22074882?auto=format&fit=crop&w=1400&q=80"
    ],
    featured: true,
    rooms: [
      {
        id: "rm201",
        name: "Forest Cabin",
        capacity: 2,
        bedType: "Queen Bed",
        pricePerNight: 160,
        features: ["Private Deck", "Fireplace", "Mountain View"]
      },
      {
        id: "rm202",
        name: "Panorama Suite",
        capacity: 3,
        bedType: "King Bed + Sofa",
        pricePerNight: 245,
        features: ["Hot Tub", "Breakfast Included", "Work Desk"]
      }
    ]
  },
  {
    id: "r3",
    slug: "azure-bay-luxury-resort",
    name: "Azure Bay Luxury Resort",
    location: "Phuket, Thailand",
    description:
      "Contemporary waterfront escape with private villas, curated dining, and wellness rituals.",
    rating: 4.9,
    reviewCount: 467,
    priceFrom: 259,
    amenities: ["Private Beach", "Signature Spa", "Yoga Deck", "Snorkeling"],
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1560347876-aeef00ee58a1?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80"
    ],
    featured: false,
    rooms: [
      {
        id: "rm301",
        name: "Oceanfront Villa",
        capacity: 2,
        bedType: "King Bed",
        pricePerNight: 310,
        features: ["Private Pool", "Terrace", "In-room Dining"]
      },
      {
        id: "rm302",
        name: "Grand Family Residence",
        capacity: 5,
        bedType: "2 Bedrooms",
        pricePerNight: 480,
        features: ["Kitchenette", "Lounge", "Butler Service"]
      }
    ]
  }
];

export const featuredResorts = resorts.filter((resort) => resort.featured);
