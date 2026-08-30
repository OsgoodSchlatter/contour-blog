export type Product = {
  id: string;
  name: string;
  price: string;
  image: string;
  description: string;
  buyUrl: string;
};

export type DateItem = {
  date: string;
  city: string;
  venue: string;
  country?: string;
  ticketUrl?: string;
};
export const products: Product[] = [
  {
    id: "tee-black",
    name: "Contour - Logo edition",
    price: "15 €",
    image: "/images/tshirt-contour-logo.png",
    description: "Heavy cotton band tee. Printed by us.",
    buyUrl: "https://buy.stripe.com/bJe7sL8TA6pkeWhg9V7ss00",
  },
  {
    id: "hoodie",
    name: "Contour - Name Edition",
    price: "15 €",
    image: "/images/tshirt-tournee.png",
    description: "Heavy cotton band tee. Printed by us.",
    buyUrl: "https://buy.stripe.com/bJe7sL5Ho9BwdSd5vh7ss01",
  },
];


export const dates: DateItem[] = [
  
  {
    date: "2027-01-03",
    city: "Paris",
    venue: "Le Supersonic",
    country: "FR",
    ticketUrl: "#"
  },
  
  
  {
    date: "2025-10-25",
    city: "Paris",
    venue: "Les Disquaires",
    country: "FR",
    ticketUrl: "#"
  },
  {
    date: "2025-06-21",
    city: "Paris",
    venue: "Vavin",
    country: "FR",
    ticketUrl: "#"
  },
  {
    date: "2025-06-15",
    city: "Paris",
    venue: "Les Disquaires",
    country: "FR",
    ticketUrl: "#"
  },
  {
    date: "2025-05-25",
    city: "Nantes",
    venue: "Le Cargo",
    country: "FR",
    ticketUrl: "#"
  },
];

export const galleryImages = [
  { src: "/images/2026-08-30-anna.JPG", alt: "Anna" },
  { src: "/images/2026-08-30-mart_leo.JPG", alt: "Contour crowd" },
  { src: "/images/2026-08-30-WP.JPG", alt: "Contour crowd" },
  { src: "/images/anna.jpg", alt: "Contour live" },
  { src: "/images/antoine.jpg", alt: "Contour backstage" },
  { src: "/images/contour_off.jpg", alt: "Contour portrait" },
  { src: "/images/contour-last-drink.jpg", alt: "Contour rehearsal" },
  { src: "/images/martial.jpg", alt: "Contour crowd" },
  { src: "/images/leo.jpg", alt: "Contour crowd" },
  { src: "/images/eloi.jpg", alt: "Contour crowd" },
  { src: "/images/fin.jpg", alt: "Contour crowd" },
  { src: "/images/fin2.jpg", alt: "Contour crowd" },
  { src: "/images/guitares.jpg", alt: "Contour crowd" },
  { src: "/images/mart-anna-eloi-metro.jpg", alt: "Contour crowd" },
];