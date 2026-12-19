import {
  Armchair,
  BadgeCheck,
  BookOpen,
  CarFront,
  CreditCard,
  MessageCircle,
  PackageCheck,
  Refrigerator,
  Search,
  ShieldCheck,
  Shirt,
  Smartphone,
  Sparkles,
  UserRoundPlus,
} from "lucide-react";
import type {
  FeaturedListing,
  HomeBenefit,
  HomeCategory,
  HomeStep,
  HomeTestimonial,
} from "../types/home.types";

export const homeCategories: HomeCategory[] = [
  { name: "Electronics", slug: "electronics", itemCount: "Gadgets & more", icon: Smartphone },
  { name: "Furniture", slug: "furniture", itemCount: "Make room for good", icon: Armchair },
  { name: "Vehicles", slug: "vehicles", itemCount: "Ready for the road", icon: CarFront },
  { name: "Books", slug: "books", itemCount: "Stories worth sharing", icon: BookOpen },
  { name: "Fashion", slug: "fashion", itemCount: "Wear it your way", icon: Shirt },
  {
    name: "Home Appliances",
    slug: "home-appliances",
    itemCount: "Useful things, reused",
    icon: Refrigerator,
  },
];

export const featuredListings: FeaturedListing[] = [
  {
    id: "canon-eos-80d",
    title: "Canon EOS 80D with lens",
    description: "A well-loved camera, freshly checked and ready for new adventures.",
    price: "৳ 48,500",
    category: "Electronics",
    condition: "Like new",
    location: "Dhanmondi, Dhaka",
    imageUrl:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Black camera with lens on a warm neutral background",
  },
  {
    id: "teak-lounge-chair",
    title: "Teak lounge chair",
    description: "Solid wood, timeless lines, and plenty of life left in it.",
    price: "৳ 12,800",
    category: "Furniture",
    condition: "Good",
    location: "Uttara, Dhaka",
    imageUrl:
      "https://images.unsplash.com/photo-1598300056393-4aac492f4344?auto=format&fit=crop&w=900&q=85",
    imageAlt: "A mid-century wooden chair in a light-filled room",
  },
  {
    id: "city-commuter-bike",
    title: "City commuter bicycle",
    description: "A smooth daily ride with recently tuned brakes and gears.",
    price: "৳ 9,500",
    category: "Vehicles",
    condition: "Good",
    location: "Banani, Dhaka",
    imageUrl:
      "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=900&q=85",
    imageAlt: "A classic bicycle parked outdoors",
  },
  {
    id: "leather-crossbody",
    title: "Everyday leather crossbody",
    description: "A compact, versatile bag in excellent shape.",
    price: "৳ 3,200",
    category: "Fashion",
    condition: "Like new",
    location: "Chattogram",
    imageUrl:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85",
    imageAlt: "A tan leather handbag displayed against a soft background",
  },
];

export const howItWorksSteps: HomeStep[] = [
  {
    number: "01",
    title: "Create your account",
    description: "Create a free account and make HathBodol your own.",
    icon: UserRoundPlus,
  },
  {
    number: "02",
    title: "List or browse products",
    description: "Browse nearby finds or share something you no longer need.",
    icon: Search,
  },
  {
    number: "03",
    title: "Complete a secure transaction",
    description: "Connect with the community and complete your purchase securely.",
    icon: ShieldCheck,
  },
  {
    number: "04",
    title: "Receive your product and leave a review",
    description: "Share your experience to help the next person in the community.",
    icon: PackageCheck,
  },
];

export const homeBenefits: HomeBenefit[] = [
  {
    title: "Verified sellers",
    description: "Know who you are buying from with community-first seller checks.",
    icon: BadgeCheck,
  },
  {
    title: "Moderated listings",
    description: "Listings are reviewed to keep the marketplace useful and trustworthy.",
    icon: ShieldCheck,
  },
  {
    title: "Secure payments",
    description: "A safer checkout experience is part of every good transaction.",
    icon: CreditCard,
  },
  {
    title: "Community reviews",
    description: "Real experiences help everyone make more confident choices.",
    icon: MessageCircle,
  },
  {
    title: "AI shopping assistant",
    description: "Get a hand finding the right thing for your needs and budget.",
    icon: Sparkles,
  },
];

export const homeTestimonials: HomeTestimonial[] = [
  {
    quote:
      "I found a beautiful reading chair just across town. It feels good knowing it has a new home instead of going to waste.",
    name: "Nusrat Jahan",
    detail: "Found a new favourite chair",
    initials: "NJ",
  },
  {
    quote:
      "Listing my old camera took only a few minutes. The buyer was kind, the process was clear, and it is already being used again.",
    name: "Rafi Ahmed",
    detail: "Passed on a camera",
    initials: "RA",
  },
  {
    quote:
      "HathBodol feels more personal than scrolling through endless listings. I found exactly what I needed from someone nearby.",
    name: "Tania Sultana",
    detail: "Shopped close to home",
    initials: "TS",
  },
];
