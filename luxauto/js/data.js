/* ═══════════════════════════════════════════════════════
   LUXAUTO — DATA
   ═══════════════════════════════════════════════════════ */

const CARS = [
  {
    id: 1,
    brand: "Apex",
    model: "Phantom X",
    type: "electric",
    price: 289000,
    hp: 1200,
    speed: "0.8s",
    topSpeed: "250 mph",
    range: "620 mi",
    weight: "4,100 lbs",
    torque: "1,600 Nm",
    badge: "ELECTRIC",
    desc: "The Apex Phantom X redefines electric hypercar performance. Twin motor all-wheel drive delivers 1,200 horsepower with zero emissions. The active aerodynamic system generates up to 2,000 lbs of downforce at top speed.",
    performance: {
      acceleration: 98,
      topSpeed: 92,
      handling: 88,
      range: 95,
      braking: 90
    },
    color: "#1a1a2e",
    featured: true,
    featuredTag: "BEST SELLER"
  },
  {
    id: 2,
    brand: "Vortex",
    model: "ZR-9",
    type: "supercar",
    price: 485000,
    hp: 1650,
    speed: "2.1s",
    topSpeed: "280 mph",
    range: "N/A",
    weight: "2,800 lbs",
    torque: "1,200 Nm",
    badge: "SUPERCAR",
    desc: "Born from motorsport, the Vortex ZR-9 is an uncompromising track machine. Its naturally aspirated V12 engine screams to 9,500 RPM while a carbon monocoque keeps weight under 2,800 lbs.",
    performance: {
      acceleration: 95,
      topSpeed: 100,
      handling: 100,
      range: 30,
      braking: 98
    },
    color: "#c0392b",
    featured: true,
    featuredTag: "TRACK KING"
  },
  {
    id: 3,
    brand: "Nova",
    model: "Ion GT",
    type: "hybrid",
    price: 195000,
    hp: 850,
    speed: "2.8s",
    topSpeed: "220 mph",
    range: "380 mi",
    weight: "3,600 lbs",
    torque: "900 Nm",
    badge: "HYBRID",
    desc: "The Nova Ion GT marries a twin-turbocharged V8 with a sophisticated hybrid system to deliver 850 horsepower with remarkable efficiency. Grand touring capability meets supercar performance.",
    performance: {
      acceleration: 85,
      topSpeed: 80,
      handling: 82,
      range: 70,
      braking: 85
    },
    color: "#1a3a5c",
    featured: true,
    featuredTag: "GRAND TOURER"
  },
  {
    id: 4,
    brand: "Eclipse",
    model: "Shadow S",
    type: "electric",
    price: 320000,
    hp: 1100,
    speed: "1.5s",
    topSpeed: "240 mph",
    range: "550 mi",
    weight: "4,300 lbs",
    torque: "1,400 Nm",
    badge: "ELECTRIC",
    desc: "Stealth meets substance in the Eclipse Shadow S. Ultra-black exterior treatments absorb light while the drivetrain absorbs the road. Our most sophisticated chassis control system ensures effortless mastery.",
    performance: {
      acceleration: 96,
      topSpeed: 88,
      handling: 90,
      range: 90,
      braking: 92
    },
    color: "#0d0d12",
    featured: false,
    featuredTag: ""
  },
  {
    id: 5,
    brand: "Apex",
    model: "Coupe RS",
    type: "supercar",
    price: 560000,
    hp: 1800,
    speed: "1.9s",
    topSpeed: "270 mph",
    range: "N/A",
    weight: "2,650 lbs",
    torque: "1,350 Nm",
    badge: "SUPERCAR",
    desc: "The Apex Coupe RS is our uncompromising vision of what a supercar can be. A bi-turbocharged flat-six paired with an electrified rear axle creates a powertrain unlike anything else.",
    performance: {
      acceleration: 97,
      topSpeed: 96,
      handling: 99,
      range: 25,
      braking: 99
    },
    color: "#f5c842",
    featured: false,
    featuredTag: ""
  },
  {
    id: 6,
    brand: "Nova",
    model: "Titan SUV",
    type: "suv",
    price: 185000,
    hp: 700,
    speed: "3.2s",
    topSpeed: "180 mph",
    range: "480 mi",
    weight: "5,400 lbs",
    torque: "950 Nm",
    badge: "ELECTRIC SUV",
    desc: "Luxury redefined for the family that refuses compromise. The Nova Titan SUV seats seven in unrivaled comfort while delivering supercar performance figures. 22-inch adaptive air suspension ensures the ride of a cloud.",
    performance: {
      acceleration: 78,
      topSpeed: 65,
      handling: 70,
      range: 85,
      braking: 75
    },
    color: "#2d5a27",
    featured: false,
    featuredTag: ""
  }
];

const TESTIMONIALS = [
  {
    name: "Marcus Chen",
    role: "Phantom X Owner",
    initials: "MC",
    stars: 5,
    text: "I've owned Ferraris, McLarens, and Lamborghinis. The Apex Phantom X isn't just in the same league — it's rewriting the rules. The acceleration is physically overwhelming. Nothing prepares you for 1,200 horsepower instantly delivered."
  },
  {
    name: "Sophia Laurent",
    role: "Nova Ion GT Owner",
    initials: "SL",
    stars: 5,
    text: "As someone who drives 40,000 miles a year for business, the Ion GT is a revelation. Paris to Munich without stopping. The interior is quieter than a Rolls-Royce, but when you need it, it transforms into something savage."
  },
  {
    name: "James Okafor",
    role: "Vortex ZR-9 Owner",
    initials: "JO",
    stars: 5,
    text: "I took the ZR-9 to Nürburgring on a whim. Set a personal best by 40 seconds on my first lap. The car communicates everything through the steering — it's an extension of your nervous system, not a machine."
  },
  {
    name: "Yuki Nakamura",
    role: "Eclipse Shadow S Owner",
    initials: "YN",
    stars: 5,
    text: "The concierge team spent three months working with me on a fully bespoke Shadow S. The attention to detail is extraordinary. My interior has hand-stitched Japanese silk panels. LuxAuto genuinely listened to every request."
  },
  {
    name: "Isabella Russo",
    role: "Apex Coupe RS Owner",
    initials: "IR",
    stars: 5,
    text: "People stop and stare. I've had people follow me in traffic just to photograph the car. But the real magic is driving it — the Coupe RS feels alive. It breathes. It responds. It's the most emotional machine I've ever driven."
  },
  {
    name: "David Okafor",
    role: "Nova Titan Owner",
    initials: "DO",
    stars: 5,
    text: "My family needed space. I refused to sacrifice performance. The Titan does both perfectly. Three kids in the back, 700 horsepower under my right foot, and a driving range that means we reach any destination without a charge stop."
  }
];

// Car color name mapping for display
const COLOR_NAMES = {
  "#1a1a2e": "Midnight Black",
  "#c0392b": "Crimson Fury",
  "#1a3a5c": "Deep Ocean",
  "#2d5a27": "Emerald Ghost",
  "#e8e8e8": "Arctic Pearl",
  "#8b6914": "Gold Rush",
  "#4a0080": "Ultraviolet",
  "#c0c0c0": "Liquid Silver",
  "#f5c842": "Satin Gold",
  "#0d0d12": "Stealth Black"
};
