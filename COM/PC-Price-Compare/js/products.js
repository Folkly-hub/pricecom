/**
 * PC Price Compare - Mock Database & Data API
 * 
 * Stores compared:
 * 1. Advice
 * 2. JIB
 * 3. iHAVECPU
 * 
 * NOTE: Prototype Demo with simulated prices.
 */

const PRODUCTS_DATA = [
  {
    "id": 1,
    "name": "NVIDIA GeForce RTX 5060 Ti 16GB",
    "brand": "NVIDIA",
    "category": "GPU",
    "badge": "🔥 Best Deal",
    "image": "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&auto=format&fit=crop&q=80",
    "releaseYear": 2025,
    "rating": 4.8,
    "reviewsCount": 142,
    "description": "Next-gen Blackwell architecture with 16GB GDDR7 memory. Exceptional 1440p gaming performance with DLSS 4 and advanced ray tracing.",
    "specs": {
      "GPU Engine": "Blackwell GB206",
      "CUDA Cores": "4,608",
      "Boost Clock": "2,570 MHz",
      "Memory": "16 GB GDDR7",
      "Bus Width": "128-bit",
      "TDP": "165W",
      "Recommended PSU": "550W",
      "Interface": "PCIe 5.0 x8"
    },
    "stores": [
      {
        "name": "Advice",
        "price": 15990,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.advice.co.th"
      },
      {
        "name": "JIB",
        "price": 16490,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.jib.co.th"
      },
      {
        "name": "iHAVECPU",
        "price": 15790,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years Onsite",
        "shipping": "Same Day Delivery",
        "storeUrl": "https://www.ihavecpu.com"
      }
    ],
    "priceHistory": [
      {
        "day": "30 days ago",
        "price": 16990
      },
      {
        "day": "21 days ago",
        "price": 16490
      },
      {
        "day": "14 days ago",
        "price": 16190
      },
      {
        "day": "7 days ago",
        "price": 15990
      },
      {
        "day": "Today",
        "price": 15790
      }
    ]
  },
  {
    "id": 2,
    "name": "NVIDIA GeForce RTX 5070 12GB",
    "brand": "NVIDIA",
    "category": "GPU",
    "badge": "🔥 Best Deal",
    "image": "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&auto=format&fit=crop&q=80",
    "releaseYear": 2025,
    "rating": 4.9,
    "reviewsCount": 89,
    "description": "High-end 1440p / 4K gaming powerhouse. Powered by DLSS 4 and high-bandwidth GDDR7 memory for uncompromising frame rates.",
    "specs": {
      "GPU Engine": "Blackwell GB205",
      "CUDA Cores": "6,144",
      "Boost Clock": "2,680 MHz",
      "Memory": "12 GB GDDR7",
      "Bus Width": "192-bit",
      "TDP": "220W",
      "Recommended PSU": "650W",
      "Interface": "PCIe 5.0 x16"
    },
    "stores": [
      {
        "name": "Advice",
        "price": 23900,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.advice.co.th"
      },
      {
        "name": "JIB",
        "price": 24500,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.jib.co.th"
      },
      {
        "name": "iHAVECPU",
        "price": 23490,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years Onsite",
        "shipping": "Same Day Delivery",
        "storeUrl": "https://www.ihavecpu.com"
      }
    ],
    "priceHistory": [
      {
        "day": "30 days ago",
        "price": 25900
      },
      {
        "day": "21 days ago",
        "price": 24900
      },
      {
        "day": "14 days ago",
        "price": 24200
      },
      {
        "day": "7 days ago",
        "price": 23900
      },
      {
        "day": "Today",
        "price": 23490
      }
    ]
  },
  {
    "id": 3,
    "name": "NVIDIA GeForce RTX 5070 Ti 16GB",
    "brand": "NVIDIA",
    "category": "GPU",
    "badge": "🏆 Top Tier",
    "image": "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&auto=format&fit=crop&q=80",
    "releaseYear": 2025,
    "rating": 4.9,
    "reviewsCount": 65,
    "description": "Ultimate enthusiast-grade GPU tailored for 4K ray-traced gaming, creative rendering, and demanding AI workloads.",
    "specs": {
      "GPU Engine": "Blackwell GB203",
      "CUDA Cores": "8,960",
      "Boost Clock": "2,750 MHz",
      "Memory": "16 GB GDDR7",
      "Bus Width": "256-bit",
      "TDP": "285W",
      "Recommended PSU": "750W",
      "Interface": "PCIe 5.0 x16"
    },
    "stores": [
      {
        "name": "Advice",
        "price": 31900,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.advice.co.th"
      },
      {
        "name": "JIB",
        "price": 31490,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.jib.co.th"
      },
      {
        "name": "iHAVECPU",
        "price": 32500,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years Onsite",
        "shipping": "Same Day Delivery",
        "storeUrl": "https://www.ihavecpu.com"
      }
    ],
    "priceHistory": [
      {
        "day": "30 days ago",
        "price": 33900
      },
      {
        "day": "21 days ago",
        "price": 32900
      },
      {
        "day": "14 days ago",
        "price": 32200
      },
      {
        "day": "7 days ago",
        "price": 31800
      },
      {
        "day": "Today",
        "price": 31490
      }
    ]
  },
  {
    "id": 4,
    "name": "NVIDIA GeForce RTX 5060 8GB",
    "brand": "NVIDIA",
    "category": "GPU",
    "badge": "📉 Price Drop",
    "image": "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&auto=format&fit=crop&q=80",
    "releaseYear": 2025,
    "rating": 4.6,
    "reviewsCount": 210,
    "description": "The sweet spot for smooth 1080p and competitive esports gaming with ultra-low power consumption.",
    "specs": {
      "GPU Engine": "Blackwell GB206",
      "CUDA Cores": "3,584",
      "Boost Clock": "2,480 MHz",
      "Memory": "8 GB GDDR7",
      "Bus Width": "128-bit",
      "TDP": "115W",
      "Recommended PSU": "500W",
      "Interface": "PCIe 5.0 x8"
    },
    "stores": [
      {
        "name": "Advice",
        "price": 11990,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.advice.co.th"
      },
      {
        "name": "JIB",
        "price": 12290,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.jib.co.th"
      },
      {
        "name": "iHAVECPU",
        "price": 11750,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years Onsite",
        "shipping": "Same Day Delivery",
        "storeUrl": "https://www.ihavecpu.com"
      }
    ],
    "priceHistory": [
      {
        "day": "30 days ago",
        "price": 12900
      },
      {
        "day": "21 days ago",
        "price": 12490
      },
      {
        "day": "14 days ago",
        "price": 12100
      },
      {
        "day": "7 days ago",
        "price": 11900
      },
      {
        "day": "Today",
        "price": 11750
      }
    ]
  },
  {
    "id": 5,
    "name": "AMD Radeon RX 9070 16GB",
    "brand": "AMD",
    "category": "GPU",
    "badge": "🔥 Best Deal",
    "image": "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&auto=format&fit=crop&q=80",
    "releaseYear": 2025,
    "rating": 4.7,
    "reviewsCount": 78,
    "description": "RDNA 4 flagship contender offering 16GB VRAM, class-leading rasterization, and enhanced FSR 4 upscaling.",
    "specs": {
      "Architecture": "AMD RDNA 4",
      "Compute Units": "56",
      "Boost Clock": "2,650 MHz",
      "Memory": "16 GB GDDR6",
      "Bus Width": "256-bit",
      "TDP": "240W",
      "Recommended PSU": "700W"
    },
    "stores": [
      {
        "name": "Advice",
        "price": 21900,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.advice.co.th"
      },
      {
        "name": "JIB",
        "price": 22490,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.jib.co.th"
      },
      {
        "name": "iHAVECPU",
        "price": 20990,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years Onsite",
        "shipping": "Same Day Delivery",
        "storeUrl": "https://www.ihavecpu.com"
      }
    ],
    "priceHistory": [
      {
        "day": "30 days ago",
        "price": 23500
      },
      {
        "day": "21 days ago",
        "price": 22800
      },
      {
        "day": "14 days ago",
        "price": 21900
      },
      {
        "day": "7 days ago",
        "price": 21400
      },
      {
        "day": "Today",
        "price": 20990
      }
    ]
  },
  {
    "id": 6,
    "name": "AMD Radeon RX 7800 XT 16GB",
    "brand": "AMD",
    "category": "GPU",
    "badge": "💰 Best Value",
    "image": "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&auto=format&fit=crop&q=80",
    "releaseYear": 2024,
    "rating": 4.8,
    "reviewsCount": 195,
    "description": "Incredible 1440p gaming value with 16GB GDDR6 memory and massive raw raster horsepower.",
    "specs": {
      "Architecture": "AMD RDNA 3",
      "Compute Units": "60",
      "Boost Clock": "2,430 MHz",
      "Memory": "16 GB GDDR6",
      "Bus Width": "256-bit",
      "TDP": "263W",
      "Recommended PSU": "700W"
    },
    "stores": [
      {
        "name": "Advice",
        "price": 18490,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.advice.co.th"
      },
      {
        "name": "JIB",
        "price": 18900,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.jib.co.th"
      },
      {
        "name": "iHAVECPU",
        "price": 17990,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years Onsite",
        "shipping": "Same Day Delivery",
        "storeUrl": "https://www.ihavecpu.com"
      }
    ],
    "priceHistory": [
      {
        "day": "30 days ago",
        "price": 19900
      },
      {
        "day": "21 days ago",
        "price": 19200
      },
      {
        "day": "14 days ago",
        "price": 18600
      },
      {
        "day": "7 days ago",
        "price": 18200
      },
      {
        "day": "Today",
        "price": 17990
      }
    ]
  },
  {
    "id": 7,
    "name": "AMD Ryzen 7 7800X3D",
    "brand": "AMD",
    "category": "CPU",
    "badge": "🏆 Gamer's Choice",
    "image": "https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=600&auto=format&fit=crop&q=80",
    "releaseYear": 2024,
    "rating": 5,
    "reviewsCount": 380,
    "description": "The undisputed champion of gaming processors featuring 3D V-Cache technology for record-breaking frame rates.",
    "specs": {
      "Socket": "AM5",
      "Cores / Threads": "8 Cores / 16 Threads",
      "Base / Boost Clock": "4.2 GHz / 5.0 GHz",
      "L3 Cache": "96 MB (3D V-Cache)",
      "TDP": "120W",
      "PCIe": "PCIe 5.0"
    },
    "stores": [
      {
        "name": "Advice",
        "price": 15400,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.advice.co.th"
      },
      {
        "name": "JIB",
        "price": 15900,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.jib.co.th"
      },
      {
        "name": "iHAVECPU",
        "price": 14990,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years Onsite",
        "shipping": "Same Day Delivery",
        "storeUrl": "https://www.ihavecpu.com"
      }
    ],
    "priceHistory": [
      {
        "day": "30 days ago",
        "price": 16200
      },
      {
        "day": "21 days ago",
        "price": 15800
      },
      {
        "day": "14 days ago",
        "price": 15400
      },
      {
        "day": "7 days ago",
        "price": 15100
      },
      {
        "day": "Today",
        "price": 14990
      }
    ]
  },
  {
    "id": 8,
    "name": "AMD Ryzen 5 7600",
    "brand": "AMD",
    "category": "CPU",
    "badge": "💰 Best Value",
    "image": "https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=600&auto=format&fit=crop&q=80",
    "releaseYear": 2024,
    "rating": 4.7,
    "reviewsCount": 195,
    "description": "Incredible price-to-performance entry point into the AM5 DDR5 platform, bundled with Wraith Stealth cooler.",
    "specs": {
      "Socket": "AM5",
      "Cores / Threads": "6 Cores / 12 Threads",
      "Base / Boost Clock": "3.8 GHz / 5.1 GHz",
      "L3 Cache": "32 MB",
      "TDP": "65W",
      "Cooler": "Wraith Stealth"
    },
    "stores": [
      {
        "name": "Advice",
        "price": 6890,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.advice.co.th"
      },
      {
        "name": "JIB",
        "price": 7190,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.jib.co.th"
      },
      {
        "name": "iHAVECPU",
        "price": 6690,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years Onsite",
        "shipping": "Same Day Delivery",
        "storeUrl": "https://www.ihavecpu.com"
      }
    ],
    "priceHistory": [
      {
        "day": "30 days ago",
        "price": 7490
      },
      {
        "day": "21 days ago",
        "price": 7190
      },
      {
        "day": "14 days ago",
        "price": 6990
      },
      {
        "day": "7 days ago",
        "price": 6790
      },
      {
        "day": "Today",
        "price": 6690
      }
    ]
  },
  {
    "id": 9,
    "name": "AMD Ryzen 9 9950X",
    "brand": "AMD",
    "category": "CPU",
    "badge": "🏆 Top Tier",
    "image": "https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=600&auto=format&fit=crop&q=80",
    "releaseYear": 2025,
    "rating": 4.9,
    "reviewsCount": 52,
    "description": "16-core Zen 5 flagship designed for heavy creators, multi-threaded simulation, and ultra-high-end gaming.",
    "specs": {
      "Socket": "AM5",
      "Cores / Threads": "16 Cores / 32 Threads",
      "Base / Boost Clock": "4.3 GHz / 5.7 GHz",
      "L3 Cache": "64 MB",
      "TDP": "170W"
    },
    "stores": [
      {
        "name": "Advice",
        "price": 24900,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.advice.co.th"
      },
      {
        "name": "JIB",
        "price": 24490,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.jib.co.th"
      },
      {
        "name": "iHAVECPU",
        "price": 25200,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years Onsite",
        "shipping": "Same Day Delivery",
        "storeUrl": "https://www.ihavecpu.com"
      }
    ],
    "priceHistory": [
      {
        "day": "30 days ago",
        "price": 26900
      },
      {
        "day": "21 days ago",
        "price": 25900
      },
      {
        "day": "14 days ago",
        "price": 25200
      },
      {
        "day": "7 days ago",
        "price": 24800
      },
      {
        "day": "Today",
        "price": 24490
      }
    ]
  },
  {
    "id": 10,
    "name": "Intel Core i5-14400F",
    "brand": "Intel",
    "category": "CPU",
    "badge": "💰 Best Value",
    "image": "https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=600&auto=format&fit=crop&q=80",
    "releaseYear": 2024,
    "rating": 4.6,
    "reviewsCount": 168,
    "description": "Versatile 10-core hybrid processor offering incredible budget gaming performance with LGA1700 DDR4/DDR5 flexibility.",
    "specs": {
      "Socket": "LGA1700",
      "Cores / Threads": "10 Cores (6P + 4E) / 16 Threads",
      "Max Turbo": "4.7 GHz",
      "Cache": "20 MB",
      "TDP": "65W - 148W"
    },
    "stores": [
      {
        "name": "Advice",
        "price": 6990,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.advice.co.th"
      },
      {
        "name": "JIB",
        "price": 7290,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.jib.co.th"
      },
      {
        "name": "iHAVECPU",
        "price": 6790,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years Onsite",
        "shipping": "Same Day Delivery",
        "storeUrl": "https://www.ihavecpu.com"
      }
    ],
    "priceHistory": [
      {
        "day": "30 days ago",
        "price": 7490
      },
      {
        "day": "21 days ago",
        "price": 7150
      },
      {
        "day": "14 days ago",
        "price": 6990
      },
      {
        "day": "7 days ago",
        "price": 6850
      },
      {
        "day": "Today",
        "price": 6790
      }
    ]
  },
  {
    "id": 11,
    "name": "Intel Core i7-14700K",
    "brand": "Intel",
    "category": "CPU",
    "badge": "🔥 Best Deal",
    "image": "https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=600&auto=format&fit=crop&q=80",
    "releaseYear": 2024,
    "rating": 4.8,
    "reviewsCount": 140,
    "description": "20 cores of pure power with high clock speeds up to 5.6 GHz, ideal for high-framerate streaming and 4K video editing.",
    "specs": {
      "Socket": "LGA1700",
      "Cores / Threads": "20 Cores (8P + 12E) / 28 Threads",
      "Max Turbo": "5.6 GHz",
      "Cache": "33 MB",
      "TDP": "125W - 253W"
    },
    "stores": [
      {
        "name": "Advice",
        "price": 15690,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.advice.co.th"
      },
      {
        "name": "JIB",
        "price": 16290,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.jib.co.th"
      },
      {
        "name": "iHAVECPU",
        "price": 15490,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years Onsite",
        "shipping": "Same Day Delivery",
        "storeUrl": "https://www.ihavecpu.com"
      }
    ],
    "priceHistory": [
      {
        "day": "30 days ago",
        "price": 16990
      },
      {
        "day": "21 days ago",
        "price": 16300
      },
      {
        "day": "14 days ago",
        "price": 15890
      },
      {
        "day": "7 days ago",
        "price": 15600
      },
      {
        "day": "Today",
        "price": 15490
      }
    ]
  },
  {
    "id": 12,
    "name": "Intel Core i9-14900K",
    "brand": "Intel",
    "category": "CPU",
    "badge": "🏆 Top Tier",
    "image": "https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=600&auto=format&fit=crop&q=80",
    "releaseYear": 2024,
    "rating": 4.8,
    "reviewsCount": 115,
    "description": "24-core monster processor reaching up to 6.0 GHz out of the box for extreme workloads and enthusiast gaming.",
    "specs": {
      "Socket": "LGA1700",
      "Cores / Threads": "24 Cores (8P + 16E) / 32 Threads",
      "Max Turbo": "6.0 GHz",
      "Cache": "36 MB",
      "TDP": "125W - 253W"
    },
    "stores": [
      {
        "name": "Advice",
        "price": 21900,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.advice.co.th"
      },
      {
        "name": "JIB",
        "price": 21790,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.jib.co.th"
      },
      {
        "name": "iHAVECPU",
        "price": 22400,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years Onsite",
        "shipping": "Same Day Delivery",
        "storeUrl": "https://www.ihavecpu.com"
      }
    ],
    "priceHistory": [
      {
        "day": "30 days ago",
        "price": 23500
      },
      {
        "day": "21 days ago",
        "price": 22800
      },
      {
        "day": "14 days ago",
        "price": 22100
      },
      {
        "day": "7 days ago",
        "price": 21900
      },
      {
        "day": "Today",
        "price": 21790
      }
    ]
  },
  {
    "id": 13,
    "name": "Kingston Fury Beast RGB DDR5 32GB (2x16GB) 6000MHz CL30",
    "brand": "Kingston",
    "category": "RAM",
    "badge": "💰 Best Value",
    "image": "https://images.unsplash.com/photo-1562976540-1502c2145186?w=600&auto=format&fit=crop&q=80",
    "releaseYear": 2024,
    "rating": 4.8,
    "reviewsCount": 220,
    "description": "Optimized for AMD EXPO and Intel XMP 3.0 with ultra-tight CL30 latency and customizable dynamic RGB lighting.",
    "specs": {
      "Type": "DDR5 Desktop RAM",
      "Capacity": "32GB (2x 16GB)",
      "Speed": "6000 MHz",
      "Latency": "CL30-36-36-76",
      "Voltage": "1.35V",
      "Profile": "AMD EXPO & Intel XMP 3.0"
    },
    "stores": [
      {
        "name": "Advice",
        "price": 4390,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "Lifetime",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.advice.co.th"
      },
      {
        "name": "JIB",
        "price": 4590,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "Lifetime",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.jib.co.th"
      },
      {
        "name": "iHAVECPU",
        "price": 4190,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "Lifetime",
        "shipping": "Same Day Delivery",
        "storeUrl": "https://www.ihavecpu.com"
      }
    ],
    "priceHistory": [
      {
        "day": "30 days ago",
        "price": 4790
      },
      {
        "day": "21 days ago",
        "price": 4550
      },
      {
        "day": "14 days ago",
        "price": 4390
      },
      {
        "day": "7 days ago",
        "price": 4250
      },
      {
        "day": "Today",
        "price": 4190
      }
    ]
  },
  {
    "id": 14,
    "name": "Corsair Vengeance RGB DDR5 32GB (2x16GB) 6000MHz CL36",
    "brand": "Corsair",
    "category": "RAM",
    "badge": "🔥 Best Deal",
    "image": "https://images.unsplash.com/photo-1562976540-1502c2145186?w=600&auto=format&fit=crop&q=80",
    "releaseYear": 2024,
    "rating": 4.7,
    "reviewsCount": 175,
    "description": "Iconic Corsair design with ten-zone panoramic RGB lighting and iCUE software synchronization.",
    "specs": {
      "Type": "DDR5 Desktop RAM",
      "Capacity": "32GB (2x 16GB)",
      "Speed": "6000 MHz",
      "Latency": "CL36-44-44-96",
      "Voltage": "1.35V",
      "Profile": "Intel XMP 3.0 & AMD EXPO"
    },
    "stores": [
      {
        "name": "Advice",
        "price": 4250,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "Lifetime",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.advice.co.th"
      },
      {
        "name": "JIB",
        "price": 4690,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "Lifetime",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.jib.co.th"
      },
      {
        "name": "iHAVECPU",
        "price": 4090,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "Lifetime",
        "shipping": "Same Day Delivery",
        "storeUrl": "https://www.ihavecpu.com"
      }
    ],
    "priceHistory": [
      {
        "day": "30 days ago",
        "price": 4890
      },
      {
        "day": "21 days ago",
        "price": 4500
      },
      {
        "day": "14 days ago",
        "price": 4300
      },
      {
        "day": "7 days ago",
        "price": 4190
      },
      {
        "day": "Today",
        "price": 4090
      }
    ]
  },
  {
    "id": 15,
    "name": "G.Skill Trident Z5 RGB DDR5 32GB (2x16GB) 6400MHz CL32",
    "brand": "G.Skill",
    "category": "RAM",
    "badge": "🏆 Top Tier",
    "image": "https://images.unsplash.com/photo-1562976540-1502c2145186?w=600&auto=format&fit=crop&q=80",
    "releaseYear": 2024,
    "rating": 4.9,
    "reviewsCount": 88,
    "description": "Enthusiast-level DDR5 memory kit with sleek brushed aluminum heatsink and high-speed 6400MT/s transfer rates.",
    "specs": {
      "Type": "DDR5 Desktop RAM",
      "Capacity": "32GB (2x 16GB)",
      "Speed": "6400 MHz",
      "Latency": "CL32-39-39-102",
      "Voltage": "1.40V",
      "Profile": "Intel XMP 3.0 Ready"
    },
    "stores": [
      {
        "name": "Advice",
        "price": 5290,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "Lifetime",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.advice.co.th"
      },
      {
        "name": "JIB",
        "price": 5190,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "Lifetime",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.jib.co.th"
      },
      {
        "name": "iHAVECPU",
        "price": 5450,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "Lifetime",
        "shipping": "Same Day Delivery",
        "storeUrl": "https://www.ihavecpu.com"
      }
    ],
    "priceHistory": [
      {
        "day": "30 days ago",
        "price": 5690
      },
      {
        "day": "21 days ago",
        "price": 5450
      },
      {
        "day": "14 days ago",
        "price": 5300
      },
      {
        "day": "7 days ago",
        "price": 5220
      },
      {
        "day": "Today",
        "price": 5190
      }
    ]
  },
  {
    "id": 16,
    "name": "Samsung 990 EVO Plus 1TB PCIe 4.0 / 5.0 NVMe M.2",
    "brand": "Samsung",
    "category": "SSD",
    "badge": "📉 Price Drop",
    "image": "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600&auto=format&fit=crop&q=80",
    "releaseYear": 2024,
    "rating": 4.8,
    "reviewsCount": 310,
    "description": "Versatile hybrid PCIe 4.0/5.0 NVMe SSD delivering up to 7,250 MB/s sequential read speeds with intelligent power efficiency.",
    "specs": {
      "Form Factor": "M.2 2280",
      "Capacity": "1TB",
      "Interface": "PCIe Gen 4.0 x4 / 5.0 x2",
      "Seq Read": "7,250 MB/s",
      "Seq Write": "6,300 MB/s",
      "Endurance": "600 TBW"
    },
    "stores": [
      {
        "name": "Advice",
        "price": 3390,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "5 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.advice.co.th"
      },
      {
        "name": "JIB",
        "price": 3590,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "5 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.jib.co.th"
      },
      {
        "name": "iHAVECPU",
        "price": 3250,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "5 Years",
        "shipping": "Same Day Delivery",
        "storeUrl": "https://www.ihavecpu.com"
      }
    ],
    "priceHistory": [
      {
        "day": "30 days ago",
        "price": 3890
      },
      {
        "day": "21 days ago",
        "price": 3600
      },
      {
        "day": "14 days ago",
        "price": 3450
      },
      {
        "day": "7 days ago",
        "price": 3300
      },
      {
        "day": "Today",
        "price": 3250
      }
    ]
  },
  {
    "id": 17,
    "name": "WD Black SN850X 1TB PCIe 4.0 NVMe M.2",
    "brand": "Western Digital",
    "category": "SSD",
    "badge": "🔥 Best Deal",
    "image": "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600&auto=format&fit=crop&q=80",
    "releaseYear": 2024,
    "rating": 4.9,
    "reviewsCount": 260,
    "description": "Crush loading times with top-tier gaming speeds up to 7,300 MB/s and Game Mode 2.0 predictive caching.",
    "specs": {
      "Form Factor": "M.2 2280",
      "Capacity": "1TB",
      "Interface": "PCIe Gen 4.0 x4 NVMe",
      "Seq Read": "7,300 MB/s",
      "Seq Write": "6,300 MB/s",
      "Endurance": "600 TBW"
    },
    "stores": [
      {
        "name": "Advice",
        "price": 3490,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "5 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.advice.co.th"
      },
      {
        "name": "JIB",
        "price": 3890,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "5 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.jib.co.th"
      },
      {
        "name": "iHAVECPU",
        "price": 3390,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "5 Years",
        "shipping": "Same Day Delivery",
        "storeUrl": "https://www.ihavecpu.com"
      }
    ],
    "priceHistory": [
      {
        "day": "30 days ago",
        "price": 4100
      },
      {
        "day": "21 days ago",
        "price": 3850
      },
      {
        "day": "14 days ago",
        "price": 3600
      },
      {
        "day": "7 days ago",
        "price": 3450
      },
      {
        "day": "Today",
        "price": 3390
      }
    ]
  },
  {
    "id": 18,
    "name": "Crucial T500 2TB PCIe 4.0 NVMe M.2 with Heatsink",
    "brand": "Crucial",
    "category": "SSD",
    "badge": "🔥 Best Deal",
    "image": "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600&auto=format&fit=crop&q=80",
    "releaseYear": 2024,
    "rating": 4.8,
    "reviewsCount": 94,
    "description": "Massive 2TB ultra-fast NVMe storage featuring Micron 232-layer 3D TLC NAND and low-profile integrated heatsink.",
    "specs": {
      "Form Factor": "M.2 2280 with Heatsink",
      "Capacity": "2TB",
      "Interface": "PCIe Gen 4.0 x4",
      "Seq Read": "7,400 MB/s",
      "Seq Write": "7,000 MB/s",
      "Endurance": "1200 TBW"
    },
    "stores": [
      {
        "name": "Advice",
        "price": 5890,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "5 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.advice.co.th"
      },
      {
        "name": "JIB",
        "price": 5790,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "5 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.jib.co.th"
      },
      {
        "name": "iHAVECPU",
        "price": 6100,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "5 Years",
        "shipping": "Same Day Delivery",
        "storeUrl": "https://www.ihavecpu.com"
      }
    ],
    "priceHistory": [
      {
        "day": "30 days ago",
        "price": 6390
      },
      {
        "day": "21 days ago",
        "price": 6100
      },
      {
        "day": "14 days ago",
        "price": 5950
      },
      {
        "day": "7 days ago",
        "price": 5850
      },
      {
        "day": "Today",
        "price": 5790
      }
    ]
  },
  {
    "id": 19,
    "name": "ASUS ROG STRIX B650-A GAMING WIFI",
    "brand": "ASUS",
    "category": "Motherboard",
    "badge": "🔥 Best Deal",
    "image": "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=80",
    "releaseYear": 2024,
    "rating": 4.8,
    "reviewsCount": 112,
    "description": "Striking white/silver aesthetic with robust 12+2 power stages, WiFi 6E, PCIe 5.0 M.2 slot, and SupremeFX 7.1 audio.",
    "specs": {
      "Socket": "AM5",
      "Chipset": "AMD B650",
      "Form Factor": "ATX",
      "Memory": "4x DDR5 (up to 7600+ MT/s OC)",
      "VRM": "12+2 Stages (60A)",
      "M.2 Slots": "3x M.2",
      "Networking": "2.5Gb LAN + Wi-Fi 6E"
    },
    "stores": [
      {
        "name": "Advice",
        "price": 8490,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.advice.co.th"
      },
      {
        "name": "JIB",
        "price": 8890,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.jib.co.th"
      },
      {
        "name": "iHAVECPU",
        "price": 8290,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Same Day Delivery",
        "storeUrl": "https://www.ihavecpu.com"
      }
    ],
    "priceHistory": [
      {
        "day": "30 days ago",
        "price": 9200
      },
      {
        "day": "21 days ago",
        "price": 8750
      },
      {
        "day": "14 days ago",
        "price": 8500
      },
      {
        "day": "7 days ago",
        "price": 8390
      },
      {
        "day": "Today",
        "price": 8290
      }
    ]
  },
  {
    "id": 20,
    "name": "MSI MAG B650 TOMAHAWK WIFI",
    "brand": "MSI",
    "category": "Motherboard",
    "badge": "💰 Best Value",
    "image": "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=80",
    "releaseYear": 2024,
    "rating": 4.9,
    "reviewsCount": 184,
    "description": "Military stealth design featuring heavy-plated VRM heatsinks, 14+2+1 Duet Rail Power System, and Lightning Gen 4 M.2.",
    "specs": {
      "Socket": "AM5",
      "Chipset": "AMD B650",
      "Form Factor": "ATX",
      "Memory": "4x DDR5",
      "VRM": "14+2+1 Duet Rail (80A)",
      "M.2 Slots": "3x M.2 PCIe 4.0",
      "Networking": "2.5G LAN + Wi-Fi 6E"
    },
    "stores": [
      {
        "name": "Advice",
        "price": 7490,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.advice.co.th"
      },
      {
        "name": "JIB",
        "price": 7790,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.jib.co.th"
      },
      {
        "name": "iHAVECPU",
        "price": 7290,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Same Day Delivery",
        "storeUrl": "https://www.ihavecpu.com"
      }
    ],
    "priceHistory": [
      {
        "day": "30 days ago",
        "price": 8190
      },
      {
        "day": "21 days ago",
        "price": 7750
      },
      {
        "day": "14 days ago",
        "price": 7500
      },
      {
        "day": "7 days ago",
        "price": 7350
      },
      {
        "day": "Today",
        "price": 7290
      }
    ]
  },
  {
    "id": 21,
    "name": "GIGABYTE Z790 AORUS ELITE AX",
    "brand": "GIGABYTE",
    "category": "Motherboard",
    "badge": "🏆 Top Tier",
    "image": "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=80",
    "releaseYear": 2024,
    "rating": 4.7,
    "reviewsCount": 96,
    "description": "Premium Intel LGA1700 motherboard with Twin 16+1+2 Digital VRM, 4x M.2 Thermal Guard, and Wi-Fi 6E.",
    "specs": {
      "Socket": "LGA1700",
      "Chipset": "Intel Z790",
      "Form Factor": "ATX",
      "Memory": "4x DDR5",
      "VRM": "Twin 16+1+2 (70A)",
      "M.2 Slots": "4x PCIe 4.0 M.2",
      "Networking": "2.5GbE LAN + Wi-Fi 6E"
    },
    "stores": [
      {
        "name": "Advice",
        "price": 9890,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.advice.co.th"
      },
      {
        "name": "JIB",
        "price": 9690,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.jib.co.th"
      },
      {
        "name": "iHAVECPU",
        "price": 9990,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Same Day Delivery",
        "storeUrl": "https://www.ihavecpu.com"
      }
    ],
    "priceHistory": [
      {
        "day": "30 days ago",
        "price": 10500
      },
      {
        "day": "21 days ago",
        "price": 10100
      },
      {
        "day": "14 days ago",
        "price": 9850
      },
      {
        "day": "7 days ago",
        "price": 9750
      },
      {
        "day": "Today",
        "price": 9690
      }
    ]
  },
  {
    "id": 22,
    "name": "Corsair RM750e 750W 80+ Gold Fully Modular ATX 3.0",
    "brand": "Corsair",
    "category": "PSU",
    "badge": "💰 Best Value",
    "image": "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&auto=format&fit=crop&q=80",
    "releaseYear": 2024,
    "rating": 4.9,
    "reviewsCount": 165,
    "description": "Quiet, reliable 80 PLUS Gold efficiency with native PCIe 5.0 12V-2x6 cable support for modern graphics cards.",
    "specs": {
      "Wattage": "750W",
      "Efficiency": "80 PLUS Gold",
      "Modularity": "Fully Modular",
      "Standard": "ATX 3.0 / PCIe 5.0",
      "Fan": "120mm Rifle Bearing Zero RPM"
    },
    "stores": [
      {
        "name": "Advice",
        "price": 3690,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "7-10 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.advice.co.th"
      },
      {
        "name": "JIB",
        "price": 3890,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "7-10 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.jib.co.th"
      },
      {
        "name": "iHAVECPU",
        "price": 3550,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "7-10 Years",
        "shipping": "Same Day Delivery",
        "storeUrl": "https://www.ihavecpu.com"
      }
    ],
    "priceHistory": [
      {
        "day": "30 days ago",
        "price": 4190
      },
      {
        "day": "21 days ago",
        "price": 3850
      },
      {
        "day": "14 days ago",
        "price": 3690
      },
      {
        "day": "7 days ago",
        "price": 3590
      },
      {
        "day": "Today",
        "price": 3550
      }
    ]
  },
  {
    "id": 23,
    "name": "Seasonic Focus GX-850 850W 80+ Gold Fully Modular ATX 3.0",
    "brand": "Seasonic",
    "category": "PSU",
    "badge": "🏆 Top Tier",
    "image": "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&auto=format&fit=crop&q=80",
    "releaseYear": 2024,
    "rating": 5,
    "reviewsCount": 140,
    "description": "Benchmark Japanese capacitor reliability, 10-year warranty, and hybrid digital fan control.",
    "specs": {
      "Wattage": "850W",
      "Efficiency": "80 PLUS Gold",
      "Modularity": "Fully Modular",
      "Standard": "ATX 3.0 / PCIe 5.0",
      "Fan": "135mm FDB Fan",
      "Warranty": "10 Years"
    },
    "stores": [
      {
        "name": "Advice",
        "price": 4790,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "7-10 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.advice.co.th"
      },
      {
        "name": "JIB",
        "price": 4690,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "7-10 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.jib.co.th"
      },
      {
        "name": "iHAVECPU",
        "price": 4950,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "7-10 Years",
        "shipping": "Same Day Delivery",
        "storeUrl": "https://www.ihavecpu.com"
      }
    ],
    "priceHistory": [
      {
        "day": "30 days ago",
        "price": 5200
      },
      {
        "day": "21 days ago",
        "price": 4950
      },
      {
        "day": "14 days ago",
        "price": 4800
      },
      {
        "day": "7 days ago",
        "price": 4720
      },
      {
        "day": "Today",
        "price": 4690
      }
    ]
  },
  {
    "id": 24,
    "name": "Thermaltake Toughpower GF3 1000W 80+ Gold ATX 3.0",
    "brand": "Thermaltake",
    "category": "PSU",
    "badge": "🔥 Best Deal",
    "image": "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&auto=format&fit=crop&q=80",
    "releaseYear": 2024,
    "rating": 4.8,
    "reviewsCount": 75,
    "description": "Heavyweight 1000W output with native PCIe 12+4pin connector for RTX 4090 / 5080 / 5090 level cards.",
    "specs": {
      "Wattage": "1000W",
      "Efficiency": "80 PLUS Gold",
      "Modularity": "Fully Modular",
      "Standard": "ATX 3.0 & PCIe 5.0 12VHPWR (up to 600W)"
    },
    "stores": [
      {
        "name": "Advice",
        "price": 5790,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "7-10 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.advice.co.th"
      },
      {
        "name": "JIB",
        "price": 6190,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "7-10 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.jib.co.th"
      },
      {
        "name": "iHAVECPU",
        "price": 5490,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "7-10 Years",
        "shipping": "Same Day Delivery",
        "storeUrl": "https://www.ihavecpu.com"
      }
    ],
    "priceHistory": [
      {
        "day": "30 days ago",
        "price": 6490
      },
      {
        "day": "21 days ago",
        "price": 5990
      },
      {
        "day": "14 days ago",
        "price": 5750
      },
      {
        "day": "7 days ago",
        "price": 5590
      },
      {
        "day": "Today",
        "price": 5490
      }
    ]
  },
  {
    "id": 25,
    "name": "Lian Li O11 Dynamic EVO RGB Black",
    "brand": "Lian Li",
    "category": "Case",
    "badge": "🏆 Showcase Champ",
    "image": "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=600&auto=format&fit=crop&q=80",
    "releaseYear": 2024,
    "rating": 4.9,
    "reviewsCount": 155,
    "description": "Dual-chamber modular showcase chassis with seamless wrap-around dual tempered glass panels and ARGB light strips.",
    "specs": {
      "Type": "Dual-Chamber Mid-Tower",
      "Motherboard": "E-ATX, ATX, M-ATX, ITX",
      "Max GPU Length": "455 mm",
      "Max CPU Cooler": "167 mm",
      "Radiator Support": "Up to 420mm Top / 360mm Side"
    },
    "stores": [
      {
        "name": "Advice",
        "price": 5690,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "1-2 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.advice.co.th"
      },
      {
        "name": "JIB",
        "price": 5990,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "1-2 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.jib.co.th"
      },
      {
        "name": "iHAVECPU",
        "price": 5490,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "1-2 Years",
        "shipping": "Same Day Delivery",
        "storeUrl": "https://www.ihavecpu.com"
      }
    ],
    "priceHistory": [
      {
        "day": "30 days ago",
        "price": 6200
      },
      {
        "day": "21 days ago",
        "price": 5850
      },
      {
        "day": "14 days ago",
        "price": 5690
      },
      {
        "day": "7 days ago",
        "price": 5550
      },
      {
        "day": "Today",
        "price": 5490
      }
    ]
  },
  {
    "id": 26,
    "name": "NZXT H9 Flow Dual-Chamber Mid-Tower Case",
    "brand": "NZXT",
    "category": "Case",
    "badge": "🔥 Best Deal",
    "image": "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=600&auto=format&fit=crop&q=80",
    "releaseYear": 2024,
    "rating": 4.8,
    "reviewsCount": 120,
    "description": "Perforated top and side panels deliver incredible cooling airflow with uninterrupted panoramic glass viewing.",
    "specs": {
      "Type": "Dual-Chamber Mid-Tower",
      "Motherboard": "ATX, Micro-ATX, Mini-ITX",
      "Included Fans": "4x F120Q 120mm Fans",
      "GPU Max Length": "435 mm",
      "Radiator": "Up to 360mm"
    },
    "stores": [
      {
        "name": "Advice",
        "price": 5490,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "1-2 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.advice.co.th"
      },
      {
        "name": "JIB",
        "price": 5890,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "1-2 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.jib.co.th"
      },
      {
        "name": "iHAVECPU",
        "price": 5290,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "1-2 Years",
        "shipping": "Same Day Delivery",
        "storeUrl": "https://www.ihavecpu.com"
      }
    ],
    "priceHistory": [
      {
        "day": "30 days ago",
        "price": 6100
      },
      {
        "day": "21 days ago",
        "price": 5690
      },
      {
        "day": "14 days ago",
        "price": 5490
      },
      {
        "day": "7 days ago",
        "price": 5350
      },
      {
        "day": "Today",
        "price": 5290
      }
    ]
  },
  {
    "id": 27,
    "name": "Montech SKY TWO ARGB Glass Mid-Tower",
    "brand": "Montech",
    "category": "Case",
    "badge": "💰 Best Value",
    "image": "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=600&auto=format&fit=crop&q=80",
    "releaseYear": 2024,
    "rating": 4.7,
    "reviewsCount": 88,
    "description": "Dual glass panoramic design featuring 4 pre-installed high-performance RX120 reversed ARGB PWM fans.",
    "specs": {
      "Type": "Mid-Tower Curved Glass",
      "Motherboard": "ATX, M-ATX, ITX",
      "Included Fans": "4x ARGB PWM Fans (3 Reversed)",
      "GPU Max Length": "400 mm"
    },
    "stores": [
      {
        "name": "Advice",
        "price": 2790,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "1-2 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.advice.co.th"
      },
      {
        "name": "JIB",
        "price": 2990,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "1-2 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.jib.co.th"
      },
      {
        "name": "iHAVECPU",
        "price": 2650,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "1-2 Years",
        "shipping": "Same Day Delivery",
        "storeUrl": "https://www.ihavecpu.com"
      }
    ],
    "priceHistory": [
      {
        "day": "30 days ago",
        "price": 3190
      },
      {
        "day": "21 days ago",
        "price": 2900
      },
      {
        "day": "14 days ago",
        "price": 2790
      },
      {
        "day": "7 days ago",
        "price": 2690
      },
      {
        "day": "Today",
        "price": 2650
      }
    ]
  },
  {
    "id": 28,
    "name": "Samsung Odyssey G7 27 inch QHD 240Hz 1000R Curved",
    "brand": "Samsung",
    "category": "Monitor",
    "badge": "🔥 Best Deal",
    "image": "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&auto=format&fit=crop&q=80",
    "releaseYear": 2024,
    "rating": 4.8,
    "reviewsCount": 165,
    "description": "Deep 1000R curved gaming monitor with 240Hz refresh rate, 1ms response time, QLED Quantum Dot, and HDR600.",
    "specs": {
      "Screen Size": "27 Inch Curved 1000R",
      "Resolution": "QHD (2560 x 1440)",
      "Panel": "VA QLED Quantum Dot",
      "Refresh Rate": "240 Hz",
      "Response Time": "1ms",
      "HDR": "DisplayHDR 600"
    },
    "stores": [
      {
        "name": "Advice",
        "price": 14900,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.advice.co.th"
      },
      {
        "name": "JIB",
        "price": 15500,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.jib.co.th"
      },
      {
        "name": "iHAVECPU",
        "price": 14490,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years Onsite",
        "shipping": "Same Day Delivery",
        "storeUrl": "https://www.ihavecpu.com"
      }
    ],
    "priceHistory": [
      {
        "day": "30 days ago",
        "price": 16200
      },
      {
        "day": "21 days ago",
        "price": 15400
      },
      {
        "day": "14 days ago",
        "price": 14900
      },
      {
        "day": "7 days ago",
        "price": 14600
      },
      {
        "day": "Today",
        "price": 14490
      }
    ]
  },
  {
    "id": 29,
    "name": "LG UltraGear 27GR93U-B 27 inch 4K UHD 144Hz IPS",
    "brand": "LG",
    "category": "Monitor",
    "badge": "🏆 4K Clarity",
    "image": "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&auto=format&fit=crop&q=80",
    "releaseYear": 2024,
    "rating": 4.9,
    "reviewsCount": 92,
    "description": "Razor-sharp 4K UHD gaming with Fast IPS 1ms response, HDMI 2.1 4K 144Hz for PC & PS5, and DCI-P3 95% color.",
    "specs": {
      "Screen Size": "27 Inch Flat",
      "Resolution": "4K UHD (3840 x 2160)",
      "Panel": "Fast IPS 1ms",
      "Refresh Rate": "144 Hz",
      "HDR": "DisplayHDR 400",
      "Ports": "2x HDMI 2.1, 1x DP 1.4"
    },
    "stores": [
      {
        "name": "Advice",
        "price": 16900,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.advice.co.th"
      },
      {
        "name": "JIB",
        "price": 16490,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.jib.co.th"
      },
      {
        "name": "iHAVECPU",
        "price": 17200,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years Onsite",
        "shipping": "Same Day Delivery",
        "storeUrl": "https://www.ihavecpu.com"
      }
    ],
    "priceHistory": [
      {
        "day": "30 days ago",
        "price": 17900
      },
      {
        "day": "21 days ago",
        "price": 17200
      },
      {
        "day": "14 days ago",
        "price": 16800
      },
      {
        "day": "7 days ago",
        "price": 16600
      },
      {
        "day": "Today",
        "price": 16490
      }
    ]
  },
  {
    "id": 30,
    "name": "ASUS ROG Swift OLED PG27AQDM 27 inch 1440p 240Hz",
    "brand": "ASUS",
    "category": "Monitor",
    "badge": "🏆 Top Tier",
    "image": "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&auto=format&fit=crop&q=80",
    "releaseYear": 2024,
    "rating": 5,
    "reviewsCount": 78,
    "description": "Extreme OLED gaming panel with true blacks, 0.03ms GTG response time, anti-glare micro-texture coating, and custom heatsink.",
    "specs": {
      "Screen Size": "26.5 Inch OLED",
      "Resolution": "QHD (2560 x 1440)",
      "Panel": "OLED 99% DCI-P3",
      "Refresh Rate": "240 Hz",
      "Response Time": "0.03ms",
      "Peak Brightness": "1000 nits"
    },
    "stores": [
      {
        "name": "Advice",
        "price": 29900,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.advice.co.th"
      },
      {
        "name": "JIB",
        "price": 30900,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.jib.co.th"
      },
      {
        "name": "iHAVECPU",
        "price": 28900,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years Onsite",
        "shipping": "Same Day Delivery",
        "storeUrl": "https://www.ihavecpu.com"
      }
    ],
    "priceHistory": [
      {
        "day": "30 days ago",
        "price": 32900
      },
      {
        "day": "21 days ago",
        "price": 30900
      },
      {
        "day": "14 days ago",
        "price": 29900
      },
      {
        "day": "7 days ago",
        "price": 29200
      },
      {
        "day": "Today",
        "price": 28900
      }
    ]
  },
  {
    "id": 31,
    "name": "Thermalright Peerless Assassin 120 SE ARGB",
    "brand": "Thermalright",
    "category": "Cooler",
    "badge": "💰 Best Value",
    "image": "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&auto=format&fit=crop&q=80",
    "releaseYear": 2024,
    "rating": 4.9,
    "reviewsCount": 420,
    "description": "The legendary value dual-tower air cooler featuring 6 AGHP heatpipes and dual TL-C12C-S PWM fans that rivals 240mm AIOs.",
    "specs": {
      "Cooler Type": "Dual-Tower Air Cooler",
      "Heatpipes": "6x 6mm AGHP",
      "Fans": "2x TL-C12C-S 120mm ARGB PWM",
      "Noise Level": "25.6 dBA",
      "Sockets": "Intel LGA1700/1200 & AMD AM4/AM5"
    },
    "stores": [
      {
        "name": "Advice",
        "price": 1290,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.advice.co.th"
      },
      {
        "name": "JIB",
        "price": 1390,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.jib.co.th"
      },
      {
        "name": "iHAVECPU",
        "price": 1190,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Same Day Delivery",
        "storeUrl": "https://www.ihavecpu.com"
      }
    ],
    "priceHistory": [
      {
        "day": "30 days ago",
        "price": 1490
      },
      {
        "day": "21 days ago",
        "price": 1350
      },
      {
        "day": "14 days ago",
        "price": 1290
      },
      {
        "day": "7 days ago",
        "price": 1220
      },
      {
        "day": "Today",
        "price": 1190
      }
    ]
  },
  {
    "id": 32,
    "name": "NZXT Kraken Elite 360 RGB Liquid Cooler",
    "brand": "NZXT",
    "category": "Cooler",
    "badge": "🏆 Top Tier",
    "image": "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&auto=format&fit=crop&q=80",
    "releaseYear": 2024,
    "rating": 4.8,
    "reviewsCount": 115,
    "description": "Flagship 360mm AIO with 2.36 inch wide-angle 640x640 LCD display for GIFs, system stats, and CAM software integration.",
    "specs": {
      "Cooler Type": "360mm AIO Liquid Cooler",
      "Radiator": "394 x 121 x 27 mm Aluminum",
      "Display": "2.36 inch TFT-LCD 640x640",
      "Fans": "3x F120 RGB Core Fans (1800 RPM)"
    },
    "stores": [
      {
        "name": "Advice",
        "price": 10490,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.advice.co.th"
      },
      {
        "name": "JIB",
        "price": 10900,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.jib.co.th"
      },
      {
        "name": "iHAVECPU",
        "price": 9990,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Same Day Delivery",
        "storeUrl": "https://www.ihavecpu.com"
      }
    ],
    "priceHistory": [
      {
        "day": "30 days ago",
        "price": 11500
      },
      {
        "day": "21 days ago",
        "price": 10800
      },
      {
        "day": "14 days ago",
        "price": 10400
      },
      {
        "day": "7 days ago",
        "price": 10100
      },
      {
        "day": "Today",
        "price": 9990
      }
    ]
  },
  {
    "id": 33,
    "name": "DeepCool LT720 360mm ARGB Liquid Cooler",
    "brand": "DeepCool",
    "category": "Cooler",
    "badge": "🔥 Best Deal",
    "image": "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&auto=format&fit=crop&q=80",
    "releaseYear": 2024,
    "rating": 4.8,
    "reviewsCount": 145,
    "description": "Multidimensional infinity mirror pump cap with 4th generation high-performance water pump and FK120 fans.",
    "specs": {
      "Cooler Type": "360mm AIO Liquid Cooler",
      "Pump": "4th Gen Dual-Chamber (3100 RPM)",
      "Radiator": "402 x 120 x 27 mm",
      "Fans": "3x FK120 High-Static PWM Fans"
    },
    "stores": [
      {
        "name": "Advice",
        "price": 4390,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.advice.co.th"
      },
      {
        "name": "JIB",
        "price": 4590,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Free Delivery",
        "storeUrl": "https://www.jib.co.th"
      },
      {
        "name": "iHAVECPU",
        "price": 4190,
        "stock": true,
        "stockStatus": "In Stock",
        "warranty": "3 Years",
        "shipping": "Same Day Delivery",
        "storeUrl": "https://www.ihavecpu.com"
      }
    ],
    "priceHistory": [
      {
        "day": "30 days ago",
        "price": 4890
      },
      {
        "day": "21 days ago",
        "price": 4500
      },
      {
        "day": "14 days ago",
        "price": 4350
      },
      {
        "day": "7 days ago",
        "price": 4250
      },
      {
        "day": "Today",
        "price": 4190
      }
    ]
  }
];

// ==================== Future-Ready API Architecture ====================

function getProducts() {
    return [...PRODUCTS_DATA];
}

function getProductById(id) {
    const numId = parseInt(id, 10);
    return PRODUCTS_DATA.find(p => p.id === numId) || null;
}

function getCheapestStore(product) {
    if (!product || !product.stores || product.stores.length === 0) {
        return { storeName: "N/A", price: 0, formattedPrice: "฿0" };
    }
    const cheapest = product.stores.reduce((min, current) => {
        return current.price < min.price ? current : min;
    }, product.stores[0]);

    return {
        storeName: cheapest.name,
        price: cheapest.price,
        stock: cheapest.stock,
        stockStatus: cheapest.stockStatus,
        warranty: cheapest.warranty,
        shipping: cheapest.shipping,
        storeUrl: cheapest.storeUrl,
        formattedPrice: formatCurrency(cheapest.price)
    };
}

function getMostExpensiveStore(product) {
    if (!product || !product.stores || product.stores.length === 0) {
        return { storeName: "N/A", price: 0, formattedPrice: "฿0" };
    }
    const highest = product.stores.reduce((max, current) => {
        return current.price > max.price ? current : max;
    }, product.stores[0]);

    return {
        storeName: highest.name,
        price: highest.price,
        formattedPrice: formatCurrency(highest.price)
    };
}

function getPriceDifference(product) {
    const cheapest = getCheapestStore(product);
    const expensive = getMostExpensiveStore(product);
    const savings = expensive.price - cheapest.price;
    const percentSavings = expensive.price > 0 ? ((savings / expensive.price) * 100).toFixed(1) : 0;

    return {
        savings: savings,
        percentSavings: Number(percentSavings),
        formattedSavings: formatCurrency(savings),
        cheapestStore: cheapest.storeName,
        cheapestPrice: cheapest.price,
        expensiveStore: expensive.storeName,
        expensivePrice: expensive.price
    };
}

function formatCurrency(amount) {
    if (typeof amount !== "number" || isNaN(amount)) return "฿0";
    return "฿" + amount.toLocaleString("th-TH");
}

function searchProducts(query) {
    if (!query || !query.trim()) return getProducts();
    const cleanQuery = query.toLowerCase().trim();
    
    return PRODUCTS_DATA.filter(product => {
        const matchName = product.name.toLowerCase().includes(cleanQuery);
        const matchCategory = product.category.toLowerCase().includes(cleanQuery);
        const matchBrand = product.brand.toLowerCase().includes(cleanQuery);
        const matchDesc = (product.description || "").toLowerCase().includes(cleanQuery);
        const matchSpecs = Object.values(product.specs || {}).some(val => 
            String(val).toLowerCase().includes(cleanQuery)
        );
        return matchName || matchCategory || matchBrand || matchDesc || matchSpecs;
    });
}

function filterProducts(options = {}) {
    let result = [...PRODUCTS_DATA];

    // Filter by search query
    if (options.query) {
        const q = options.query.toLowerCase().trim();
        result = result.filter(p => 
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            Object.values(p.specs || {}).some(v => String(v).toLowerCase().includes(q))
        );
    }

    // Filter by Category
    if (options.category && options.category !== "All") {
        result = result.filter(p => p.category.toLowerCase() === options.category.toLowerCase());
    }

    // Filter by Store
    if (options.store && options.store !== "All") {
        result = result.filter(p => p.stores.some(s => s.name.toLowerCase() === options.store.toLowerCase()));
    }

    // Filter by Price Range
    if (options.minPrice !== undefined && options.minPrice !== null && options.minPrice !== "") {
        const min = Number(options.minPrice);
        result = result.filter(p => getCheapestStore(p).price >= min);
    }

    if (options.maxPrice !== undefined && options.maxPrice !== null && options.maxPrice !== "") {
        const max = Number(options.maxPrice);
        result = result.filter(p => getCheapestStore(p).price <= max);
    }

    // Sorting
    if (options.sortBy) {
        switch (options.sortBy) {
            case "price-asc":
                result.sort((a, b) => getCheapestStore(a).price - getCheapestStore(b).price);
                break;
            case "price-desc":
                result.sort((a, b) => getCheapestStore(b).price - getCheapestStore(a).price);
                break;
            case "name-asc":
                result.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case "name-desc":
                result.sort((a, b) => b.name.localeCompare(a.name));
                break;
            case "savings-desc":
                result.sort((a, b) => getPriceDifference(b).savings - getPriceDifference(a).savings);
                break;
            case "rating-desc":
                result.sort((a, b) => b.rating - a.rating);
                break;
            default:
                break;
        }
    }

    return result;
}

function getBestDeals(limit = 6) {
    return [...PRODUCTS_DATA].sort((a, b) => {
        return getPriceDifference(b).savings - getPriceDifference(a).savings;
    }).slice(0, limit);
}

function getCheapestProducts(limit = 6) {
    return [...PRODUCTS_DATA].sort((a, b) => {
        return getCheapestStore(a).price - getCheapestStore(b).price;
    }).slice(0, limit);
}

function getBiggestPriceDrops(limit = 6) {
    return [...PRODUCTS_DATA].filter(p => p.priceHistory && p.priceHistory.length > 1).sort((a, b) => {
        const dropA = a.priceHistory[0].price - a.priceHistory[a.priceHistory.length - 1].price;
        const dropB = b.priceHistory[0].price - b.priceHistory[b.priceHistory.length - 1].price;
        return dropB - dropA;
    }).slice(0, limit);
}

// Global Export Object
window.PC_DATA = {
    products: PRODUCTS_DATA,
    getProducts,
    getProductById,
    getCheapestStore,
    getMostExpensiveStore,
    getPriceDifference,
    formatCurrency,
    searchProducts,
    filterProducts,
    getBestDeals,
    getCheapestProducts,
    getBiggestPriceDrops
};
