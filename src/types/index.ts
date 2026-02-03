export type DateCategory = 'birthday' | 'anniversary' | 'travel' | 'holiday' | 'other';

export interface DateEntry {
  id: string;
  name: string;
  date: string; // ISO date YYYY-MM-DD
  category: DateCategory;
  reminderEnabled: boolean;
  reminderNotificationId?: string;
  isRecurring?: boolean;
  createdAt: string;
}

export type DateIdeaCategory =
  | 'romantic'
  | 'adventure'
  | 'indoor'
  | 'outdoor'
  | 'budget'
  | 'food'
  | 'culture'
  | 'creative'
  | 'active';

export type Season = 'spring' | 'summer' | 'autumn' | 'winter';
export type BudgetLevel = 'low' | 'medium' | 'high';
export type Location = 'indoor' | 'outdoor';

export interface DateIdea {
  id: string;
  text: string;
  categories: DateIdeaCategory[];
  iconName: string;
  seasons: Season[];
  budgetLevel: BudgetLevel;
  location: Location[];
}

export interface SavedDateIdea extends DateIdea {
  savedAt: string;
  isFavorite: boolean;
  reminderDate?: string;
  reminderNotificationId?: string;
}

export interface PhotoEntry {
  id: string;
  uri: string;
  date?: string; // YYYY-MM-DD
  createdAt: string;
}

export interface DreamEntry {
  id: string;
  herDream?: string;
  herIcon?: string;
  hisDream?: string;
  hisIcon?: string;
  createdAt: string;
}

export enum StorageKey {
  DATES = '@raik_dates',
  SAVED_IDEAS = '@raik_saved_ideas',
  PHOTOS = '@raik_photos',
  DREAMS = '@raik_dreams',
  HAS_SEEN_WELCOME = '@raik_has_seen_welcome',
  ACTIVE_FILTERS = '@raik_active_filters',
}
