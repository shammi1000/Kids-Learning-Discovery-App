import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronLeft, Volume2, Star, Sparkles } from 'lucide-react-native';
import { MOCK_ANIMALS } from '@/constants/mock-data';
import { APP_COLORS } from '@/constants/app-constants';
import { VoiceRecorder } from '@/components/learning/VoiceRecorder';
import { Card } from '@/components/ui/Card';

export default function AnimalDetailScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const animal = MOCK_ANIMALS.find(a => a.id === id);

    if (!animal) return null;

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
                <View style={styles.imageContainer}>
                    <Image source={{ uri: animal.image }} style={styles.image} />
                    <SafeAreaView style={styles.safeArea}>
                        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                            <ChevronLeft size={28} color="#000" />
                        </TouchableOpacity>
                    </SafeAreaView>
                </View>

                <View style={styles.content}>
                    <View style={styles.titleRow}>
                        <View>
                            <Text style={styles.name}>{animal.name}</Text>
                            <Text style={styles.pronunciation}>/ {animal.pronunciation} /</Text>
                        </View>
                        <TouchableOpacity style={styles.volumeButton}>
                            <Volume2 size={24} color={APP_COLORS.primary.blue} />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.section}>
                        <View style={styles.sectionHeader}>
                            <Sparkles size={20} color={APP_COLORS.primary.orange} />
                            <Text style={styles.sectionTitle}>Fun Facts</Text>
                        </View>
                        {animal.facts.map((fact, index) => (
                            <Card key={index} style={styles.factCard}>
                                <Text style={styles.factText}>{fact}</Text>
                            </Card>
                        ))}
                    </View>

                    <View style={styles.section}>
                        <View style={styles.sectionHeader}>
                            <Star size={20} color={APP_COLORS.primary.purple} />
                            <Text style={styles.sectionTitle}>Try it Yourself!</Text>
                        </View>
                        <VoiceRecorder targetName={animal.name} />
                    </View>

                    <View style={{ height: 40 }} />
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: APP_COLORS.background.light,
    },
    imageContainer: {
        height: 300,
        width: '100%',
        position: 'relative',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    safeArea: {
        position: 'absolute',
        top: 10,
        left: 20,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.8)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    content: {
        flex: 1,
        backgroundColor: APP_COLORS.background.light,
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        marginTop: -32,
        padding: 24,
    },
    titleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    name: {
        fontSize: 32,
        fontWeight: '800',
        color: APP_COLORS.text.primary,
    },
    pronunciation: {
        fontSize: 18,
        color: APP_COLORS.text.secondary,
        marginTop: 4,
    },
    volumeButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#E0F2FE',
        alignItems: 'center',
        justifyContent: 'center',
    },
    divider: {
        height: 1,
        backgroundColor: '#F3F4F6',
        marginBottom: 24,
    },
    section: {
        marginBottom: 24,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: APP_COLORS.text.primary,
        marginLeft: 8,
    },
    factCard: {
        marginBottom: 12,
        padding: 16,
        backgroundColor: '#FFFFFF',
    },
    factText: {
        fontSize: 16,
        color: APP_COLORS.text.secondary,
        lineHeight: 24,
    },
});
