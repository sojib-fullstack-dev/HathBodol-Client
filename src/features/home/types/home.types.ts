import type { LucideIcon } from "lucide-react";

export type HomeCategory = {
  name: string;
  slug: string;
  itemCount: string;
  icon: LucideIcon;
};

export type FeaturedListing = {
  id: string;
  title: string;
  description: string;
  price: string;
  category: string;
  condition: string;
  location: string;
  imageUrl: string;
  imageAlt: string;
};

export type HomeStep = {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export type HomeBenefit = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type HomeTestimonial = {
  quote: string;
  name: string;
  detail: string;
  initials: string;
};
