import { Card } from '@/components/Card';
import { PostForm } from '@/components/PostForm';
import { useFirestoreData } from '@/hooks/useFirestoreData';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    color: '#0066cc',
    fontSize: 28,
    fontWeight: 'bold',
  },
  profileButton: {
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
});

export default function Index() {
  const { data, loading, error } = useFirestoreData('items');
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Firestore Cards</Text>
        <TouchableOpacity 
          style={styles.profileButton}
          onPress={() => router.push('../profile')}
        >
          <MaterialIcons name="person" size={28} color="#0066cc" />
        </TouchableOpacity>
      </View>
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <PostForm
          collectionName="items"
          onSuccess={() => {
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
