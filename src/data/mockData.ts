import { Product, Category, Testimonial } from "../types";

export const categories: Category[] = [
  { id: "c1", name: "Engines", count: 1240, image: "https://images.unsplash.com/photo-1527383214149-8ba99e9e1c1c?auto=format&fit=crop&q=80&w=800", icon: "Settings" },
  { id: "c2", name: "Transmissions", count: 850, image: "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&q=80&w=800", icon: "Cog" },
  { id: "c3", name: "Headlights", count: 3200, image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=800", icon: "Lightbulb" },
  { id: "c4", name: "Bumpers", count: 1500, image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&q=80&w=800", icon: "Shield" },
  { id: "c5", name: "Wheels", count: 2100, image: "https://images.unsplash.com/photo-1518177579621-e37fa32c7457?auto=format&fit=crop&q=80&w=800", icon: "CircleDot" },
  { id: "c6", name: "Suspension", count: 980, image: "https://images.unsplash.com/photo-1632731557088-75f82215cc75?auto=format&fit=crop&q=80&w=800", icon: "Activity" },
];

export const products: Product[] = [
  {
    id: "p1",
    name: "Honda Civic Engine 2.0L",
    category: "Engines",
    price: 1250,
    condition: "Used",
    compatibility: ["2016 Honda Civic", "2017 Honda Civic", "2018 Honda Civic"],
    partNumber: "ENG-HC-20L-1618",
    oemNumber: "10002-5AA-A01",
    warranty: "6 Months / 6,000 Miles",
    image: "https://images.unsplash.com/photo-1527383214149-8ba99e9e1c1c?auto=format&fit=crop&q=80&w=800",
    brand: "Honda",
    availability: "In Stock",
    description: "Fully inspected and tested used 2.0L engine for 10th generation Honda Civic. Compression tested and guaranteed to run smooth.",
    features: ["Compression Tested", "Cleaned & Inspected", "Includes Intake Manifold", "Pre-drained Fluids"]
  },
  {
    id: "p2",
    name: "Toyota Camry Transmission (Auto)",
    category: "Transmissions",
    price: 980,
    condition: "Remanufactured",
    compatibility: ["2018 Toyota Camry", "2019 Toyota Camry", "2020 Toyota Camry"],
    partNumber: "TRANS-TC-8AT-1820",
    oemNumber: "30400-06180",
    warranty: "1 Year / 12,000 Miles",
    image: "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&q=80&w=800",
    brand: "Toyota",
    availability: "In Stock",
    description: "Direct-Shift 8AT automatic transmission for Toyota Camry. Remanufactured to OEM specifications.",
    features: ["Fully Remanufactured", "Tested on Dyno", "New Seals and Gaskets"]
  },
  {
    id: "p3",
    name: "Ford F150 LED Headlight (Passenger)",
    category: "Headlights",
    price: 240,
    condition: "Used",
    compatibility: ["2021 Ford F-150", "2022 Ford F-150", "2023 Ford F-150"],
    partNumber: "HL-F150-RH-2123",
    oemNumber: "ML3Z-13008-G",
    warranty: "90 Days",
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=800",
    brand: "Ford",
    availability: "In Stock",
    description: "OEM LED Headlight assembly for Passenger Side (Right). Clear lens, fully functional LEDs.",
    features: ["OEM Fitment", "LEDs Tested", "No Broken Tabs"]
  },
  {
    id: "p4",
    name: "BMW 3 Series Front Bumper (M-Sport)",
    category: "Bumpers",
    price: 430,
    condition: "Used",
    compatibility: ["2019 BMW 330i", "2020 BMW 330i", "2021 BMW M340i"],
    partNumber: "BUMP-B3-MS-1921",
    oemNumber: "51118097368",
    warranty: "30 Days (Fitment)",
    image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&q=80&w=800",
    brand: "BMW",
    availability: "In Stock",
    description: "Genuine OEM M-Sport front bumper cover. Primed and ready for paint. Minor scratches from storage.",
    features: ["Genuine BMW Part", "M-Sport Style", "Includes Grille Inserts"]
  }
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Michael Chen",
    location: "Los Angeles, CA",
    rating: 5,
    review: "CrossRoads Auto Parts found the exact transmission I needed for my Camry. Saved me over $1000 compared to the dealer, and it runs perfectly.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: "t2",
    name: "Sarah Williams",
    location: "Dallas, TX",
    rating: 5,
    review: "The sales team was incredibly knowledgeable. I wasn't sure which headlight fit my specific F-150 trim, but they verified my VIN and got me the right part.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: "t3",
    name: "David Rodriguez",
    location: "Miami, FL",
    rating: 5,
    review: "As an independent mechanic, I rely on quality parts. CrossRoads always delivers on time, and their warranty process gives me and my customers peace of mind.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200"
  }
];

export const brands = ["Honda", "Toyota", "Ford", "BMW", "Chevrolet", "Nissan", "Mercedes-Benz"];
export const conditions = ["New", "Used", "Remanufactured"];
export const years = Array.from({length: 25}, (_, i) => new Date().getFullYear() - i).map(String);
