export const APP_COLORS = {
    // Primary Colors - Vibrant and Child-Friendly
    primary: {
        purple: '#8B5CF6',
        pink: '#EC4899',
        blue: '#3B82F6',
        green: '#10B981',
        yellow: '#F59E0B',
        orange: '#F97316',
    },

    // Gradient Combinations
    gradients: {
        sunset: ['#F97316', '#EC4899'],
        ocean: ['#3B82F6', '#8B5CF6'],
        forest: ['#10B981', '#3B82F6'],
        sunshine: ['#F59E0B', '#F97316'],
        rainbow: ['#EC4899', '#8B5CF6', '#3B82F6'],
    },

    // Background Colors
    background: {
        light: '#F9FAFB',
        dark: '#111827',
        card: '#FFFFFF',
        cardDark: '#1F2937',
    },

    // Text Colors
    text: {
        primary: '#111827',
        secondary: '#6B7280',
        light: '#9CA3AF',
        white: '#FFFFFF',
    },

    // Category Colors
    categories: {
        animals: '#F97316',
        colors: '#EC4899',
        numbers: '#3B82F6',
        shapes: '#8B5CF6',
        alphabet: '#10B981',
        objects: '#F59E0B',
    },
};

export const SUBSCRIPTION_PLANS = [
    {
        id: 'free',
        name: 'Free Explorer',
        price: 0,
        duration: 'forever' as const,
        features: [
            'Access to 10 animals',
            'Basic vocabulary',
            'Limited voice recording',
            'No ads',
        ],
        color: APP_COLORS.primary.blue,
    },
    {
        id: 'basic',
        name: 'Young Learner',
        price: 4.99,
        duration: 'monthly' as const,
        features: [
            'Access to 50+ animals',
            'All vocabulary categories',
            'Unlimited voice recording',
            'Progress tracking',
            'Downloadable content',
        ],
        color: APP_COLORS.primary.purple,
    },
    {
        id: 'premium',
        name: 'Super Scholar',
        price: 9.99,
        duration: 'monthly' as const,
        features: [
            'Access to ALL content',
            'Exclusive premium animals',
            'Advanced learning modules',
            'Personalized learning path',
            'Parent dashboard',
            'Offline mode',
            'Priority support',
        ],
        color: APP_COLORS.primary.pink,
    },
];

export const ANIMATION_DURATION = {
    fast: 200,
    normal: 300,
    slow: 500,
};
