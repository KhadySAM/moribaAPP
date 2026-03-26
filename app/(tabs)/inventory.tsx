import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import styles from '../(tabs)/styles/iventoryStyles';
import Header from '../components/Header'; //  Header réutilisable
import LogoutPopup from '../components/LogoutPopup'; // Nouveau import



const InventoryScreen = () => {
  const [showLogoutPopup, setShowLogoutPopup] = useState(false);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f8f9fa' }}>
        
        {/* Header réutilisable */}
      <Header
        userName="Vannesa Angelina"
        userEmail="vannesaolivaras@gmail.com"
        onProfilePress={() => setShowLogoutPopup(true)}
      />

      <LogoutPopup 
          visible={showLogoutPopup}
          onClose={() => setShowLogoutPopup(false)}
        />


      {/* Contenu de la page */}
      <View style={styles.content}>
        <Text style={styles.title}>Page Inventory</Text>
        <Text style={styles.subtitle}>Gestion des stocks ici</Text>
      </View>
    </SafeAreaView>
  );
};

export default InventoryScreen;