import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { APP_COLORS } from '@/constants/app-constants';
import { CATEGORIES, MOCK_ANIMALS } from '@/constants/mock-data';
import { Card } from '@/components/ui/Card';
import { Sparkles, Trophy, PlayCircle, PawPrint, Palette, Hash, Shapes, Type, Box, Star } from 'lucide-react-native';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const { user } = useAuth();
  const router = useRouter();

  const getIcon = (iconName: string, size: number, color: string) => {
    switch (iconName) {
      case 'paw-print': return <PawPrint size={size} color={color} />;
      case 'palette': return <Palette size={size} color={color} />;
      case 'hash': return <Hash size={size} color={color} />;
      case 'shapes': return <Shapes size={size} color={color} />;
      case 'type': return <Type size={size} color={color} />;
      case 'box': return <Box size={size} color={color} />;
      default: return <Star size={size} color={color} />;
    }
  };

  const handleCategoryPress = (categoryId: string) => {
    if (categoryId === 'animals') {
      router.push('/(tabs)/animals');
    } else {
      router.push(`/learning/${categoryId}` as any);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header Section with Decoration */}
      <View style={styles.headerContainer}>
        <View style={styles.headerDecoration} />
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.greeting}>Hello, {user?.name || 'Explorer'}! 👋</Text>
            <Text style={styles.subtitle}>Ready to play and learn?</Text>
          </View>
          <TouchableOpacity onPress={() => router.push('/(tabs)/settings')}>
            <Image
              source={{ uri: user?.avatar || 'https://api.dicebear.com/7.x/adventurer/svg?seed=Felix' }}
              style={styles.avatar}
            />
          </TouchableOpacity>
        </View>

        {/* Progress Banner */}
        <Card style={styles.progressBanner}>
          <View style={styles.progressIcon}>
            <Trophy size={24} color="#FFF" fill="#FFF" />
          </View>
          <View style={styles.progressTextContainer}>
            <Text style={styles.progressTitle}>Daily Streak: 3 Days! 🔥</Text>
            <Text style={styles.progressSubtitle}>Keep going to unlock new badges!</Text>
          </View>
        </Card>
      </View>

      {/* Main Categories Grid */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Let's Learn!</Text>
        <View style={styles.gridContainer}>
          {CATEGORIES.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.gridItem, { backgroundColor: item.color }]}
              onPress={() => handleCategoryPress(item.id)}
              activeOpacity={0.9}
            >
              <View style={styles.gridIconBg}>
                {getIcon(item.icon, 80, 'rgba(255,255,255,0.2)')}
              </View>
              <View style={styles.gridContent}>
                <View style={styles.gridIconSmall}>
                  {getIcon(item.icon, 24, item.color)}
                </View>
                <Text style={styles.gridTitle}>{item.name}</Text>
                <Text style={styles.gridSubtitle}>{item.itemCount} Lessons</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Featured Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Animals</Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/animals')}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.featuredList}>
          {MOCK_ANIMALS.slice(0, 5).map((animal) => (
            <TouchableOpacity
              key={animal.id}
              onPress={() => router.push(`/learning/animal/${animal.id}`)}
              style={styles.featuredItem}
            >
              <Image source={{ uri: animal.image }} style={styles.featuredImage} />
              <View style={styles.featuredOverlay}>
                <Text style={styles.featuredTitle}>{animal.name}</Text>
                <View style={styles.playBadge}>
                  <PlayCircle size={16} color="#FFF" fill={APP_COLORS.primary.purple} />
                  <Text style={styles.playText}>Play</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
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
  headerContainer: {
    paddingTop: 80, // Increased from 60
    paddingHorizontal: 24,
    marginBottom: 24,
    position: 'relative',
    overflow: 'hidden',
  },
  headerDecoration: {
    position: 'absolute',
    top: -100,
    right: -50,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: APP_COLORS.primary.yellow + '20',
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  greeting: {
    fontSize: 28,
    fontWeight: '900',
    color: APP_COLORS.text.primary,
  },
  subtitle: {
    fontSize: 16,
    color: APP_COLORS.text.secondary,
    marginTop: 4,
    fontWeight: '600',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 3,
    borderColor: '#FFF',
    backgroundColor: '#E0E7FF',
  },
  progressBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: APP_COLORS.primary.purple,
    padding: 16,
    borderRadius: 20,
    shadowColor: APP_COLORS.primary.purple,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  progressIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  progressTextContainer: {
    flex: 1,
  },
  progressTitle: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '800',
  },
  progressSubtitle: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 12,
    marginTop: 2,
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: APP_COLORS.text.primary,
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  seeAll: {
    fontSize: 14,
    fontWeight: '700',
    color: APP_COLORS.primary.blue,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 24, // Matches header padding
    gap: 16, // Space between items
  },
  gridItem: {
    width: (width - 48 - 16) / 2, // (Screen - 2*Padding - Gap) / 2
    height: 160,
    borderRadius: 24,
    padding: 16,
    justifyContent: 'space-between',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  gridIconBg: {
    position: 'absolute',
    right: -20,
    bottom: -20,
    transform: [{ rotate: '-10deg' }],
  },
  gridContent: {
    flex: 1,
    justifyContent: 'space-between',
  },
  gridIconSmall: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gridTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFF',
    marginTop: 'auto',
  },
  gridSubtitle: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.9)',
    fontWeight: '600',
    marginTop: 4,
  },
  featuredList: {
    paddingHorizontal: 24,
    gap: 16,
  },
  featuredItem: {
    width: 160,
    height: 200,
    borderRadius: 24,
    overflow: 'hidden',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    backgroundColor: '#FFF',
  },
  featuredImage: {
    width: '100%',
    height: '100%',
  },
  featuredOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
    paddingBottom: 16,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  featuredTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 8,
  },
  playBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  playText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 4,
  },
});
