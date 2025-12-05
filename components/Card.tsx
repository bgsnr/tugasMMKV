import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

interface CardProps {
  title?: string;
  description?: string;
  content?: string;
  loading?: boolean;
  error?: string | null;
  [key: string]: any;
}

export const Card: React.FC<CardProps> = ({
  title,
  description,
  content,
  loading = false,
  error = null,
  ...rest
}) => {
  return (
    <View style={styles.card}>
      {loading ? (
        <ActivityIndicator size="large" color="#0066cc" />
      ) : error ? (
        <Text style={styles.error}>{error}</Text>
      ) : (
        <>
          {title && <Text style={styles.title}>{title}</Text>}
          {description && <Text style={styles.description}>{description}</Text>}
          {content && <Text style={styles.content}>{content}</Text>}
          {Object.entries(rest).map(([key, value]) => (
            value && (
              <View key={key} style={styles.row}>
                <Text style={styles.label}>{key}:</Text>
                <Text style={styles.value}>{String(value)}</Text>
              </View>
            )
          ))}
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0066cc',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  content: {
    fontSize: 14,
    color: '#333',
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    marginVertical: 4,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0066cc',
    marginRight: 8,
    minWidth: 80,
  },
  value: {
    fontSize: 12,
    color: '#333',
    flex: 1,
  },
  error: {
    fontSize: 14,
    color: '#d32f2f',
    textAlign: 'center',
  },
});
