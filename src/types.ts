export type Language = 'fr' | 'en';

export interface CourseLevel {
  id: string;
  name: string; // e.g. A1, A2, B1, B2, C1, C2
  price: string; // "110.000 FCFA"
  duration: string; // "8-10 semaines"
  startDate: string; // Date string or text
  descriptionFr: string;
  descriptionEn: string;
}

export interface ExamSession {
  id: string;
  type: 'Goethe' | 'ÖSD' | 'telc';
  date: string;
  registrationDeadline: string;
  price: string;
  spotsLeft: number;
}

export interface DrivingPackage {
  id: string;
  category: string; // e.g., Permis B, Permis A, Permis C, etc.
  titleFr: string;
  titleEn: string;
  priceFr: string;
  priceEn: string;
  durationFr: string;
  durationEn: string;
  detailsFr: string[];
  detailsEn: string[];
}

export interface CalendarEvent {
  id: string;
  titleFr: string;
  titleEn: string;
  date: string; // YYYY-MM-DD
  type: 'level_start' | 'exam' | 'driving_class' | 'holiday';
  descriptionFr?: string;
  descriptionEn?: string;
}

export interface Testimonial {
  name: string;
  roleFr: string;
  roleEn: string;
  textFr: string;
  textEn: string;
  rating: number;
}
