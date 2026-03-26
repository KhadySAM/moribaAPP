import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import React, { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import styles from './styles/accueilStyles';

export default function Profile() {
  const router = useRouter();

  const handleLogout = () => {
    router.replace('/login');
    // Ferme le popup après navigation
  };
   const [showLogoutPopup, setShowLogoutPopup] = useState(false);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f8f9fa' }}>
      <View style={styles.container}>
        {/* Header */}
        <Header
        userName="Vannesa Angelina"
        userEmail="vannesaolivaras@gmail.com"
        onProfilePress={() => setShowLogoutPopup(true)}
      />

        <ScrollView contentContainerStyle={{ padding: 30, flexGrow: 1 }}>
          {/* Infos profil */}
          <View style={{
            padding: 40, 
            alignItems: 'center',
            backgroundColor: '#F8F9FF',
            borderRadius: 20,
            marginBottom: 30
          }}>
            <Ionicons name="person-circle-outline" size={100} color="#7C4DFF" />
            <Text style={{
              fontSize: 24,
              fontWeight: 'bold',
              color: '#1A1A1A',
              marginTop: 15
            }}>Vannesa Angelina</Text>
            <Text style={{
              fontSize: 16,
              color: '#666',
              marginTop: 5
            }}>vannesaolivaras@gmail.com</Text>
            <View style={{
              backgroundColor: '#7C4DFF',
              paddingHorizontal: 20,
              paddingVertical: 10,
              borderRadius: 20,
              marginTop: 20
            }}>
              <Text style={{
                color: 'white',
                fontSize: 16,
                fontWeight: '600'
              }}>Vendeur</Text>
            </View>
          </View>

          {/* Bouton Déconnexion DIRECT */}
          <TouchableOpacity 
            style={{ 
              backgroundColor: '#FF4444',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              paddingVertical: 18,
              borderRadius: 16,
              marginTop: 20
            }} 
            onPress={handleLogout}
            activeOpacity={0.8}
          >
            <Ionicons name="log-out-outline" size={26} color="white" />
            <Text style={{ 
              color: 'white', 
              fontSize: 18,
              fontWeight: '700',
              marginLeft: 12 
            }}>Déconnexion</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
