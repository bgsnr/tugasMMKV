import { useFirestoreWrite } from '@/hooks/useFirestoreWrite';
import React, { useState } from 'react';
import { Alert, StyleSheet, TextInput, View } from 'react-native';
import { Button } from './Button';

interface FormInputData {
  title: string;
  description: string;
  content: string;
}

interface PostFormProps {
  collectionName?: string;
  onSuccess?: () => void;
}

export const PostForm: React.FC<PostFormProps> = ({
  collectionName = 'items',
  onSuccess,
}) => {
  const [formData, setFormData] = useState<FormInputData>({
    title: '',
    description: '',
    content: '',
  });

  const { addData, loading, error } = useFirestoreWrite();

  const handleInputChange = (field: keyof FormInputData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (!formData.title.trim()) {
      Alert.alert('Validation Error', 'Please enter a title');
      return;
    }

    try {
      await addData(collectionName, formData);
      Alert.alert('Success', 'Item posted to Firestore!');
      setFormData({ title: '', description: '', content: '' });
      onSuccess?.();
    } catch (err) {
      Alert.alert('Error', error || 'Failed to post item');
    }
  };

  const handleReset = () => {
    setFormData({ title: '', description: '', content: '' });
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Title (Required)"
        value={formData.title}
        onChangeText={(value) => handleInputChange('title', value)}
        editable={!loading}
      />
      <TextInput
        style={styles.input}
        placeholder="Description"
        value={formData.description}
        onChangeText={(value) => handleInputChange('description', value)}
        editable={!loading}
        multiline
      />
      <TextInput
        style={[styles.input, styles.contentInput]}
        placeholder="Content"
        value={formData.content}
        onChangeText={(value) => handleInputChange('content', value)}
        editable={!loading}
        multiline
      />
      {error && <View style={styles.errorText}>{error}</View>}
      <View style={styles.buttonContainer}>
        <Button
          title="Post to Firestore"
          onPress={handleSubmit}
          loading={loading}
          disabled={loading}
        />
        <Button
          title="Reset"
          onPress={handleReset}
          disabled={loading}
          variant="secondary"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginVertical: 8,
    fontSize: 14,
    color: '#333',
  },
  contentInput: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  errorText: {
    color: '#d32f2f',
    fontSize: 12,
    marginVertical: 8,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
});
