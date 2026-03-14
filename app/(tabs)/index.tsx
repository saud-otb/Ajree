import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

type DetailTab = 'posts' | 'milestones' | 'leaderboard';

export default function HomeScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<DetailTab>('posts');

  const detailContent = useMemo(() => {
    if (activeTab === 'posts') {
      return {
        title: 'Posts',
        items: ['Post 1: Community cleanup recap', 'Post 2: Weekly goals update', 'Post 3: New challenge started'],
      };
    }

    if (activeTab === 'milestones') {
      return {
        title: 'Milestones',
        items: ['8 milestones completed', 'Current streak: 14 days', 'Next milestone: 2 tasks away'],
      };
    }

    return {
      title: 'Leaderboard',
      items: ['Current rank: #5', 'Top 3 this week: Maya, Omar, Lina', 'You moved up 2 places'],
    };
  }, [activeTab]);

  return (
    <ThemedView style={styles.container}>
      <View style={styles.topRow}>
        <View style={styles.userInfoRow}>
          <Image source={require('@/assets/images/icon.png')} style={styles.profileImage} />
          <ThemedText type="title" style={styles.username}>
            @ajree_user
          </ThemedText>
        </View>
        <Pressable
          onPress={() => router.push('/settings')}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Open settings">
          <MaterialIcons name="settings" size={26} color="#6b7280" />
        </Pressable>
      </View>

      <View style={styles.buttonsRow}>
        <Pressable
          onPress={() => setActiveTab('posts')}
          style={({ pressed }) => [
            styles.tabButton,
            activeTab === 'posts' && styles.tabButtonActive,
            pressed && styles.tabButtonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Open posts details">
          <ThemedText style={styles.tabButtonText}>Posts</ThemedText>
        </Pressable>

        <Pressable
          onPress={() => setActiveTab('milestones')}
          style={({ pressed }) => [
            styles.tabButton,
            activeTab === 'milestones' && styles.tabButtonActive,
            pressed && styles.tabButtonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Open milestones details">
          <ThemedText style={styles.tabButtonText}>Milestones</ThemedText>
        </Pressable>

        <Pressable
          onPress={() => setActiveTab('leaderboard')}
          style={({ pressed }) => [
            styles.tabButton,
            activeTab === 'leaderboard' && styles.tabButtonActive,
            pressed && styles.tabButtonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Open leaderboard details">
          <ThemedText style={styles.tabButtonText}>Leaderboard</ThemedText>
        </Pressable>
      </View>

      <View style={styles.detailScreenContainer}>
        <ThemedText type="title" style={styles.detailTitle}>
          {detailContent.title}
        </ThemedText>
        {detailContent.items.map((item) => (
          <View key={item} style={styles.detailRow}>
            <View style={styles.detailDot} />
            <ThemedText style={styles.detailItemText}>{item}</ThemedText>
          </View>
        ))}
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 64,
    paddingHorizontal: 20,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  userInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  profileImage: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  username: {
    fontSize: 24,
  },
  buttonsRow: {
    marginTop: 18,
    flexDirection: 'row',
    gap: 8,
  },
  tabButton: {
    flex: 1,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(107, 114, 128, 0.35)',
    backgroundColor: 'rgba(107, 114, 128, 0.08)',
    paddingVertical: 10,
    alignItems: 'center',
  },
  tabButtonActive: {
    borderColor: '#0a7ea4',
    backgroundColor: 'rgba(10, 126, 164, 0.15)',
  },
  tabButtonPressed: {
    opacity: 0.75,
  },
  tabButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  detailScreenContainer: {
    marginTop: 16,
    flex: 1,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(107, 114, 128, 0.25)',
    backgroundColor: 'rgba(107, 114, 128, 0.06)',
    paddingVertical: 14,
    paddingHorizontal: 14,
    gap: 10,
  },
  detailTitle: {
    fontSize: 22,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#0a7ea4',
  },
  detailItemText: {
    flex: 1,
  },
});
