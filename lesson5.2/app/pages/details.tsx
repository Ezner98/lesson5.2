import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function DetailsScreen() {
  const [doneCount, setDoneCount] = useState<number | null>(null);

  useEffect(() => {
    fetch('http://192.168.100.227:5000/api/done-count')
      .then((res) => res.json())
      .then((data) => setDoneCount(data.doneCount))
      .catch(() => setDoneCount(null));
  }, []);

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Booking & Task Details
      </ThemedText>
      <View style={styles.card}>
        <ThemedText style={styles.label}>Completed Bookings:</ThemedText>
        <ThemedText style={styles.value}>
          {doneCount !== null ? doneCount : 'Loading...'}
        </ThemedText>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#F5F7FA',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  label: {
    fontSize: 18,
    color: '#374151',
    marginBottom: 8,
  },
  value: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#10B981',
  },
});