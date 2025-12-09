export interface Itinerary {
  day: number;
  title: string;
  description: string;
}

export interface Expedition {
  _id?: string;
  title: string;
  location: string;
  duration: string;
  difficulty: string;
  budget: string;
  price: string;
  groupSize: string;
  elevation: string;
  images: string[];
  description: string;
  highlights: string[];
  itinerary: Itinerary[];
  included: string[];
  notIncluded: string[];
  createdAt?: Date;
  updatedAt?: Date;
}
