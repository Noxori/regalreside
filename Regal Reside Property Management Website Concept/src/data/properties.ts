import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";
import property5 from "@/assets/property-5.jpg";

export type Property = {
  id: string;
  name: string;
  address: string;
  city: string;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  type: "Apartment" | "Townhouse" | "Condo" | "House";
  image: string;
  gallery: string[];
  description: string;
  amenities: string[];
  petPolicy: string;
  leaseTerms: string;
  available: string;
  featured?: boolean;
};

export const properties: Property[] = [
  {
    id: "the-monroe",
    name: "The Monroe Residence",
    address: "120 Park Crescent, Unit 4B",
    city: "Greenwich, CT",
    price: 4200,
    beds: 2,
    baths: 2,
    sqft: 1340,
    type: "Apartment",
    image: property1,
    gallery: [property1, property3, property5],
    description:
      "A light-filled corner residence with double-height windows, oak flooring, and a chef's kitchen. Thoughtfully designed for those who appreciate calm, considered living.",
    amenities: ["In-unit laundry", "Central air", "Concierge", "Fitness center", "Covered parking", "Pet spa"],
    petPolicy: "Cats and dogs welcome (up to 2, under 50 lbs). $300 refundable pet deposit.",
    leaseTerms: "12-month lease. First month + one month security deposit.",
    available: "Available Now",
    featured: true,
  },
  {
    id: "harbor-townhomes",
    name: "Harbor Brick Townhome",
    address: "8 Linden Row",
    city: "Brooklyn, NY",
    price: 5600,
    beds: 3,
    baths: 2,
    sqft: 1820,
    type: "Townhouse",
    image: property2,
    gallery: [property2, property1, property5],
    description:
      "A handsome three-story townhome with private garden, exposed brick, and a sun-drenched top floor. Steps from the waterfront promenade and neighborhood cafés.",
    amenities: ["Private garden", "Smart thermostat", "Dishwasher", "Hardwood floors", "Bike storage", "Roof access"],
    petPolicy: "Pet-friendly. No breed restrictions. $400 refundable pet deposit.",
    leaseTerms: "12 or 24-month lease available. Flexible move-in.",
    available: "Available Aug 1",
    featured: true,
  },
  {
    id: "gilded-kitchen-flat",
    name: "The Atelier Flat",
    address: "55 Marlowe Street, Unit 9",
    city: "Boston, MA",
    price: 3850,
    beds: 1,
    baths: 1,
    sqft: 920,
    type: "Condo",
    image: property3,
    gallery: [property3, property1, property4],
    description:
      "A refined one-bedroom with marble counters, brass fixtures, and abundant natural light. A jewel-box home for the design-minded professional.",
    amenities: ["Marble kitchen", "In-unit laundry", "Central air", "Elevator", "Gym", "Package room"],
    petPolicy: "Cats welcome. Dogs by approval. $250 refundable pet deposit.",
    leaseTerms: "12-month lease. First month + security deposit.",
    available: "Available Now",
    featured: true,
  },
  {
    id: "skyline-penthouse",
    name: "Skyline Terrace Penthouse",
    address: "400 Summit Avenue, PH2",
    city: "Jersey City, NJ",
    price: 7900,
    beds: 2,
    baths: 2,
    sqft: 1610,
    type: "Condo",
    image: property4,
    gallery: [property4, property1, property3],
    description:
      "A dramatic penthouse with floor-to-ceiling glass and a private terrace framing the skyline. Sunsets included with every lease.",
    amenities: ["Private terrace", "Floor-to-ceiling windows", "Concierge", "Valet parking", "Wine storage", "Spa"],
    petPolicy: "Pet-friendly with approval. $500 refundable pet deposit.",
    leaseTerms: "12-month lease. Income verification required.",
    available: "Available Sep 15",
    featured: true,
  },
  {
    id: "heritage-suite",
    name: "Heritage Master Suite",
    address: "17 Camden Lane",
    city: "Princeton, NJ",
    price: 4650,
    beds: 3,
    baths: 2,
    sqft: 1750,
    type: "House",
    image: property5,
    gallery: [property5, property1, property2],
    description:
      "A serene residence with crown molding, a chandelier-lit primary suite, and warm hardwood throughout. Classic character meets modern comfort.",
    amenities: ["Crown molding", "Walk-in closets", "Central air", "Two-car garage", "Backyard", "Fireplace"],
    petPolicy: "Pets welcome. Fenced yard. $350 refundable pet deposit.",
    leaseTerms: "12-month lease. First month + security deposit.",
    available: "Available Now",
  },
  {
    id: "the-monroe-east",
    name: "The Monroe — East Wing",
    address: "120 Park Crescent, Unit 7A",
    city: "Greenwich, CT",
    price: 3950,
    beds: 1,
    baths: 1,
    sqft: 880,
    type: "Apartment",
    image: property1,
    gallery: [property1, property3, property4],
    description:
      "A quiet one-bedroom in our flagship building, with the same considered finishes and full access to the resident amenities.",
    amenities: ["In-unit laundry", "Central air", "Concierge", "Fitness center", "Covered parking"],
    petPolicy: "Cats and dogs welcome (up to 2, under 50 lbs). $300 refundable pet deposit.",
    leaseTerms: "12-month lease. First month + security deposit.",
    available: "Available Now",
  },
];

export function getProperty(id: string) {
  return properties.find((p) => p.id === id);
}

export const formatPrice = (n: number) =>
  `$${n.toLocaleString("en-US")}/mo`;
