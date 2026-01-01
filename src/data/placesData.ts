export interface Place {
  id: number;
  name: string;
  description: string;
  longDescription: string;
  image: string;
  images: string[];
  category: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  videoUrl: string;
  howToReach: string;
  nearbyPlaces: {
    id: number;
    name: string;
    image: string;
    distance: string;
  }[];
  restaurants: {
    id: number;
    name: string;
    image: string;
    rating: number;
    cuisine: string;
  }[];
  hotels: {
    id: number;
    name: string;
    image: string;
    price: number;
    rating: number;
  }[];
}

export const places: Place[] = [
  {
    id: 1,
    name: "Sigiriya Rock Fortress",
    description: "Ancient rock fortress with stunning frescoes and panoramic views",
    longDescription: "Sigiriya, also known as Lion Rock, is an ancient rock fortress and palace ruin surrounded by the remains of an extensive network of gardens, reservoirs, and other structures. A UNESCO World Heritage Site, it's one of Sri Lanka's most iconic landmarks.",
    image: "https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: [
      "https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/19706476/pexels-photo-19706476.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/14673097/pexels-photo-14673097.jpeg?auto=compress&cs=tinysrgb&w=1200"
    ],
    category: "Historical",
    location: {
      lat: 7.9570,
      lng: 80.7603,
      address: "Sigiriya, Matale District, Central Province"
    },
    videoUrl: "https://www.youtube.com/embed/Fy3zRLvi-A8",
    howToReach: "From Colombo: Take a bus or train to Dambulla (4-5 hours), then a 20-minute tuk-tuk ride to Sigiriya. Private taxis and tour buses are also available.",
    nearbyPlaces: [
      {
        id: 2,
        name: "Dambulla Cave Temple",
        image: "https://images.pexels.com/photos/11399415/pexels-photo-11399415.jpeg?auto=compress&cs=tinysrgb&w=600",
        distance: "20 km"
      },
      {
        id: 3,
        name: "Minneriya National Park",
        image: "https://images.pexels.com/photos/3601421/pexels-photo-3601421.jpeg?auto=compress&cs=tinysrgb&w=600",
        distance: "25 km"
      }
    ],
    restaurants: [
      {
        id: 1,
        name: "Sigiri Lion Lodge Restaurant",
        image: "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=600",
        rating: 4.5,
        cuisine: "Sri Lankan"
      },
      {
        id: 2,
        name: "Gamagedara Village Food",
        image: "https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=600",
        rating: 4.7,
        cuisine: "Traditional"
      }
    ],
    hotels: [
      {
        id: 1,
        name: "Sigiriya Village Hotel",
        image: "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=600",
        price: 120,
        rating: 4.6
      },
      {
        id: 2,
        name: "Hotel Sigiriya",
        image: "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=600",
        price: 95,
        rating: 4.4
      }
    ]
  },
  {
    id: 2,
    name: "Ella Rock",
    description: "Scenic hiking trail with breathtaking mountain views",
    longDescription: "Ella Rock is a popular hiking destination offering panoramic views of the surrounding countryside, tea plantations, and the famous Ella Gap. The trek takes you through villages, tea estates, and forest paths.",
    image: "https://images.pexels.com/photos/10498581/pexels-photo-10498581.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: [
      "https://images.pexels.com/photos/10498581/pexels-photo-10498581.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/11160588/pexels-photo-11160588.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/5604991/pexels-photo-5604991.jpeg?auto=compress&cs=tinysrgb&w=1200"
    ],
    category: "Nature",
    location: {
      lat: 6.8667,
      lng: 81.0467,
      address: "Ella, Badulla District, Uva Province"
    },
    videoUrl: "https://www.youtube.com/embed/mM5kUDNscuY",
    howToReach: "From Colombo: Take a scenic train ride to Ella (6-7 hours). The hike to Ella Rock starts from Ella town and takes about 2-3 hours.",
    nearbyPlaces: [
      {
        id: 4,
        name: "Nine Arch Bridge",
        image: "https://images.pexels.com/photos/14124311/pexels-photo-14124311.jpeg?auto=compress&cs=tinysrgb&w=600",
        distance: "3 km"
      },
      {
        id: 5,
        name: "Little Adam's Peak",
        image: "https://images.pexels.com/photos/10498586/pexels-photo-10498586.jpeg?auto=compress&cs=tinysrgb&w=600",
        distance: "2 km"
      }
    ],
    restaurants: [
      {
        id: 3,
        name: "Cafe Chill",
        image: "https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=600",
        rating: 4.8,
        cuisine: "International"
      },
      {
        id: 4,
        name: "Ella Spice Garden",
        image: "https://images.pexels.com/photos/1247755/pexels-photo-1247755.jpeg?auto=compress&cs=tinysrgb&w=600",
        rating: 4.6,
        cuisine: "Sri Lankan"
      }
    ],
    hotels: [
      {
        id: 3,
        name: "98 Acres Resort",
        image: "https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=600",
        price: 150,
        rating: 4.8
      },
      {
        id: 4,
        name: "Ella Mount Heaven",
        image: "https://images.pexels.com/photos/277572/pexels-photo-277572.jpeg?auto=compress&cs=tinysrgb&w=600",
        price: 75,
        rating: 4.5
      }
    ]
  },
  {
    id: 3,
    name: "Mirissa Beach",
    description: "Golden sandy beach perfect for whale watching and surfing",
    longDescription: "Mirissa is a small coastal town famous for its pristine beaches, whale watching tours, and vibrant nightlife. It's one of the best places in Sri Lanka to spot blue whales and dolphins.",
    image: "https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: [
      "https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/1007426/pexels-photo-1007426.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/1007425/pexels-photo-1007425.jpeg?auto=compress&cs=tinysrgb&w=1200"
    ],
    category: "Beach",
    location: {
      lat: 5.9467,
      lng: 80.4686,
      address: "Mirissa, Matara District, Southern Province"
    },
    videoUrl: "https://www.youtube.com/embed/k_MqrMzk_6E",
    howToReach: "From Colombo: Take a bus or train to Matara (3-4 hours), then a 30-minute bus or tuk-tuk ride to Mirissa. Direct buses are also available.",
    nearbyPlaces: [
      {
        id: 6,
        name: "Coconut Tree Hill",
        image: "https://images.pexels.com/photos/1007427/pexels-photo-1007427.jpeg?auto=compress&cs=tinysrgb&w=600",
        distance: "1 km"
      },
      {
        id: 7,
        name: "Parrot Rock",
        image: "https://images.pexels.com/photos/994605/pexels-photo-994605.jpeg?auto=compress&cs=tinysrgb&w=600",
        distance: "0.5 km"
      }
    ],
    restaurants: [
      {
        id: 5,
        name: "Zephyr Restaurant",
        image: "https://images.pexels.com/photos/262047/pexels-photo-262047.jpeg?auto=compress&cs=tinysrgb&w=600",
        rating: 4.7,
        cuisine: "Seafood"
      },
      {
        id: 6,
        name: "Dewmini Roti Shop",
        image: "https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg?auto=compress&cs=tinysrgb&w=600",
        rating: 4.9,
        cuisine: "Local"
      }
    ],
    hotels: [
      {
        id: 5,
        name: "Paradise Beach Club",
        image: "https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=600",
        price: 110,
        rating: 4.6
      },
      {
        id: 6,
        name: "Mirissa Bay Resort",
        image: "https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg?auto=compress&cs=tinysrgb&w=600",
        price: 85,
        rating: 4.4
      }
    ]
  },
  {
    id: 4,
    name: "Horton Plains",
    description: "Misty plateau with World's End cliff and stunning biodiversity",
    longDescription: "Horton Plains National Park is a protected area covered by montane grassland and cloud forest. It's home to World's End, a sheer precipice with a 4,000-foot drop, and Baker's Falls.",
    image: "https://images.pexels.com/photos/18822029/pexels-photo-18822029.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: [
      "https://images.pexels.com/photos/18822029/pexels-photo-18822029.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/18822030/pexels-photo-18822030.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/15905642/pexels-photo-15905642.jpeg?auto=compress&cs=tinysrgb&w=1200"
    ],
    category: "Nature",
    location: {
      lat: 6.8103,
      lng: 80.8139,
      address: "Nuwara Eliya District, Central Province"
    },
    videoUrl: "https://www.youtube.com/embed/3EW_cP4ND4g",
    howToReach: "From Nuwara Eliya: 1.5-hour drive through Ohiya. Best visited early morning (6-10 AM) to avoid mist. Private vehicle recommended as public transport is limited.",
    nearbyPlaces: [
      {
        id: 8,
        name: "Gregory Lake",
        image: "https://images.pexels.com/photos/11023734/pexels-photo-11023734.jpeg?auto=compress&cs=tinysrgb&w=600",
        distance: "30 km"
      },
      {
        id: 9,
        name: "Ambewela Farm",
        image: "https://images.pexels.com/photos/422218/pexels-photo-422218.jpeg?auto=compress&cs=tinysrgb&w=600",
        distance: "25 km"
      }
    ],
    restaurants: [
      {
        id: 7,
        name: "Grand Hotel Restaurant",
        image: "https://images.pexels.com/photos/3201921/pexels-photo-3201921.jpeg?auto=compress&cs=tinysrgb&w=600",
        rating: 4.5,
        cuisine: "Continental"
      },
      {
        id: 8,
        name: "Milano Restaurant",
        image: "https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg?auto=compress&cs=tinysrgb&w=600",
        rating: 4.6,
        cuisine: "Italian"
      }
    ],
    hotels: [
      {
        id: 7,
        name: "Jetwing St. Andrew's",
        image: "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=600",
        price: 140,
        rating: 4.7
      },
      {
        id: 8,
        name: "Hill Club",
        image: "https://images.pexels.com/photos/276671/pexels-photo-276671.jpeg?auto=compress&cs=tinysrgb&w=600",
        price: 130,
        rating: 4.5
      }
    ]
  },
  {
    id: 5,
    name: "Galle Fort",
    description: "Historic colonial fort with charming architecture and ocean views",
    longDescription: "Galle Fort is a UNESCO World Heritage Site built by the Portuguese and fortified by the Dutch. It features well-preserved colonial buildings, boutique hotels, and stunning sunset views.",
    image: "https://images.pexels.com/photos/11031910/pexels-photo-11031910.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: [
      "https://images.pexels.com/photos/11031910/pexels-photo-11031910.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/7821684/pexels-photo-7821684.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/8348620/pexels-photo-8348620.jpeg?auto=compress&cs=tinysrgb&w=1200"
    ],
    category: "Historical",
    location: {
      lat: 6.0269,
      lng: 80.2167,
      address: "Galle, Southern Province"
    },
    videoUrl: "https://www.youtube.com/embed/RQZRgGBv8SY",
    howToReach: "From Colombo: Take a bus or train along the coastal line (2-3 hours). The scenic train ride offers beautiful ocean views. Taxis and private vehicles are also available.",
    nearbyPlaces: [
      {
        id: 10,
        name: "Unawatuna Beach",
        image: "https://images.pexels.com/photos/1007421/pexels-photo-1007421.jpeg?auto=compress&cs=tinysrgb&w=600",
        distance: "5 km"
      },
      {
        id: 11,
        name: "Japanese Peace Pagoda",
        image: "https://images.pexels.com/photos/4666751/pexels-photo-4666751.jpeg?auto=compress&cs=tinysrgb&w=600",
        distance: "6 km"
      }
    ],
    restaurants: [
      {
        id: 9,
        name: "The Fort Printers",
        image: "https://images.pexels.com/photos/2788792/pexels-photo-2788792.jpeg?auto=compress&cs=tinysrgb&w=600",
        rating: 4.8,
        cuisine: "Fine Dining"
      },
      {
        id: 10,
        name: "Mama's Galle Fort",
        image: "https://images.pexels.com/photos/3434523/pexels-photo-3434523.jpeg?auto=compress&cs=tinysrgb&w=600",
        rating: 4.7,
        cuisine: "Sri Lankan"
      }
    ],
    hotels: [
      {
        id: 9,
        name: "Amangalla",
        image: "https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=600",
        price: 350,
        rating: 4.9
      },
      {
        id: 10,
        name: "Fort Bazaar",
        image: "https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=600",
        price: 180,
        rating: 4.7
      }
    ]
  },
  {
    id: 6,
    name: "Knuckles Mountain Range",
    description: "Hidden wilderness with diverse flora, fauna, and hiking trails",
    longDescription: "The Knuckles Mountain Range is a UNESCO World Heritage Site offering challenging treks through dense forests, grasslands, and stunning viewpoints. It's a paradise for hikers and nature enthusiasts.",
    image: "https://images.pexels.com/photos/19440104/pexels-photo-19440104.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: [
      "https://images.pexels.com/photos/19440104/pexels-photo-19440104.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/19332456/pexels-photo-19332456.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/18996663/pexels-photo-18996663.jpeg?auto=compress&cs=tinysrgb&w=1200"
    ],
    category: "Adventure",
    location: {
      lat: 7.4500,
      lng: 80.7833,
      address: "Kandy and Matale Districts, Central Province"
    },
    videoUrl: "https://www.youtube.com/embed/kRBcfJ_VJyg",
    howToReach: "From Kandy: Take a bus to Corbet's Gap via Madugoda (2 hours). Guided treks are recommended as trails can be challenging to navigate without local knowledge.",
    nearbyPlaces: [
      {
        id: 12,
        name: "Riverston Peak",
        image: "https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg?auto=compress&cs=tinysrgb&w=600",
        distance: "15 km"
      },
      {
        id: 13,
        name: "Hunnas Falls",
        image: "https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=600",
        distance: "20 km"
      }
    ],
    restaurants: [
      {
        id: 11,
        name: "Rangala House",
        image: "https://images.pexels.com/photos/2788792/pexels-photo-2788792.jpeg?auto=compress&cs=tinysrgb&w=600",
        rating: 4.6,
        cuisine: "Home Cooked"
      },
      {
        id: 12,
        name: "Mountain View Restaurant",
        image: "https://images.pexels.com/photos/1126728/pexels-photo-1126728.jpeg?auto=compress&cs=tinysrgb&w=600",
        rating: 4.4,
        cuisine: "Local"
      }
    ],
    hotels: [
      {
        id: 11,
        name: "Sir John's Bungalow",
        image: "https://images.pexels.com/photos/1457847/pexels-photo-1457847.jpeg?auto=compress&cs=tinysrgb&w=600",
        price: 100,
        rating: 4.7
      },
      {
        id: 12,
        name: "Knuckles Range Homestay",
        image: "https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=600",
        price: 60,
        rating: 4.5
      }
    ]
  }
];
