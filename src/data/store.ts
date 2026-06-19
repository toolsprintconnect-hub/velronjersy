export type ProductImage = {
  id: string;
  kit: "Home" | "Away";
  label: string;
  src: string;
  alt: string;
  accent: string;
};

export type ReviewPhoto = {
  id: string;
  name: string;
  location: string;
  rating: number;
  quote: string;
  src: string;
};

export type VideoReview = {
  id: string;
  name: string;
  caption: string;
  highlight: string;
  src: string;
  poster: string;
};

export type ProductVideo = {
  src: string;
  poster: string;
};

export const sizes = ["S", "M", "L", "XL", "XXL"];

export const pricing = {
  oldPrice: "Rs 599",
  newPrice: "Rs 349",
  discountLabel: "42% OFF",
  offerLabel: "Limited Time Offer"
};

export const ratingValue = 4.9;

export const heroHighlights = [
  "Premium Fabric",
  "HD Printing",
  "Cash On Delivery",
  "All India Delivery"
];

export const floatingBadges = [
  {
    title: "Premium Fabric",
    description: "Feather-light feel with breathable match-day texture."
  },
  {
    title: "Fast Delivery",
    description: "Quick dispatch for fans across India."
  },
  {
    title: "Most Popular Choice",
    description: "The go-to jersey for collectors and supporters."
  }
];

export const trustPoints = [
  {
    title: "Premium Quality",
    description: "Sharp stitching, pro-level finish, and durable fabric."
  },
  {
    title: "COD Available",
    description: "Convenient cash on delivery for a frictionless order flow."
  },
  {
    title: "All India Delivery",
    description: "Reliable shipping coverage with live WhatsApp support."
  },
  {
    title: "Secure Ordering",
    description: "One direct conversation, one clear order confirmation."
  }
];

export const productImages: ProductImage[] = [
  {
    id: "home-front",
    kit: "Home",
    label: "Home Kit",
    src: "/products/home-front.jpg",
    alt: "Argentina home jersey front view",
    accent: "Sky blue stripes"
  },
  {
    id: "home-back",
    kit: "Home",
    label: "Home Back",
    src: "/products/home-back.jpg",
    alt: "Argentina home jersey back view",
    accent: "Name set ready"
  },
  {
    id: "home-closeup",
    kit: "Home",
    label: "Close-up",
    src: "/products/home-closeup.jpg",
    alt: "Argentina home jersey close up",
    accent: "Home fabric close-up"
  },
  {
    id: "away-front",
    kit: "Away",
    label: "Away Kit",
    src: "/products/away-front.jpg",
    alt: "Argentina away jersey front view",
    accent: "Midnight away energy"
  },
  {
    id: "away-back",
    kit: "Away",
    label: "Away Back",
    src: "/products/away-back.jpg",
    alt: "Argentina away jersey back view",
    accent: "Name-set inspired rear view"
  },
  {
    id: "away-closeup",
    kit: "Away",
    label: "Close-up",
    src: "/products/away-closeup.jpg",
    alt: "Argentina away jersey fabric close up",
    accent: "Away fabric close-up"
  }
];

export const productVideo: ProductVideo = {
  src: "/videos/product-showcase.mp4",
  poster: "/products/home-closeup.jpg"
};

export const featureCards = [
  {
    title: "Premium Fabric",
    description: "Soft-touch weave designed to stay light from first whistle to full-time."
  },
  {
    title: "Breathable Material",
    description: "Airflow-ready construction keeps the jersey cool and comfortable."
  },
  {
    title: "HD Printing",
    description: "Sharp crest, sponsor, and number detailing with a clean premium finish."
  },
  {
    title: "Comfort Fit",
    description: "Tailored to feel relaxed for everyday wear without losing structure."
  },
  {
    title: "Football Fan Edition",
    description: "Made for collectors, match screenings, and casual styling."
  },
  {
    title: "Match Inspired Design",
    description: "Built around the energy and identity of the world champions."
  }
];

export const productVideoFeatures = [
  "Autoplay showroom presentation",
  "Fabric, fit, and badge focus",
  "Mobile-first viewing experience"
];

export const photoReviews: ReviewPhoto[] = [
  {
    id: "review-1",
    name: "Arjun Mehta",
    location: "Mumbai",
    rating: 5,
    quote: "The fabric feels premium and the print quality is much better than I expected.",
    src: "/reviews/review-1.jpg"
  },
  {
    id: "review-2",
    name: "Kabir Singh",
    location: "Delhi",
    rating: 5,
    quote: "Ordered on WhatsApp and the support team made the size confirmation really easy.",
    src: "/reviews/review-2.jpg"
  },
  {
    id: "review-3",
    name: "Neha Patel",
    location: "Ahmedabad",
    rating: 5,
    quote: "Bought it as a gift and the jersey looked super clean and premium in hand.",
    src: "/reviews/review-3.jpg"
  },
  {
    id: "review-4",
    name: "Rohit Das",
    location: "Bengaluru",
    rating: 5,
    quote: "The fit was comfortable and delivery updates on WhatsApp felt very trustworthy.",
    src: "/reviews/review-4.jpg"
  }
];

export const videoReviews: VideoReview[] = [
  {
    id: "video-1",
    name: "Vikram",
    caption: "Unboxed on match night",
    highlight: "Loved the finish and detailing",
    src: "/videos/video-review-1.mp4",
    poster: "/videos/video-review-1.jpg"
  },
  {
    id: "video-2",
    name: "Sanya",
    caption: "Styled with denim and sneakers",
    highlight: "Feels like a premium brand drop",
    src: "/videos/video-review-2.mp4",
    poster: "/videos/video-review-2.jpg"
  },
  {
    id: "video-3",
    name: "Ritesh",
    caption: "Quick size and quality review",
    highlight: "Perfect for football screenings",
    src: "/videos/video-review-3.mp4",
    poster: "/videos/video-review-3.jpg"
  }
];

export const comparisonPoints = [
  "Premium match-inspired finish",
  "Direct WhatsApp support before dispatch",
  "Reliable COD availability",
  "India-wide delivery tracking",
  "Size guidance with easy exchange help"
];

export const deliveryDetails = [
  {
    title: "Shipping Details",
    body: "Orders are confirmed on WhatsApp, verified for size and address, then dispatched with tracking updates."
  },
  {
    title: "Delivery Timeline",
    body: "Most orders arrive within 4 to 7 business days depending on your city and dispatch slot."
  },
  {
    title: "Return Policy",
    body: "Returns are supported for damaged or incorrect deliveries after quick WhatsApp verification."
  },
  {
    title: "Exchange Policy",
    body: "Need a better fit? Size exchange assistance is available subject to stock and condition."
  }
];

export const quickTerms = [
  "Order is confirmed on WhatsApp before dispatch.",
  "Size exchange depends on stock availability.",
  "Product color may vary slightly due to lighting."
];

export const sizeGuide = [
  { size: "S", chest: "36-38", length: "26" },
  { size: "M", chest: "38-40", length: "27" },
  { size: "L", chest: "40-42", length: "28" },
  { size: "XL", chest: "42-44", length: "29" },
  { size: "XXL", chest: "44-46", length: "30" }
];

export const faqs = [
  {
    question: "How long does delivery take?",
    answer:
      "Most orders are delivered within 4 to 7 business days, depending on your location and dispatch timing."
  },
  {
    question: "Is COD available?",
    answer:
      "Yes. Cash on delivery is available for most pin codes across India and is confirmed during WhatsApp ordering."
  },
  {
    question: "Which size should I choose?",
    answer:
      "Use the size guide on the page or message us on WhatsApp for quick help based on your usual jersey fit."
  },
  {
    question: "How do I place an order?",
    answer:
      "Tap any WhatsApp CTA, fill in your size and contact details, and our team will confirm the order directly."
  },
  {
    question: "Can I exchange size?",
    answer:
      "Yes. If the size is not right, contact support on WhatsApp after delivery and we will guide you through the exchange process."
  }
];
