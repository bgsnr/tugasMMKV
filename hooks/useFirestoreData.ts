import { db } from '@/firebaseConfig';
import { collection, getDocs, query, QueryConstraint } from 'firebase/firestore';
import { useEffect, useState } from 'react';

export const useFirestoreData = <T extends any>(
  collectionName: string,
  constraints?: QueryConstraint[]
) => {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const q = query(
          collection(db, collectionName),
          ...(constraints || [])
        );
        const querySnapshot = await getDocs(q);
        const fetchedData: T[] = [];
        
        querySnapshot.forEach((doc) => {
          fetchedData.push({
            id: doc.id,
            ...doc.data(),
          } as T);
        });
        
        setData(fetchedData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch data');
        console.error('Error fetching from Firestore:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [collectionName, constraints]);

  return { data, loading, error };
};
