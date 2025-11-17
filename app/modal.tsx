import { Link, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function ModalScreen() {
  const params = useLocalSearchParams();
  const colorScheme = useColorScheme();

  const isNews = params.type === 'news';

  return (
    <ScrollView style={styles.scrollView}>
      <ThemedView style={[styles.container, { backgroundColor: Colors[colorScheme ?? 'light'].background }]}>
        <ThemedText type="title" style={{ color: Colors[colorScheme ?? 'light'].text }}>
          {params.title as string}
        </ThemedText>

        {isNews ? (
          <>
            <ThemedText style={[styles.content, { color: Colors[colorScheme ?? 'light'].text }]}>
              {params.summary as string}
            </ThemedText>
            <ThemedText style={[styles.meta, { color: Colors[colorScheme ?? 'light'].tint }]}>
              Date: {params.date as string}
            </ThemedText>
            <ThemedText style={[styles.meta, { color: Colors[colorScheme ?? 'light'].tint }]}>
              Source: {params.source as string}
            </ThemedText>
          </>
        ) : (
          <>
            <ThemedText style={[styles.content, { color: Colors[colorScheme ?? 'light'].text }]}>
              {params.description as string}
            </ThemedText>
            <ThemedText style={[styles.meta, { color: Colors[colorScheme ?? 'light'].tint }]}>
              Date: {params.date as string}
            </ThemedText>
            <ThemedText style={[styles.meta, { color: Colors[colorScheme ?? 'light'].tint }]}>
              Time: {params.time as string}
            </ThemedText>
            <ThemedText style={[styles.meta, { color: Colors[colorScheme ?? 'light'].tint }]}>
              Location: {params.location as string}
            </ThemedText>
          </>
        )}

        <Link href="/" dismissTo style={styles.link}>
          <ThemedText type="link">Close</ThemedText>
        </Link>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
  },
  content: {
    marginTop: 16,
    marginBottom: 16,
    fontSize: 16,
    lineHeight: 24,
  },
  meta: {
    marginBottom: 8,
    fontSize: 14,
    fontStyle: 'italic',
  },
  link: {
    marginTop: 20,
    paddingVertical: 15,
    alignSelf: 'center',
  },
});
