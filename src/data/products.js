export const products = [
  // Hand Tools
  {
    id: 1,
    name: "Professional Hammer Set",
    category: "Hand Tools",
    price: 899,
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=500",
    description: "High-quality hammer set with comfortable grip, perfect for construction and DIY projects.",
    specifications: "Weight: 500g, Material: Steel head with rubber grip, Set includes 3 different sizes",
    stock: 45,
    featured: true
  },
  {
    id: 2,
    name: "Screwdriver Kit 12pc",
    category: "Hand Tools",
    price: 650,
    image: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=500",
    description: "Complete screwdriver set with magnetic tips and ergonomic handles.",
    specifications: "12-piece set, Chrome vanadium steel, Magnetic tips",
    stock: 60,
    featured: true
  },
  {
    id: 3,
    name: "Adjustable Wrench Set",
    category: "Hand Tools",
    price: 1250,
    image: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=500",
    description: "Heavy-duty adjustable wrench set for professional use.",
    specifications: "3-piece set (8', 10', 12'), Chrome plated finish",
    stock: 30,
    featured: false
  },
  {
    id: 4,
    name: "Power Drill Kit",
    category: "Hand Tools",
    price: 3500,
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=500",
    description: "Cordless power drill with multiple bits and rechargeable battery.",
    specifications: "18V battery, 50+ torque settings, LED work light",
    stock: 20,
    featured: true
  },
  
  // Construction Materials
  {
    id: 5,
    name: "Portland Cement 40kg",
    category: "Construction Materials",
    price: 280,
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=500",
    description: "High-strength Portland cement for all construction needs.",
    specifications: "40kg bag, Type I Portland Cement, Fast-setting formula",
    stock: 200,
    featured: true
  },
  {
    id: 6,
    name: "Sand (Per Cubic Meter)",
    category: "Construction Materials",
    price: 1200,
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=500",
    description: "Washed construction sand perfect for concrete mixing and masonry.",
    specifications: "Clean washed sand, Ideal for concrete and plaster",
    stock: 50,
    featured: false
  },
  {
    id: 7,
    name: "Gravel Stone (Per Cubic Meter)",
    category: "Construction Materials",
    price: 1500,
    image: "https://images.unsplash.com/photo-1623418426656-0e27fe012db7?w=500",
    description: "Quality gravel for construction and landscaping projects.",
    specifications: "Size: 3/4 inch, Washed and graded",
    stock: 40,
    featured: false
  },
  {
    id: 8,
    name: "Concrete Hollow Blocks",
    category: "Construction Materials",
    price: 25,
    image: "https://images.unsplash.com/photo-1590856029826-c7a73142bbf1?w=500",
    description: "Standard concrete hollow blocks for construction.",
    specifications: "4x8x16 inches, High-density concrete",
    stock: 5000,
    featured: false
  },

  // Plumbing & Electrical
  {
    id: 9,
    name: "PVC Pipe Set",
    category: "Plumbing & Electrical",
    price: 450,
    image: "https://images.unsplash.com/photo-1581092918484-8313e1f7e8c6?w=500",
    description: "Complete PVC pipe set for plumbing installations.",
    specifications: "Various sizes (1/2' to 2'), Schedule 40 PVC",
    stock: 150,
    featured: true
  },
  {
    id: 10,
    name: "Circuit Breaker Box",
    category: "Plumbing & Electrical",
    price: 2800,
    image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=500",
    description: "Safety circuit breaker panel for home electrical systems.",
    specifications: "12-circuit capacity, 100A main breaker, Weather-resistant",
    stock: 25,
    featured: true
  },
  {
    id: 11,
    name: "LED Light Bulbs Pack",
    category: "Plumbing & Electrical",
    price: 380,
    image: "https://images.unsplash.com/photo-1550985616-10810253b84d?w=500",
    description: "Energy-efficient LED bulbs for home and commercial use.",
    specifications: "Pack of 6, 9W (60W equivalent), 3000K warm white",
    stock: 200,
    featured: false
  },
  {
    id: 12,
    name: "Water Heater Tank",
    category: "Plumbing & Electrical",
    price: 5500,
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500",
    description: "Electric water heater with temperature control.",
    specifications: "30 gallon capacity, 220V, Energy Star certified",
    stock: 12,
    featured: false
  },

  // Paints & Finishing
  {
    id: 13,
    name: "Premium Latex Paint 4L",
    category: "Paints & Finishing",
    price: 1800,
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=500",
    description: "High-quality latex paint with excellent coverage.",
    specifications: "4 liters, Multiple colors available, Low VOC formula",
    stock: 80,
    featured: true
  },
  {
    id: 14,
    name: "Wood Stain & Varnish",
    category: "Paints & Finishing",
    price: 850,
    image: "https://images.unsplash.com/photo-1513467535987-fd81bc7d62f8?w=500",
    description: "Professional wood stain and varnish for beautiful finishes.",
    specifications: "1 liter, Multiple wood tones, UV protection",
    stock: 55,
    featured: false
  },
  {
    id: 15,
    name: "Paint Brush Set Professional",
    category: "Paints & Finishing",
    price: 580,
    image: "https://images.unsplash.com/photo-1572364384326-b11271ae8c23?w=500",
    description: "Professional paint brush set for all painting projects.",
    specifications: "10-piece set, Synthetic bristles, Multiple sizes",
    stock: 70,
    featured: false
  },
  {
    id: 16,
    name: "Primer Sealer 4L",
    category: "Paints & Finishing",
    price: 1200,
    image: "https://images.unsplash.com/photo-1605881528103-1750711a2c12?w=500",
    description: "Multi-purpose primer and sealer for interior/exterior use.",
    specifications: "4 liters, Fast-drying, Stain-blocking formula",
    stock: 65,
    featured: true
  }
];

export const categories = [
  {
    id: 1,
    name: "Hand Tools",
    icon: "Wrench",
    description: "Professional tools for every job",
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=500"
  },
  {
    id: 2,
    name: "Construction Materials",
    icon: "Building2",
    description: "Quality materials for your projects",
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=500"
  },
  {
    id: 3,
    name: "Plumbing & Electrical",
    icon: "Zap",
    description: "Complete plumbing and electrical supplies",
    image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=500"
  },
  {
    id: 4,
    name: "Paints & Finishing",
    icon: "Paintbrush",
    description: "Colors and finishes for every surface",
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=500"
  }
];
