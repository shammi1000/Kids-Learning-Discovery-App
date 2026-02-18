import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, FlatList, Dimensions, Animated, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { APP_COLORS } from '@/constants/app-constants';
import { Button } from '@/components/ui/Button';
import { LucideIcon, PawPrint, Mic, BookOpen, Star } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');

interface OnboardingSlide {
    id: string;
    title: string;
    description: string;
    icon: any;
    color: string;
}

const slides: OnboardingSlide[] = [
    {
        id: '1',
        title: 'Explore Animals',
        description: 'Discover amazing creatures from all around the world with real sounds!',
        icon: PawPrint,
        color: APP_COLORS.primary.orange,
    },
    {
        id: '2',
        title: 'Learn Vocabulary',
        description: 'Grow your knowledge with a digital library designed for young learners.',
        icon: BookOpen,
        color: APP_COLORS.primary.blue,
    },
    {
        id: '3',
        title: 'Practice Speaking',
        description: 'Record your own voice and improve your pronunciation with fun activities.',
        icon: Mic,
        color: APP_COLORS.primary.purple,
    },
    {
        id: '4',
        title: 'All In One Safe Place',
        description: 'A protected environment where learning becomes a joyful adventure.',
        icon: Star,
        color: APP_COLORS.primary.pink,
    },
];

export default function OnboardingScreen() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const scrollX = useRef(new Animated.Value(0)).current;
    const flatListRef = useRef<FlatList>(null);
    const router = useRouter();

    const handleNext = () => {
        if (currentIndex < slides.length - 1) {
            flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
        } else {
            router.replace('/(auth)/login');
        }
    };

    const skip = () => {
        router.replace('/(auth)/login');
    };

    const renderItem = ({ item }: { item: OnboardingSlide }) => {
        const Icon = item.icon;
        return (
            <View style={[styles.slide, { width }]}>
                <View style={[styles.iconContainer, { backgroundColor: item.color + '20' }]}>
                    <Icon size={120} color={item.color} />
                </View>
                <View style={styles.textContainer}>
                    <Text style={styles.title}>{item.title}</Text>
                    <Text style={styles.description}>{item.description}</Text>
                </View>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.skipButton} onPress={skip}>
                <Text style={styles.skipText}>Skip</Text>
            </TouchableOpacity>

            <FlatList
                ref={flatListRef}
                data={slides}
                renderItem={renderItem}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], {
                    useNativeDriver: false,
                })}
                onMomentumScrollEnd={(e) => {
                    setCurrentIndex(Math.round(e.nativeEvent.contentOffset.x / width));
                }}
                keyExtractor={(item) => item.id}
            />

            <View style={styles.footer}>
                <View style={styles.pagination}>
                    {slides.map((_, index) => {
                        const dotWidth = scrollX.interpolate({
                            inputRange: [(index - 1) * width, index * width, (index + 1) * width],
                            outputRange: [10, 24, 10],
                            extrapolate: 'clamp',
                        });

                        const opacity = scrollX.interpolate({
                            inputRange: [(index - 1) * width, index * width, (index + 1) * width],
                            outputRange: [0.3, 1, 0.3],
                            extrapolate: 'clamp',
                        });

                        return (
                            <Animated.View
                                key={index}
                                style={[
                                    styles.dot,
                                    { width: dotWidth, opacity, backgroundColor: slides[currentIndex].color },
                                ]}
                            />
                        );
                    })}
                </View>

                <Button
                    title={currentIndex === slides.length - 1 ? 'Get Started' : 'Next'}
                    onPress={handleNext}
                    style={[styles.nextButton, { backgroundColor: slides[currentIndex].color }]}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: APP_COLORS.background.light,
    },
    skipButton: {
        position: 'absolute',
        top: 60,
        right: 24,
        zIndex: 10,
    },
    skipText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#6B7280',
    },
    slide: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 40,
    },
    iconContainer: {
        width: 240,
        height: 240,
        borderRadius: 120,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 60,
    },
    textContainer: {
        alignItems: 'center',
    },
    title: {
        fontSize: 32,
        fontWeight: '800',
        color: APP_COLORS.text.primary,
        textAlign: 'center',
        marginBottom: 20,
    },
    description: {
        fontSize: 18,
        color: APP_COLORS.text.secondary,
        textAlign: 'center',
        lineHeight: 28,
    },
    footer: {
        padding: 40,
    },
    pagination: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 40,
    },
    dot: {
        height: 10,
        borderRadius: 5,
        marginHorizontal: 4,
    },
    nextButton: {
        height: 64,
        borderRadius: 32,
    },
});
