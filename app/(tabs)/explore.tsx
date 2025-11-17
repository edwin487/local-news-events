import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, TouchableOpacity } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
interface EventItem {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
}

export default function EventsScreen() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const colorScheme = useColorScheme();

  useEffect(() => {
    // Load events from JSON file
    const loadEvents = async () => {
      try {
        const data = require('@/assets/data/events.json');
        setEvents(data);
      } catch (error) {
        console.error('Error loading events:', error);
      }
    };
    loadEvents();
  }, []);

  const handleEventPress = (item: EventItem) => {
    router.push({
      pathname: '/modal',
      params: {
        type: 'event',
        id: item.id,
        title: item.title,
        description: item.description,
        date: item.date,
        time: item.time,
        location: item.location,
      },
    });
  };

  const renderEventItem = ({ item }: { item: EventItem }) => (
    <TouchableOpacity onPress={() => handleEventPress(item)}>
      <ThemedView style={[styles.eventItem, {
        backgroundColor: Colors[colorScheme ?? 'light'].cardBackground,
        borderColor: Colors[colorScheme ?? 'light'].border,
        shadowColor: Colors[colorScheme ?? 'light'].shadow,
      }]}>
        <ThemedText type="subtitle" style={{ color: Colors[colorScheme ?? 'light'].text }}>{item.title}</ThemedText>
        <ThemedText style={{ color: Colors[colorScheme ?? 'light'].text }}>{item.description}</ThemedText>
        <ThemedText type="defaultSemiBold" style={[styles.meta, { color: Colors[colorScheme ?? 'light'].tint }]}>
          {item.date} at {item.time}
        </ThemedText>
        <ThemedText style={[styles.location, { color: Colors[colorScheme ?? 'light'].text }]}>{item.location}</ThemedText>
      </ThemedView>
    </TouchableOpacity>
  );

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.header}>Community Events</ThemedText>
      <FlatList
        data={events}
        keyExtractor={(item) => item.id}
        renderItem={renderEventItem}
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
  eventItem: {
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
  location: {
    marginTop: 4,
    fontSize: 12,
    fontStyle: 'italic',
  },
});
