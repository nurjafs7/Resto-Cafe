export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'makanan' | 'minuman' | 'dessert';
  image: string;
  popular?: boolean;
}

export interface ReservationData {
  name: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  notes: string;
}

export enum RecommendationState {
  IDLE,
  LOADING,
  SUCCESS,
  ERROR
}