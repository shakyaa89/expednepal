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

export interface User {
  _id: string;
  fullname: string;
  email: string;
  password: string;
  phoneNum: string;
  userLocation: string;
  role: string;
  hasOnboarded?: boolean;
  preferences?: {
    experienceLevel?: string;
    preferredDurationDays?: number;
    budget?: string;
    location?: string;
    fitnessLevel?: string;
  };
}

export interface Booking {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  expeditionTitle: string;
  numOfPeople: number;
  startDate: string;
  experienceLevel: string;
  specialRequests: string;
  emergencyContactName: string;
  emergencyContactNumber: string;
  dietaryRestrictions: string;
  medicalConditions: string;
  createdAt: string;
  expedition: Expedition;
  user: User;
  status: string;
}
