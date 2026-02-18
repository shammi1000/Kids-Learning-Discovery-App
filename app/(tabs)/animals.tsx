import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, ScrollView, Dimensions, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { MOCK_ANIMALS } from '@/constants/mock-data';
import { APP_COLORS } from '@/constants/app-constants';
import { Search, Lock, Mic, MapPin, Sparkles } from 'lucide-react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');
const COLUMN_WIDTH = (width - 48) / 2;

export default function AnimalsScreen() {
    const router = useRouter();
    const { user } = useAuth();
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

    const categories = [
        { id: 'all', name: 'All 🌍', color: '#64748B' },
        { id: 'wild', name: 'Wild 🦁', color: '#F59E0B' },
        { id: 'farm', name: 'Farm 🐮', color: '#84CC16' },
        { id: 'pet', name: 'Pets 🐶', color: '#3B82F6' },
        { id: 'sea', name: 'Sea 🐬', color: '#06B6D4' },
        { id: 'bird', name: 'Birds 🦜', color: '#F43F5E' },
    ];

    const filteredAnimals = MOCK_ANIMALS.filter(animal => {
        const matchesSearch = animal.name.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = !selectedCategory || selectedCategory === 'all' || animal.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const renderAnimalCard = ({ item, index }: { item: typeof MOCK_ANIMALS[0], index: number }) => {
        const isLocked = item.isPremium && user?.subscriptionTier === 'free';

        return (
            <TouchableOpacity
                onPress={() => !isLocked && router.push(`/learning/animal/${item.id}`)}
                activeOpacity={0.9}
                style={[
                    styles.cardContainer,
                    { marginTop: index % 2 === 1 ? 24 : 0 } // Stagger effect
                ]}
            >
                <View style={[styles.cardImageWrapper, isLocked && styles.cardLocked]}>
                    <Image source={{ uri: item.image }} style={styles.cardImage} contentFit="cover" transition={500} />
                    <LinearGradient
                        colors={['transparent', 'rgba(0,0,0,0.8)']}
                        style={styles.cardGradient}
                    />

                    {isLocked && (
                        <View style={styles.lockOverlay}>
                            <View style={styles.lockBlur}>
                                <Lock size={24} color="#FFFFFF" strokeWidth={3} />
                            </View>
                        </View>
                    )}

                    <View style={styles.cardContent}>
                        <Text style={styles.cardTitle}>{item.name}</Text>
                        <View style={styles.cardBadge}>
                            <Text style={styles.cardBadgeText}>{item.category.toUpperCase()}</Text>
                        </View>
                    </View>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <View style={styles.headerBackground} />

            <SafeAreaView style={styles.safeArea}>
                <View style={styles.header}>
                    <View>
                        <Text style={styles.screenTitle}>Animal Kingdom</Text>
                        <Text style={styles.screenSubtitle}>Discover {filteredAnimals.length} amazing creatures</Text>
                    </View>
                    <View style={styles.headerIcon}>
                        <MapPin size={24} color="#FFF" />
                    </View>
                </View>

                {/* Search Bar */}
                <View style={styles.searchContainer}>
                    <Search size={22} color={APP_COLORS.text.light} style={styles.searchIcon} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search animals..."
                        placeholderTextColor={APP_COLORS.text.light}
                        value={search}
                        onChangeText={setSearch}
                    />
                    {search.length > 0 && (
                        <TouchableOpacity style={styles.clearButton} onPress={() => setSearch('')}>
                            <Text style={styles.clearText}>×</Text>
                        </TouchableOpacity>
                    )}
                </View>

                {/* Categories */}
                <View style={styles.categoriesWrapper}>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.categoriesContent}
                    >
                        {categories.map((cat) => (
                            <TouchableOpacity
                                key={cat.id}
                                onPress={() => setSelectedCategory(cat.id === selectedCategory ? null : cat.id)}
                                style={[
                                    styles.categoryChip,
                                    selectedCategory === cat.id && { backgroundColor: cat.color, borderColor: cat.color }
                                ]}
                            >
                                <Text style={[
                                    styles.categoryText,
                                    selectedCategory === cat.id && styles.categoryTextActive
                                ]}>
                                    {cat.name}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* Animals Grid */}
                <FlatList
                    data={filteredAnimals}
                    renderItem={renderAnimalCard}
                    keyExtractor={item => item.id}
                    numColumns={2}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.gridParams}
                    columnWrapperStyle={styles.gridRow}
                />
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    headerBackground: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 300, // Increased from 280
        backgroundColor: APP_COLORS.primary.green,
        borderBottomLeftRadius: 40,
        borderBottomRightRadius: 40,
    },
    safeArea: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingTop: 60, // Increased from 20 to give more top space
        marginBottom: 24,
    },
    screenTitle: {
        fontSize: 32,
        fontWeight: '900',
        color: '#FFFFFF',
        letterSpacing: -1,
    },
    screenSubtitle: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.8)',
        marginTop: 4,
        fontWeight: '600',
    },
    headerIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        marginHorizontal: 24,
        paddingHorizontal: 16,
        height: 56,
        borderRadius: 28,
        marginBottom: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.1,
        shadowRadius: 16,
        elevation: 8,
    },
    searchIcon: {
        marginRight: 12,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: APP_COLORS.text.primary,
        fontWeight: '600',
    },
    clearButton: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#F1F5F9',
        alignItems: 'center',
        justifyContent: 'center',
    },
    clearText: {
        fontSize: 16,
        color: '#94A3B8',
        marginTop: -2,
    },
    categoriesWrapper: {
        marginBottom: 8,
    },
    categoriesContent: {
        paddingHorizontal: 24,
        gap: 12,
        paddingBottom: 16,
    },
    categoryChip: {
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 24,
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.4)',
    },
    categoryText: {
        fontSize: 14,
        fontWeight: '700',
        color: 'rgba(255,255,255,0.9)',
    },
    categoryTextActive: {
        color: '#FFFFFF',
    },
    gridParams: {
        padding: 24,
        paddingTop: 8,
    },
    gridRow: {
        justifyContent: 'space-between',
        gap: 16,
    },
    cardContainer: {
        width: COLUMN_WIDTH,
        height: 220,
        borderRadius: 24,
        marginBottom: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 6,
        backgroundColor: '#FFF',
    },
    cardImageWrapper: {
        flex: 1,
        borderRadius: 24,
        overflow: 'hidden',
        position: 'relative',
    },
    cardImage: {
        width: '100%',
        height: '100%',
    },
    cardGradient: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: '60%',
    },
    cardLocked: {
        opacity: 0.9,
    },
    lockOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.3)',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10,
    },
    lockBlur: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.5)',
    },
    cardContent: {
        position: 'absolute',
        bottom: 16,
        left: 16,
        right: 16,
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: '900',
        color: '#FFFFFF',
        marginBottom: 6,
        textShadowColor: 'rgba(0,0,0,0.3)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    cardBadge: {
        backgroundColor: 'rgba(255,255,255,0.25)',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
        alignSelf: 'flex-start',
    },
    cardBadgeText: {
        fontSize: 10,
        fontWeight: '800',
        color: '#FFFFFF',
        letterSpacing: 0.5,
    },
});
