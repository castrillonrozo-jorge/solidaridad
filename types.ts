
export interface EventItem {
  id: string;
  date: string;
  month: string;
  day: string;
  title: string;
  location: string;
  time: string;
  type: 'marcha' | 'vigilia' | 'foro';
}

export interface SignatureData {
  firstName: string;
  lastName: string;
  email: string;
  country: string;
  acceptTerms: boolean;
}

export interface CounterState {
  signatures: number;
  goal: number;
  daysActive: number;
  activeCountries: number;
}
