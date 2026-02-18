# 🎓 Kids Learning & Discovery App

A fun, interactive, and safe educational platform designed to help children learn through visuals, audio, and hands-on engagement.

## 🌟 Overview

This Kids Learning App provides a digital learning library filled with carefully curated educational content for early learners. The platform combines images, voice recordings, and interactive activities to make learning simple, exciting, and memorable.

## 🎯 Key Features

### 📖 Digital Learning Library
A categorized content library covering animals, basic vocabulary, everyday objects, and foundational knowledge topics tailored for young children.

### 🐾 Animal Learning Module
Kids can explore animals through:
- High-quality images
- Pronunciation of animal names
- Real animal sound recordings
- Simple and engaging facts about each animal

### 🎙️ Voice Recording Feature
Children can record their own voices while practicing pronunciation, helping improve speaking confidence and language skills.

### 🔐 Secure Authentication System
- Email-based signup and login
- Secure authentication links via email/URL verification
- Safe and protected user accounts

### 💳 Subscription-Based Access
The app offers flexible subscription packages that unlock premium content, extended library access, and advanced learning modules.

### 📊 Child-Friendly & Parent-Focused
- Easy-to-use interface
- Safe learning environment
- Structured content designed for early development

## 🚀 Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npx expo start
   ```

3. **Run on your device**
   - Scan the QR code with Expo Go (Android/iOS)
   - Press `a` for Android emulator
   - Press `i` for iOS simulator
   - Press `w` for web

## 📱 Tech Stack

- **Framework**: Expo (React Native)
- **Routing**: Expo Router (file-based routing)
- **Styling**: NativeWind (TailwindCSS for React Native)
- **UI Components**: Custom components with Lucide icons
- **Animations**: React Native Reanimated
- **Audio**: Expo AV
- **Voice Recording**: Expo Audio

## 📂 Project Structure

```
KidsLearningApp/
├── app/                    # File-based routing
│   ├── (auth)/            # Authentication screens
│   ├── (onboarding)/      # Onboarding flow
│   ├── (tabs)/            # Main app tabs
│   └── _layout.tsx        # Root layout
├── components/            # Reusable components
│   ├── ui/               # UI components
│   └── learning/         # Learning-specific components
├── constants/            # App constants
├── hooks/               # Custom hooks
├── services/            # API services
├── types/               # TypeScript types
└── utils/               # Utility functions
```

## 🎨 Design Philosophy

- **Vibrant & Engaging**: Bright colors and playful animations
- **Child-Safe**: Age-appropriate content and interactions
- **Intuitive**: Simple navigation designed for young learners
- **Accessible**: Large touch targets and clear visual feedback

## 📄 License

Private - Educational Use Only
