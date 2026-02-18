import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { APP_COLORS } from '@/constants/app-constants';
import { CATEGORIES } from '@/constants/mock-data';
import { Play, Lock, Star, CheckCircle2 } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function LibraryScreen() {
    const router = useRouter();

    const handlePress = (item: typeof CATEGORIES[0]) => {
        if (item.id === 'animals') {
            router.push('/(tabs)/animals');
        } else {
            router.push(`/learning/${item.id}`);
        }
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={[APP_COLORS.primary.blue, '#93C5FD']}
                style={styles.headerBackground}
            />

            <View style={styles.headerContent}>
                <Text style={styles.title}>My Learning Path</Text>
                <Text style={styles.subtitle}>Complete lessons to earn stars!</Text>
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.pathContainer}
                showsVerticalScrollIndicator={false}
            >
                {CATEGORIES.map((item, index) => {
                    const isLeft = index % 2 === 0;
                    return (
                        <View key={item.id} style={[styles.pathNodeWrapper, isLeft ? styles.nodeLeft : styles.nodeRight]}>
                            {/* Connecting Line (except for last item) */}
                            {index < CATEGORIES.length - 1 && (
                                <View style={[styles.pathLine, isLeft ? styles.lineLeft : styles.lineRight]} />
                            )}

                            <TouchableOpacity
                                style={[styles.nodeCard, { borderColor: item.color }]}
                                onPress={() => handlePress(item)}
                                activeOpacity={0.9}
                            >
                                <View style={[styles.iconCircle, { backgroundColor: item.color }]}>
                                    <Star size={32} color="#FFF" fill="#FFF" />
                                </View>

                                <View style={styles.nodeContent}>
                                    <Text style={[styles.nodeTitle, { color: item.color }]}>{item.name}</Text>
                                    <View style={styles.nodeStats}>
                                        <Play size={14} color={APP_COLORS.text.secondary} fill={APP_COLORS.text.secondary} />
                                        <Text style={styles.nodeCount}>{item.itemCount} Activities</Text>
                                    </View>
                                </View>

                                {item.isPremium && (
                                    <View style={styles.lockBadge}>
                                        <Lock size={16} color="#FFF" />
                                    </View>
                                )}
                            </TouchableOpacity>
                        </View>
                    );
                })}
                <View style={{ height: 100 }} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    headerBackground: {
        height: 180,
        width: '100%',
        position: 'absolute',
        top: 0,
        borderBottomLeftRadius: 40,
        borderBottomRightRadius: 40,
    },
    headerContent: {
        paddingTop: 80, // Increased from 60
        paddingHorizontal: 24,
        paddingBottom: 40,
    },
    title: {
        fontSize: 32,
        fontWeight: '900',
        color: '#FFFFFF',
        textAlign: 'center',
        textShadowColor: 'rgba(0,0,0,0.2)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    subtitle: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.9)',
        textAlign: 'center',
        marginTop: 8,
        fontWeight: '600',
    },
    scrollView: {
        flex: 1,
        marginTop: 20,
    },
    pathContainer: {
        paddingHorizontal: 24,
        paddingTop: 24,
        paddingBottom: 40,
        alignItems: 'center',
    },
    pathNodeWrapper: {
        width: '100%',
        marginBottom: 40,
        position: 'relative',
        alignItems: 'center',
    },
    nodeLeft: {
        alignItems: 'flex-start',
        paddingLeft: 20,
    },
    nodeRight: {
        alignItems: 'flex-end',
        paddingRight: 20,
    },
    pathLine: {
        position: 'absolute',
        width: 4,
        height: 60,
        backgroundColor: '#CBD5E1',
        top: 80,
        zIndex: -1,
    },
    lineLeft: {
        left: 60,
        transform: [{ rotate: '-15deg' }],
    },
    lineRight: {
        right: 60,
        transform: [{ rotate: '15deg' }],
    },
    nodeCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        padding: 16,
        borderRadius: 24,
        width: width * 0.75,
        borderWidth: 3,
        borderBottomWidth: 6,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 6,
    },
    iconCircle: {
        width: 64,
        height: 64,
        borderRadius: 32,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
        borderWidth: 4,
        borderColor: 'rgba(255,255,255,0.4)',
    },
    nodeContent: {
        flex: 1,
    },
    nodeTitle: {
        fontSize: 20,
        fontWeight: '900',
        marginBottom: 6,
    },
    nodeStats: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    nodeCount: {
        marginLeft: 6,
        color: APP_COLORS.text.secondary,
        fontWeight: '600',
        fontSize: 14,
    },
    lockBadge: {
        position: 'absolute',
        top: -10,
        right: -10,
        backgroundColor: '#EF4444',
        width: 32,
        height: 32,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: '#FFF',
    },
});
