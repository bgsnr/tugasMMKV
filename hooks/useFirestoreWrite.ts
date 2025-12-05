import { db } from '@/firebaseConfig';
import { collection, addDoc, updateDoc, doc, deleteDoc } from 'firebase/firestore';
import { useState } from 'react';

export const useFirestoreWrite = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addData = async (collectionName: string, data: any) => {
    try {
      setLoading(true);
      setError(null);
      const docRef = await addDoc(collection(db, collectionName), {
        ...data,
        createdAt: new Date().toISOString(),
      });
      return docRef.id;
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to add data';
      setError(errorMsg);
      console.error('Error adding to Firestore:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateData = async (collectionName: string, docId: string, data: any) => {
    try {
      setLoading(true);
      setError(null);
      await updateDoc(doc(db, collectionName, docId), {
        ...data,
        updatedAt: new Date().toISOString(),
      });
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to update data';
      setError(errorMsg);
      console.error('Error updating in Firestore:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteData = async (collectionName: string, docId: string) => {
    try {
      setLoading(true);
      setError(null);
      await deleteDoc(doc(db, collectionName, docId));
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to delete data';
      setError(errorMsg);
      console.error('Error deleting from Firestore:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { addData, updateData, deleteData, loading, error };
};
