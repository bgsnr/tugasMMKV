import { Card } from '@/components/Card';
import { PostForm } from '@/components/PostForm';
import { useFirestoreData } from '@/hooks/useFirestoreData';
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    paddingHorizontal: 12,
    paddingTop: 16,
    paddingBottom: 8,
  },
  title: {
    color: '#0066cc',
    fontSize: 28,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
});

export default function Index() {
  // Fetch data from 'items' collection in Firestore
  const { data, loading, error } = useFirestoreData('items');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Firestore Cards</Text>
      </View>
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <PostForm
          collectionName="items"
          onSuccess={() => {
            // You can add refresh logic here if needed
            console.log('Item posted successfully');
          }}
        />
        
        {loading && !data.length ? (
          <Card loading={true} />
        ) : error ? (
          <Card error={error} />
        ) : data.length > 0 ? (
          data.map((item: any) => (
            <Card
              key={item.id}
              title={item.title || item.name}
              description={item.description}
              content={item.content}
              {...item}
            />
          ))
        ) : (
          <Card title="No Data" description="No items found in Firestore" />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
