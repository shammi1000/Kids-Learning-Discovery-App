import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ScrollView, Dimensions, SafeAreaView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Audio } from 'expo-av';
import { APP_COLORS } from '@/constants/app-constants';
import { MOCK_COLORS, MOCK_NUMBERS, MOCK_SHAPES, LearningModuleItem } from '@/constants/mock-data';
import { ChevronLeft, Volume2, Star, CheckCircle } from 'lucide-react-native';
import { Card } from '@/components/ui/Card';

const { width } = Dimensions.get('window');

export default function CategoryLearningScreen() {
    const { category } = useLocalSearchParams(); // 'colors' | 'numbers' | 'shapes'
    const router = useRouter();
    const [activeItem, setActiveItem] = useState<LearningModuleItem | null>(null);
    const [sound, setSound] = useState<Audio.Sound | null>(null);

    // Determine data based on category
    const getData = () => {
        switch (category) {
            case 'colors': return MOCK_COLORS;
            case 'numbers': return MOCK_NUMBERS;
            case 'shapes': return MOCK_SHAPES;
            default: return [];
        }
    };

    const data = getData();
    const title = category?.toString().charAt(0).toUpperCase() + category?.toString().slice(1);
    const themeColor = category === 'colors' ? '#4ECDC4' : category === 'numbers' ? '#45B7D1' : '#96CEB4';

    useEffect(() => {
        if (data.length > 0 && !activeItem) {
            setActiveItem(data[0]);
        }
    }, [data]);

    useEffect(() => {
        return () => {
            if (sound) sound.unloadAsync();
        };
    }, [sound]);

    const playSound = async () => {
        // Placeholder sound logic
        // const { sound } = await Audio.Sound.createAsync(require('path/to/sound'));
        // setSound(sound);
        // await sound.playAsync();
    };

    const renderContent = () => {
        if (!activeItem) return null;

        if (category === 'colors') {
            return (
                <View style={styles.contentContainer}>
                    <View style={[styles.bigColorCircle, { backgroundColor: activeItem.color }]} />
                    <Text style={[styles.bigText, { color: activeItem.color }]}>{activeItem.value}</Text>
                </View>
            );
        }

        if (category === 'numbers') {
            return (
                <View style={styles.contentContainer}>
                    <Text style={[styles.hugeNumber, { color: themeColor }]}>{activeItem.value}</Text>
                    <View style={styles.relatedItemsRow}>
                        {activeItem.relatedItems?.map((emoji, index) => (
                            <Text key={index} style={styles.emojiItem}>{emoji}</Text>
                        ))}
                    </View>
                </View>
            );
        }

        if (category === 'shapes') {
            return (
                <View style={styles.contentContainer}>
                    <View style={[styles.shapeBox, { borderColor: activeItem.color }]}>
                        {/* Simple visual representation if we had SVG icons, for now just text/emoji */}
                        <Text style={{ fontSize: 100, color: activeItem.color }}>
                            {activeItem.value === 'Star' ? '⭐️' :
                                activeItem.value === 'Heart' ? '❤️' :
                                    activeItem.value === 'Circle' ? '⭕️' :
                                        activeItem.value === 'Square' ? '🟦' : '🔺'}
                        </Text>
                    </View>
                    <Text style={[styles.bigText, { color: activeItem.color }]}>{activeItem.value}</Text>
                </View>
            );
        }
    };

    return (
        <View style={[styles.container, { backgroundColor: themeColor }]}>
            <SafeAreaView style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                    <ChevronLeft size={28} color="#FFF" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{title} Fun!</Text>
                <View style={{ width: 44 }} />
            </SafeAreaView>

            <View style={styles.mainArea}>
                {renderContent()}

                <View style={styles.pronounceContainer}>
                    <Text style={styles.pronounceText}>/ {activeItem?.pronunciation} /</Text>
                    <TouchableOpacity style={styles.speakerButton} onPress={playSound}>
                        <Volume2 size={32} color="#FFF" />
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.selectorContainer}>
                <FlatList
                    data={data}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 12 }}
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            style={[
                                styles.selectorItem,
                                activeItem?.id === item.id && styles.selectorItemActive
                            ]}
                            onPress={() => setActiveItem(item)}
                        >
                            {category === 'colors' ? (
                                <View style={[styles.colorDot, { backgroundColor: item.color }]} />
                            ) : (
                                <Text style={[
                                    styles.selectorText,
                                    activeItem?.id === item.id && styles.selectorTextActive
                                ]}>
                                    {category === 'shapes' ? (item.value === 'Star' ? '⭐️' : item.value === 'Heart' ? '❤️' : item.value.charAt(0)) : item.value}
                                </Text>
                            )}
                        </TouchableOpacity>
                    )}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingTop: 10,
    },
    backButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '800',
        color: '#FFF',
    },
    mainArea: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 40,
    },
    contentContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    bigColorCircle: {
        width: 200,
        height: 200,
        borderRadius: 100,
        borderWidth: 8,
        borderColor: '#FFF',
        marginBottom: 40,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.2,
        shadowRadius: 20,
        elevation: 10,
    },
    bigText: {
        fontSize: 48,
        fontWeight: '900',
        textShadowColor: 'rgba(0,0,0,0.1)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    hugeNumber: {
        fontSize: 160,
        fontWeight: '900',
        color: '#FFF',
        marginBottom: 20,
        textShadowColor: 'rgba(0,0,0,0.2)',
        textShadowOffset: { width: 0, height: 4 },
        textShadowRadius: 8,
    },
    relatedItemsRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        maxWidth: 300,
        gap: 8,
    },
    emojiItem: {
        fontSize: 32,
    },
    shapeBox: {
        width: 200,
        height: 200,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 40,
        backgroundColor: '#FFF',
        borderRadius: 32,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 8,
    },
    pronounceContainer: {
        alignItems: 'center',
        marginVertical: 40,
    },
    pronounceText: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 16,
    },
    speakerButton: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.4)',
    },
    selectorContainer: {
        backgroundColor: '#FFF',
        paddingVertical: 16,
        paddingBottom: 40,
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 10,
    },
    selectorItem: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#F1F5F9',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    selectorItemActive: {
        backgroundColor: APP_COLORS.primary.purple,
        transform: [{ scale: 1.1 }],
    },
    colorDot: {
        width: 32,
        height: 32,
        borderRadius: 16,
    },
    selectorText: {
        fontSize: 20,
        fontWeight: '800',
        color: '#64748B',
    },
    selectorTextActive: {
        color: '#FFF',
    },
});
