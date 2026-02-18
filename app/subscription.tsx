import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Dimensions, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import { APP_COLORS, SUBSCRIPTION_PLANS } from '@/constants/app-constants';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Check, ChevronLeft, Crown, Sparkles, X } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function SubscriptionScreen() {
    const { user, updateUser } = useAuth();
    const router = useRouter();

    const handleSelectPlan = async (planId: string) => {
        try {
            await updateUser({ subscriptionTier: planId as any });
            router.back();
        } catch (error) {
            console.error('Failed to update subscription', error);
        }
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />
            <LinearGradient
                colors={[APP_COLORS.primary.purple, '#A855F7', '#C084FC']}
                style={styles.backgroundGradient}
            />

            <SafeAreaView style={styles.header}>
                <TouchableOpacity style={styles.closeButton} onPress={() => router.back()}>
                    <X size={24} color="#FFF" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Unlock Everything</Text>
                <View style={{ width: 40 }} />
            </SafeAreaView>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Hero Section */}
                <View style={styles.heroSection}>
                    <View style={styles.crownCircle}>
                        <Crown size={64} color="#FBBF24" fill="#FBBF24" />
                    </View>
                    <Text style={styles.heroTitle}>Join the Explorer Club!</Text>
                    <Text style={styles.heroSubtitle}>Get unlimited access to all animals, games, and voice lessons.</Text>
                </View>

                {/* Plans */}
                {SUBSCRIPTION_PLANS.map((plan) => {
                    const isCurrent = user?.subscriptionTier === plan.id;
                    const isPremium = plan.id !== 'free';

                    if (!isPremium && !isCurrent) return null; // Hide free plan if not current, or maybe just show upgrade options

                    return (
                        <TouchableOpacity
                            key={plan.id}
                            activeOpacity={0.95}
                            onPress={() => handleSelectPlan(plan.id)}
                            style={[
                                styles.planCard,
                                isCurrent && styles.currentPlanCard
                            ]}
                        >
                            {isPremium && (
                                <LinearGradient
                                    colors={['#FFEDD5', '#FFF']}
                                    style={StyleSheet.absoluteFillObject}
                                />
                            )}

                            <View style={styles.planHeader}>
                                <View>
                                    <Text style={styles.planName}>{plan.name}</Text>
                                    <Text style={styles.planPrice}>
                                        {plan.price === 0 ? 'Free Forever' : `$${plan.price} / ${plan.duration === 'monthly' ? 'Month' : 'Year'}`}
                                    </Text>
                                </View>
                                {isCurrent ? (
                                    <View style={styles.activeBadge}>
                                        <Text style={styles.activeBadgeText}>ACTIVE</Text>
                                    </View>
                                ) : (
                                    <View style={styles.bestValueBadge}>
                                        <Text style={styles.bestValueText}>BEST VALUE</Text>
                                    </View>
                                )}
                            </View>

                            <View style={styles.separator} />

                            <View style={styles.featuresList}>
                                {plan.features.map((feature, index) => (
                                    <View key={index} style={styles.featureItem}>
                                        <View style={styles.checkCircle}>
                                            <Check size={14} color="#FFF" strokeWidth={4} />
                                        </View>
                                        <Text style={styles.featureText}>{feature}</Text>
                                    </View>
                                ))}
                            </View>

                            {!isCurrent && (
                                <Button
                                    title="Start Free Trial"
                                    onPress={() => handleSelectPlan(plan.id)}
                                    style={styles.upgradeButton}
                                    textStyle={{ fontSize: 18, fontWeight: '800' }}
                                />
                            )}
                        </TouchableOpacity>
                    );
                })}

                <Text style={styles.guaranteeText}>
                    No commitment. Cancel anytime in settings.
                </Text>

                <View style={{ height: 40 }} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    backgroundGradient: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '40%',
        borderBottomLeftRadius: 40,
        borderBottomRightRadius: 40,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 40, // Increased for more space
    },
    closeButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(0,0,0,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerTitle: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: '700',
        opacity: 0.9,
    },
    scrollContent: {
        padding: 24,
        paddingTop: 20,
    },
    heroSection: {
        alignItems: 'center',
        marginBottom: 40,
    },
    crownCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#FFF',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2,
        shadowRadius: 16,
        elevation: 10,
    },
    heroTitle: {
        fontSize: 32,
        fontWeight: '900',
        color: '#FFF',
        textAlign: 'center',
        marginBottom: 12,
        textShadowColor: 'rgba(0,0,0,0.2)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    heroSubtitle: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.9)',
        textAlign: 'center',
        lineHeight: 24,
        paddingHorizontal: 20,
    },
    planCard: {
        backgroundColor: '#FFF',
        borderRadius: 32,
        padding: 24,
        marginBottom: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.1,
        shadowRadius: 16,
        elevation: 8,
        overflow: 'hidden',
    },
    currentPlanCard: {
        borderWidth: 2,
        borderColor: APP_COLORS.primary.green,
    },
    planHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 20,
    },
    planName: {
        fontSize: 24,
        fontWeight: '900',
        color: APP_COLORS.text.primary,
    },
    planPrice: {
        fontSize: 16,
        color: APP_COLORS.text.secondary,
        fontWeight: '600',
        marginTop: 4,
    },
    activeBadge: {
        backgroundColor: APP_COLORS.primary.green,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    activeBadgeText: {
        color: '#FFF',
        fontSize: 12,
        fontWeight: '800',
    },
    bestValueBadge: {
        backgroundColor: '#FBBF24',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    bestValueText: {
        color: '#92400E',
        fontSize: 12,
        fontWeight: '800',
    },
    separator: {
        height: 1,
        backgroundColor: '#F1F5F9',
        marginBottom: 20,
    },
    featuresList: {
        marginBottom: 24,
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    checkCircle: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: APP_COLORS.primary.green,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    featureText: {
        fontSize: 16,
        color: APP_COLORS.text.primary,
        fontWeight: '600',
    },
    upgradeButton: {
        backgroundColor: APP_COLORS.primary.purple,
        borderRadius: 20,
        shadowColor: APP_COLORS.primary.purple,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 6,
    },
    guaranteeText: {
        textAlign: 'center',
        color: APP_COLORS.text.light,
        fontSize: 13,
        marginTop: 8,
    },
});
