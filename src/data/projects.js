/**
 * Central Portfolio Data Configuration for Priyanshu Patidar
 * 
 * 15 Defined Categories + All Projects option
 */
export const categories = [
  { id: "all", label: "All Projects" },
  { id: "cinematic-reels", label: "Cinematic Reels" },
  { id: "wedding-films", label: "Wedding Films" },
  { id: "business-promotions", label: "Business Promotions" },
  { id: "village-reels", label: "Village Reels" },
  { id: "event-films", label: "Event Films" },
  { id: "travel-films", label: "Travel Films" },
  { id: "car-edits-delivery", label: "Car Edits & Delivery" },
  { id: "bike-bus-truck-edits", label: "Bike, Bus & Truck Edits" },
  { id: "personal-edits", label: "Personal Edits" },
  { id: "police-reels", label: "Police Reels" },
  { id: "home-inauguration-griha-pravesh", label: "Home Inauguration & Griha Pravesh" },
  { id: "shop-showroom-opening", label: "Shop & Showroom Opening" },
  { id: "office-inauguration", label: "Office Inauguration" },
  { id: "religious-cultural-events", label: "Religious & Cultural Events" },
  { id: "social-media-reels", label: "Social Media Reels" }
];

export const categoryLabelToId = {
  "All Projects": "all",
  "Cinematic Reels": "cinematic-reels",
  "Wedding Films": "wedding-films",
  "Business Promotions": "business-promotions",
  "Village Reels": "village-reels",
  "Event Films": "event-films",
  "Travel Films": "travel-films",
  "Car Edits & Delivery": "car-edits-delivery",
  "Bike, Bus & Truck Edits": "bike-bus-truck-edits",
  "Personal Edits": "personal-edits",
  "Police Reels": "police-reels",
  "Home Inauguration & Griha Pravesh": "home-inauguration-griha-pravesh",
  "Shop & Showroom Opening": "shop-showroom-opening",
  "Office Inauguration": "office-inauguration",
  "Religious & Cultural Events": "religious-cultural-events",
  "Social Media Reels": "social-media-reels"
};

export const projects = [
  {
    id: "cinematic-sunset-velocity-01",
    title: "Cinematic Sunset Velocity Reel",
    description: "High-energy speed-ramped visual edit with customized sound design and Hollywood-grade teal & orange grade.",
    category: "Cinematic Reels",
    additionalCategories: ["Social Media Reels", "Travel Films"],
    thumbnail: "https://images.unsplash.com/photo-1518173946687-a4c8a383392e?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    aspectRatio: "9:16",
    duration: "0:30",
    featured: true
  },
  {
    id: "village-aesthetic-reel-02",
    title: "Village Life & Desi Aesthetic Reel",
    description: "Raw rural morning vibes with immersive ambient foley, traditional music sync, and golden hour grade.",
    category: "Village Reels",
    additionalCategories: ["Cinematic Reels", "Personal Edits"],
    thumbnail: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    aspectRatio: "9:16",
    duration: "0:25",
    featured: true
  },
  {
    id: "royal-heritage-wedding-03",
    title: "Royal Heritage Wedding Teaser",
    description: "Slow-motion emotional bridal entry with traditional shehnai beats, seamless match cuts, and warm film tones.",
    category: "Wedding Films",
    additionalCategories: ["Event Films", "Cinematic Reels"],
    thumbnail: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4",
    aspectRatio: "9:16",
    duration: "0:45",
    featured: true
  },
  {
    id: "supercar-delivery-night-04",
    title: "Thar & Supercar Delivery Cinematic",
    description: "Aggressive bass drop sync, glowing neon lights, exhaust flames sound effects, and hyperlapse delivery cuts.",
    category: "Car Edits & Delivery",
    additionalCategories: ["Bike, Bus & Truck Edits", "Social Media Reels"],
    thumbnail: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    aspectRatio: "9:16",
    duration: "0:30",
    featured: true
  },
  {
    id: "showroom-opening-commercial-05",
    title: "Grand Jewelry Showroom Inauguration",
    description: "Premium retail showcase edit with dynamic motion graphics, ribbon cutting energy, and client testimonials.",
    category: "Shop & Showroom Opening",
    additionalCategories: ["Business Promotions", "Office Inauguration"],
    thumbnail: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    aspectRatio: "9:16",
    duration: "0:40",
    featured: false
  },
  {
    id: "police-reels-heroic-06",
    title: "Singham Vibe Police Officer Reel",
    description: "Slow-motion uniform swagger, heavy impact risers, dramatic police sirens, and high-contrast moody grade.",
    category: "Police Reels",
    additionalCategories: ["Personal Edits", "Cinematic Reels"],
    thumbnail: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
    aspectRatio: "9:16",
    duration: "0:28",
    featured: false
  }
];
