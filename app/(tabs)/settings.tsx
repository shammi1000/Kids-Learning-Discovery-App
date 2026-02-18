import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { useAuth } from '@/contexts/AuthContext';
import { APP_COLORS } from '@/constants/app-constants';
import { Card } from '@/components/ui/Card';
import { LogOut, Settings as SettingsIcon, Star, Award, Map, Shield } from 'lucide-react-native';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

const BADGES = [
    { id: 1, icon: '🌟', name: 'First Steps', color: '#FCD34D' },
    { id: 2, icon: '🦁', name: 'Animal Expert', color: '#F97316' },
    { id: 3, icon: '🎨', name: 'Artist', color: '#F472B6' },
    { id: 4, icon: '🚀', name: 'Explorer', color: '#60A5FA' },
];

export default function ProfileScreen() {
    const { user, logout } = useAuth();
    const router = useRouter();

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            {/* Passport Header */}
            <View style={styles.passportContainer}>
                <View style={styles.passportHeader}>
                    <Text style={styles.passportTitle}>EXPLORER PASSPORT</Text>
                    <Map size={24} color="#FFF" opacity={0.8} />
                </View>

                <View style={styles.profileContent}>
                    <View style={styles.avatarContainer}>
                        <Image
                            source={{ uri: user?.avatar || 'https://api.dicebear.com/7.x/adventurer/svg?seed=Felix' }}
                            style={styles.avatar}
                        />
                        <View style={styles.levelBadge}>
                            <Text style={styles.levelText}>LVL 5</Text>
                        </View>
                    </View>

                    <Text style={styles.name}>{user?.name || 'Explorer'}</Text>
                    <Text style={styles.memberText}>Member since 2024</Text>

                    <View style={styles.statsRow}>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>12</Text>
                            <Text style={styles.statLabel}>Lessons</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>150</Text>
                            <Text style={styles.statLabel}>Points</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>4</Text>
                            <Text style={styles.statLabel}>Badges</Text>
                        </View>
                    </View>
                </View>
            </View>

            {/* Badges Collection */}
            <Text style={styles.sectionTitle}>My Collection</Text>
            <View style={styles.badgesGrid}>
                {BADGES.map((badge) => (
                    <View key={badge.id} style={styles.badgeItem}>
                        <View style={[styles.badgeCircle, { backgroundColor: badge.color + '20' }]}>
                            <Text style={{ fontSize: 32 }}>{badge.icon}</Text>
                        </View>
                        <Text style={styles.badgeName}>{badge.name}</Text>
                    </View>
                ))}
            </View>

            {/* Settings Menu */}
            <Text style={styles.sectionTitle}>Settings</Text>
            <View style={styles.menuContainer}>
                <TouchableOpacity style={styles.menuItem} onPress={() => router.push('/subscription')}>
                    <View style={[styles.menuIcon, { backgroundColor: APP_COLORS.primary.purple + '20' }]}>
                        <Star size={20} color={APP_COLORS.primary.purple} />
                    </View>
                    <Text style={styles.menuText}>Subscription</Text>
                    <Text style={styles.menuAction}>Manage</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem}>
                    <View style={[styles.menuIcon, { backgroundColor: APP_COLORS.primary.blue + '20' }]}>
                        <Shield size={20} color={APP_COLORS.primary.blue} />
                    </View>
                    <Text style={styles.menuText}>Parental Controls</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem} onPress={logout}>
                    <View style={[styles.menuIcon, { backgroundColor: '#FECACA' }]}>
                        <LogOut size={20} color="#EF4444" />
                    </View>
                    <Text style={[styles.menuText, { color: '#EF4444' }]}>Sign Out</Text>
                </TouchableOpacity>
            </View>

            <View style={{ height: 100 }} />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    passportContainer: {
        margin: 24,
        marginTop: 80,
        backgroundColor: APP_COLORS.primary.blue,
        borderRadius: 32,
        overflow: 'hidden',
        shadowColor: APP_COLORS.primary.blue,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
    },
    passportHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 24,
        backgroundColor: 'rgba(0,0,0,0.1)',
    },
    passportTitle: {
        color: 'rgba(255,255,255,0.8)',
        fontWeight: '800',
        letterSpacing: 2,
        fontSize: 14,
    },
    profileContent: {
        padding: 40,
        alignItems: 'center',
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: 16,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 4,
        borderColor: '#FFF',
        backgroundColor: '#E0E7FF',
    },
    levelBadge: {
        position: 'absolute',
        bottom: -10,
        alignSelf: 'center',
        backgroundColor: APP_COLORS.primary.yellow,
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#FFF',
    },
    levelText: {
        color: '#3F2204',
        fontWeight: '900',
        fontSize: 12,
    },
    name: {
        fontSize: 28,
        fontWeight: '900',
        color: '#FFF',
        marginBottom: 4,
    },
    memberText: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 14,
        marginBottom: 24,
    },
    statsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.1)',
        borderRadius: 20,
        padding: 16,
        width: '100%',
    },
    statItem: {
        flex: 1,
        alignItems: 'center',
    },
    statValue: {
        color: '#FFF',
        fontSize: 20,
        fontWeight: '900',
    },
    statLabel: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 12,
        marginTop: 2,
    },
    statDivider: {
        width: 1,
        height: 30,
        backgroundColor: 'rgba(255,255,255,0.2)',
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '800',
        color: APP_COLORS.text.primary,
        marginLeft: 24,
        marginBottom: 16,
    },
    badgesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: 16,
        marginBottom: 32,
    },
    badgeItem: {
        width: (width - 64) / 4,
        alignItems: 'center',
        marginHorizontal: 4,
        marginBottom: 16,
    },
    badgeCircle: {
        width: 64,
        height: 64,
        borderRadius: 32,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
    },
    badgeName: {
        fontSize: 11,
        color: APP_COLORS.text.secondary,
        textAlign: 'center',
        fontWeight: '600',
    },
    menuContainer: {
        marginHorizontal: 24,
        backgroundColor: '#FFF',
        borderRadius: 24,
        padding: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 2,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
    },
    menuIcon: {
        width: 40,
        height: 40,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    menuText: {
        flex: 1,
        fontSize: 16,
        fontWeight: '700',
        color: APP_COLORS.text.primary,
    },
    menuAction: {
        color: APP_COLORS.primary.purple,
        fontWeight: '700',
        fontSize: 14,
    },
});
