import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, TouchableOpacity } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface NewsItem {
  id: string;
  title: string;
  summary: string;
  date: string;
  source: string;
}

export default function NewsScreen() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const colorScheme = useColorScheme();

  useEffect(() => {
    // Load news from JSON file
    const loadNews = async () => {
      try {
        const data = require('@/assets/data/news.json');
        setNews(data);
      } catch (error) {
        console.error('Error loading news:', error);
      }
    };
    loadNews();
  }, []);

  const handleNewsPress = (item: NewsItem) => {
    router.push({
      pathname: '/modal',
      params: {
        type: 'news',
        id: item.id,
        title: item.title,
        summary: item.summary,
        date: item.date,
        source: item.source,
      },
    });
  };

  const renderNewsItem = ({ item }: { item: NewsItem }) => (
    <TouchableOpacity onPress={() => handleNewsPress(item)}>
      <ThemedView style={[styles.newsItem, {
        backgroundColor: Colors[colorScheme ?? 'light'].cardBackground,
        borderColor: Colors[colorScheme ?? 'light'].border,
        shadowColor: Colors[colorScheme ?? 'light'].shadow,
      }]}>
        <ThemedText type="subtitle" style={{ color: Colors[colorScheme ?? 'light'].text }}>{item.title}</ThemedText>
        <ThemedText style={{ color: Colors[colorScheme ?? 'light'].text }}>{item.summary}</ThemedText>
        <ThemedText type="defaultSemiBold" style={[styles.meta, { color: Colors[colorScheme ?? 'light'].tint }]}>
          {item.date} - {item.source}
        </ThemedText>
      </ThemedView>
    </TouchableOpacity>
  );

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.header}>Local News</ThemedText>
      <FlatList
        data={news}
        keyExtractor={(item) => item.id}
        renderItem={renderNewsItem}
        contentContainerStyle={styles.list}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingTop: 60,
  },
  header: {
    marginBottom: 16,
  },
  list: {
    paddingBottom: 16,
  },
  newsItem: {
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  meta: {
    marginTop: 8,
    fontSize: 12,
  },
});
