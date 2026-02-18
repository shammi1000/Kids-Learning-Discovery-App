import { Animal, LearningItem, Category } from '@/types';

// Extended Types for specific learning modules
export interface LearningModuleItem {
    id: string;
    value: string; // The text content (e.g., "Red", "1", "Square")
    image?: string;
    color?: string;
    sound?: string;
    pronunciation?: string;
    relatedItems?: string[]; // e.g., for Red: ["Apple", "Fire Truck"]
}

export const MOCK_ANIMALS: Animal[] = [
    // ... (keeping existing animals) ...
    // Free Animals
    {
        id: '1',
        name: 'Lion',
        category: 'wild',
        image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=800',
        sound: 'roar',
        pronunciation: 'LY-uhn',
        facts: [
            'Lions are called the "King of the Jungle"',
            'They live in groups called prides',
            'Male lions have big manes',
        ],
        isPremium: false,
    },
    {
        id: '2',
        name: 'Elephant',
        category: 'wild',
        image: 'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=800',
        sound: 'trumpet',
        pronunciation: 'EL-uh-fuhnt',
        facts: [
            'Elephants are the largest land animals',
            'They have excellent memory',
            'Baby elephants are called calves',
        ],
        isPremium: false,
    },
    {
        id: '3',
        name: 'Dog',
        category: 'pet',
        image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800',
        sound: 'bark',
        pronunciation: 'DAWG',
        facts: [
            'Dogs are loyal companions',
            'They have an amazing sense of smell',
            'Puppies are baby dogs',
        ],
        isPremium: false,
    },
    {
        id: '4',
        name: 'Cat',
        category: 'pet',
        image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=800',
        sound: 'meow',
        pronunciation: 'KAT',
        facts: [
            'Cats sleep 12-16 hours a day',
            'They have excellent night vision',
            'Kittens are baby cats',
        ],
        isPremium: false,
    },
    {
        id: '5',
        name: 'Cow',
        category: 'farm',
        image: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=800',
        sound: 'moo',
        pronunciation: 'KOW',
        facts: [
            'Cows give us milk',
            'They have best friends',
            'Baby cows are called calves',
        ],
        isPremium: false,
    },
    {
        id: '6',
        name: 'Dolphin',
        category: 'sea',
        image: 'https://images.unsplash.com/photo-1607153333879-c174d265f1d2?w=800',
        sound: 'click',
        pronunciation: 'DOL-fin',
        facts: [
            'Dolphins are very intelligent',
            'They communicate with clicks and whistles',
            'They live in groups called pods',
        ],
        isPremium: false,
    },
    {
        id: '7',
        name: 'Parrot',
        category: 'bird',
        image: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=800',
        sound: 'squawk',
        pronunciation: 'PAIR-uht',
        facts: [
            'Parrots can mimic human speech',
            'They are very colorful',
            'Some parrots can live over 80 years',
        ],
        isPremium: false,
    },
    {
        id: '8',
        name: 'Rabbit',
        category: 'pet',
        image: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=800',
        sound: 'thump',
        pronunciation: 'RAB-it',
        facts: [
            'Rabbits love to hop and jump',
            'They have long ears',
            'Baby rabbits are called bunnies',
        ],
        isPremium: false,
    },
    {
        id: '9',
        name: 'Horse',
        category: 'farm',
        image: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=800',
        sound: 'neigh',
        pronunciation: 'HORS',
        facts: [
            'Horses can sleep standing up',
            'They can run very fast',
            'Baby horses are called foals',
        ],
        isPremium: false,
    },
    {
        id: '10',
        name: 'Penguin',
        category: 'bird',
        image: 'https://images.unsplash.com/photo-1551986782-d0169b3f8fa7?w=800',
        sound: 'honk',
        pronunciation: 'PEN-gwin',
        facts: [
            'Penguins cannot fly but are excellent swimmers',
            'They live in cold places',
            'They waddle when they walk',
        ],
        isPremium: false,
    },

    // Premium Animals
    {
        id: '11',
        name: 'Tiger',
        category: 'wild',
        image: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=800',
        sound: 'roar',
        pronunciation: 'TY-ger',
        facts: [
            'Tigers are the largest cats',
            'Each tiger has unique stripes',
            'They are excellent swimmers',
        ],
        isPremium: true,
    },
    {
        id: '12',
        name: 'Giraffe',
        category: 'wild',
        image: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800',
        sound: 'hum',
        pronunciation: 'juh-RAF',
        facts: [
            'Giraffes are the tallest animals',
            'They have very long necks',
            'Their tongues are purple!',
        ],
        isPremium: true,
    },
    {
        id: '13',
        name: 'Koala',
        category: 'wild',
        image: 'https://images.unsplash.com/photo-1459262838948-3e2de6c1ec80?w=800',
        sound: 'grunt',
        pronunciation: 'koh-AH-luh',
        facts: [
            'Koalas sleep 18-22 hours a day',
            'They eat eucalyptus leaves',
            'Baby koalas are called joeys',
        ],
        isPremium: true,
    },
    {
        id: '14',
        name: 'Panda',
        category: 'wild',
        image: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800',
        sound: 'bleat',
        pronunciation: 'PAN-duh',
        facts: [
            'Pandas love bamboo',
            'They are black and white',
            'Giant pandas are endangered',
        ],
        isPremium: true,
    },
    {
        id: '15',
        name: 'Whale',
        category: 'sea',
        image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
        sound: 'song',
        pronunciation: 'HWAYL',
        facts: [
            'Whales are the largest animals on Earth',
            'They sing beautiful songs',
            'Blue whales can weigh as much as 200 tons',
        ],
        isPremium: true,
    },
];

export const MOCK_COLORS: LearningModuleItem[] = [
    { id: 'c1', value: 'Red', color: '#EF4444', pronunciation: 'RED', relatedItems: ['Apple', 'Heart', 'Fire Truck'] },
    { id: 'c2', value: 'Blue', color: '#3B82F6', pronunciation: 'BLOO', relatedItems: ['Sky', 'Ocean', 'Blueberry'] },
    { id: 'c3', value: 'Green', color: '#22C55E', pronunciation: 'GREEN', relatedItems: ['Grass', 'Leaf', 'Frog'] },
    { id: 'c4', value: 'Yellow', color: '#EAB308', pronunciation: 'YEL-oh', relatedItems: ['Sun', 'Banana', 'Duck'] },
    { id: 'c5', value: 'Purple', color: '#A855F7', pronunciation: 'PUR-pul', relatedItems: ['Grapes', 'Eggplant', 'Flower'] },
    { id: 'c6', value: 'Orange', color: '#F97316', pronunciation: 'OR-unj', relatedItems: ['Orange', 'Carrot', 'Basketball'] },
];

export const MOCK_NUMBERS: LearningModuleItem[] = [
    { id: 'n1', value: '1', pronunciation: 'WUN', relatedItems: ['☀️'] },
    { id: 'n2', value: '2', pronunciation: 'TOO', relatedItems: ['👟', '👟'] },
    { id: 'n3', value: '3', pronunciation: 'THREE', relatedItems: ['🎈', '🎈', '🎈'] },
    { id: 'n4', value: '4', pronunciation: 'FOR', relatedItems: ['🚗', '🚗', '🚗', '🚗'] },
    { id: 'n5', value: '5', pronunciation: 'FYVE', relatedItems: ['⭐️', '⭐️', '⭐️', '⭐️', '⭐️'] },
    { id: 'n6', value: '6', pronunciation: 'SIKS', relatedItems: ['🍎', '🍎', '🍎', '🍎', '🍎', '🍎'] },
    { id: 'n7', value: '7', pronunciation: 'SEV-en', relatedItems: ['🍪', '🍪', '🍪', '🍪', '🍪', '🍪', '🍪'] },
    { id: 'n8', value: '8', pronunciation: 'AYT', relatedItems: ['🦋', '🦋', '🦋', '🦋', '🦋', '🦋', '🦋', '🦋'] },
    { id: 'n9', value: '9', pronunciation: 'NYNE', relatedItems: ['🌸', '🌸', '🌸', '🌸', '🌸', '🌸', '🌸', '🌸', '🌸'] },
    { id: 'n10', value: '10', pronunciation: 'TEN', relatedItems: ['⚽️', '⚽️', '⚽️', '⚽️', '⚽️', '⚽️', '⚽️', '⚽️', '⚽️', '⚽️'] },
];

export const MOCK_SHAPES: LearningModuleItem[] = [
    { id: 's1', value: 'Circle', image: 'circle', pronunciation: 'SUR-kul', color: '#F472B6' },
    { id: 's2', value: 'Square', image: 'square', pronunciation: 'SKWAIR', color: '#60A5FA' },
    { id: 's3', value: 'Triangle', image: 'triangle', pronunciation: 'TRY-ang-gul', color: '#FCD34D' },
    { id: 's4', value: 'Star', image: 'star', pronunciation: 'STAR', color: '#A78BFA' },
    { id: 's5', value: 'Heart', image: 'heart', pronunciation: 'HART', color: '#FB7185' },
];

// Combine all categories into a big export for the home screen
export const CATEGORIES: Category[] = [
    {
        id: 'animals',
        name: 'Animals', // Route to existing animals index
        icon: 'paw-print',
        color: '#FF6B6B',
        itemCount: 15,
        isPremium: false,
    },
    {
        id: 'colors', // Route to new learning/colors
        name: 'Colors',
        icon: 'palette',
        color: '#4ECDC4',
        itemCount: 6,
        isPremium: false,
    },
    {
        id: 'numbers', // Route to new learning/numbers
        name: 'Numbers',
        icon: 'hash',
        color: '#45B7D1',
        itemCount: 10,
        isPremium: false,
    },
    {
        id: 'shapes', // Route to new learning/shapes
        name: 'Shapes',
        icon: 'shapes',
        color: '#96CEB4',
        itemCount: 5,
        isPremium: false,
    },
    {
        id: 'alphabet',
        name: 'Alphabet',
        icon: 'type',
        color: '#FFEEAD',
        itemCount: 26,
        isPremium: true,
    },
    {
        id: 'objects',
        name: 'Objects',
        icon: 'box',
        color: '#D4A5A5',
        itemCount: 30,
        isPremium: true,
    },
];
