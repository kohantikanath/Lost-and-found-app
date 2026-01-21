import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Image, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { createItem, uploadImage } from '../services/api';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ReportScreen = () => {
  // REMOVED useNavigation for debugging
  console.log("Rendering ReportScreen - V3 (Hook disabled)");

  const [type, setType] = useState<'found' | 'lost'>('found');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.5,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleSubmit = async () => {
    if (!title || !category || !location || (type === 'found' && !imageUri)) {
        Alert.alert('Missing Fields', 'Please fill in all required fields. Image is mandatory for found items.');
        return;
    }

    setLoading(true);
    try {
        let uploadedImageUrl = '';
        if (imageUri) {
            uploadedImageUrl = await uploadImage(imageUri);
        }

        const newItem = {
            title,
            category,
            type,
            location,
            description,
            contactInfo,
            imageUrl: uploadedImageUrl,
            date: new Date(),
        };

        const createdItem = await createItem(newItem);
        
        const myItemsJson = await AsyncStorage.getItem('myItems');
        const myItems = myItemsJson ? JSON.parse(myItemsJson) : [];
        myItems.push(createdItem._id);
        await AsyncStorage.setItem('myItems', JSON.stringify(myItems));

        Alert.alert('Success', 'Item reported successfully!', [
            { text: 'OK', onPress: () => {
                resetForm();
                // navigation.navigate('Home'); // Disabled
            }}
        ]);

    } catch (error) {
        console.error(error);
        Alert.alert('Error', 'Failed to report item. Please try again.');
    } finally {
        setLoading(false);
    }
  };

  const resetForm = () => {
      setTitle('');
      setCategory('');
      setLocation('');
      setDescription('');
      setContactInfo('');
      setImageUri(null);
      setType('found');
  };

  // Using only standard style prop, NO className for this test
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
      <ScrollView style={{ padding: 16 }} contentContainerStyle={{ paddingBottom: 100 }}>
        <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#111827', marginBottom: 24 }}>Report an Item</Text>

        <View style={{ flexDirection: 'row', backgroundColor: '#f3f4f6', padding: 4, borderRadius: 8, marginBottom: 24 }}>
            <TouchableOpacity 
                style={{ flex: 1, paddingVertical: 12, borderRadius: 6, backgroundColor: type === 'found' ? 'white' : 'transparent' }}
                onPress={() => setType('found')}
            >
                <Text style={{ textAlign: 'center', fontWeight: 'bold', color: type === 'found' ? '#2563eb' : '#6b7280' }}>I FOUND AN ITEM</Text>
            </TouchableOpacity>
            <TouchableOpacity 
                style={{ flex: 1, paddingVertical: 12, borderRadius: 6, backgroundColor: type === 'lost' ? 'white' : 'transparent' }}
                onPress={() => setType('lost')}
            >
                <Text style={{ textAlign: 'center', fontWeight: 'bold', color: type === 'lost' ? '#dc2626' : '#6b7280' }}>I LOST AN ITEM</Text>
            </TouchableOpacity>
        </View>

        <View style={{ gap: 16 }}>
            <View>
                <Text style={{ color: '#374151', fontWeight: '500', marginBottom: 4 }}>Item Name *</Text>
                <TextInput 
                    style={{ backgroundColor: '#f9fafb', borderColor: '#e5e7eb', borderWidth: 1, borderRadius: 8, paddingHorizontal: 16, paddingVertical: 12 }}
                    placeholder="e.g. Blue Wallet"
                    value={title}
                    onChangeText={setTitle}
                />
            </View>

            <View>
                <Text style={{ color: '#374151', fontWeight: '500', marginBottom: 4 }}>Category *</Text>
                <TextInput 
                    style={{ backgroundColor: '#f9fafb', borderColor: '#e5e7eb', borderWidth: 1, borderRadius: 8, paddingHorizontal: 16, paddingVertical: 12 }}
                    placeholder="e.g. Electronics, ID Card"
                    value={category}
                    onChangeText={setCategory}
                />
            </View>

            <View>
                <Text style={{ color: '#374151', fontWeight: '500', marginBottom: 4 }}>Location *</Text>
                <TextInput 
                    style={{ backgroundColor: '#f9fafb', borderColor: '#e5e7eb', borderWidth: 1, borderRadius: 8, paddingHorizontal: 16, paddingVertical: 12 }}
                    placeholder={type === 'found' ? "Where did you find it?" : "Where did you lose it?"}
                    value={location}
                    onChangeText={setLocation}
                />
            </View>

            <View>
                <Text style={{ color: '#374151', fontWeight: '500', marginBottom: 4 }}>Date</Text>
                <View style={{ backgroundColor: '#f3f4f6', borderRadius: 8, paddingHorizontal: 16, paddingVertical: 12 }}>
                    <Text style={{ color: '#6b7280' }}>{new Date().toLocaleDateString()} (Today)</Text>
                </View>
            </View>

            <View>
                <Text style={{ color: '#374151', fontWeight: '500', marginBottom: 4 }}>Description</Text>
                <TextInput 
                    style={{ backgroundColor: '#f9fafb', borderColor: '#e5e7eb', borderWidth: 1, borderRadius: 8, paddingHorizontal: 16, paddingVertical: 12, height: 96 }}
                    placeholder="Provide more details..."
                    multiline
                    textAlignVertical="top"
                    value={description}
                    onChangeText={setDescription}
                />
            </View>
            
             <View>
                <Text style={{ color: '#374151', fontWeight: '500', marginBottom: 4 }}>Contact Info (Optional)</Text>
                <TextInput 
                    style={{ backgroundColor: '#f9fafb', borderColor: '#e5e7eb', borderWidth: 1, borderRadius: 8, paddingHorizontal: 16, paddingVertical: 12 }}
                    placeholder="Phone or Email"
                    value={contactInfo}
                    onChangeText={setContactInfo}
                />
            </View>

            <View>
                <Text style={{ color: '#374151', fontWeight: '500', marginBottom: 8 }}>Image {type === 'found' && '*'}</Text>
                <TouchableOpacity onPress={pickImage} style={{ borderStyle: 'dotted', borderWidth: 2, borderColor: '#d1d5db', borderRadius: 8, height: 160, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f9fafb' }}>
                    {imageUri ? (
                        <Image source={{ uri: imageUri }} style={{ width: '100%', height: '100%', borderRadius: 8 }} resizeMode="cover" />
                    ) : (
                        <View style={{ alignItems: 'center' }}>
                            <Text style={{ color: '#9ca3af', fontSize: 18 }}>+</Text>
                            <Text style={{ color: '#9ca3af' }}>Tap to upload image</Text>
                        </View>
                    )}
                </TouchableOpacity>
            </View>
        </View>

        <TouchableOpacity 
            style={{ marginTop: 32, paddingVertical: 16, borderRadius: 8, backgroundColor: loading ? '#9ca3af' : '#2563eb' }}
            onPress={handleSubmit}
            disabled={loading}
        >
            {loading ? (
                <ActivityIndicator color="white" />
            ) : (
                <Text style={{ color: 'white', textAlign: 'center', fontWeight: 'bold', fontSize: 18 }}>Submit Report</Text>
            )}
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
};

export default ReportScreen;
