// User and Authentication Types
export interface User {
  id: string;
  email: string;
  name: string;
  age?: number;
  avatar?: string;
  subscriptionTier: 'free' | 'basic' | 'premium';
  subscriptionExpiry?: Date;
  createdAt: Date;
  parentEmail?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Learning Content Types
export interface Animal {
  id: string;
  name: string;
  category: 'wild' | 'farm' | 'pet' | 'sea' | 'bird';
  image: string;
  sound: string;
  pronunciation: string;
  facts: string[];
  isPremium: boolean;
}

export interface LearningItem {
  id: string;
  title: string;
  category: 'animals' | 'colors' | 'numbers' | 'shapes' | 'alphabet' | 'objects';
  image: string;
  audio: string;
  description: string;
  isPremium: boolean;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  itemCount: number;
  isPremium: boolean;
}

// Voice Recording Types
export interface VoiceRecording {
  id: string;
  userId: string;
  itemId: string;
  audioUri: string;
  duration: number;
  createdAt: Date;
}

// Subscription Types
export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  duration: 'monthly' | 'yearly';
  features: string[];
  color: string;
}

// Progress Tracking
export interface UserProgress {
  userId: string;
  itemId: string;
  completed: boolean;
  attempts: number;
  lastAttempt: Date;
  recordings: string[];
}
