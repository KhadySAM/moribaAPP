import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import Header from '../components/Header';
import styles from "./styles/accueilStyles";

import { SafeAreaView } from 'react-native-safe-area-context';
import LogoutPopup from '../components/LogoutPopup'; // Nouveau import

const BankingAppUI = () => {
  const [showLogoutPopup, setShowLogoutPopup] = useState(false);
  const [showProfilePopup, setShowProfilePopup] = useState(false);
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('accueil');

  const handleLogout = () => {
    Alert.alert(
      'Déconnexion',
      'Voulez-vous vraiment vous déconnecter ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Déconnexion',
          style: 'destructive',
          onPress: () => {
            console.log('Utilisateur déconnecté');
            router.replace('/login');
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f8f9fa' }}>
          <View style={styles.container}>
      {/* POPUP DÉCONNEXION */}
      <LogoutPopup 
          visible={showLogoutPopup}
          onClose={() => setShowLogoutPopup(false)}
      />


      {/* HEADER FIXE */}
      <Header
        userName="Vannesa Angelina"
        userEmail="vannesaolivaras@gmail.com"
        onProfilePress={() => setShowLogoutPopup(true)}
      />
      {/* Solde */}
        <View style={styles.balanceSection}>
          <Text style={styles.balanceAmount}>Gestion de Stock</Text>
        </View>


      {/* SCROLLABLE: 4 Cartes + Alertes */}
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 60 }}>
        {/* 4 CARTES COLORÉES */}
        <View style={styles.cardsContainer}>
          <TouchableOpacity style={[styles.statCard, styles.cardGreen]}>
            <MaterialIcons name="inventory" size={32} color="white" />
            <Text style={styles.cardTitle}>Total Produits</Text>
            <Text style={styles.cardNumber}>1 234</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.statCard, styles.cardBlue]}>
            <MaterialIcons name="warning" size={32} color="white" />
            <Text style={styles.cardTitle}>Alertes</Text>
            <Text style={styles.cardNumber}>12</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.statCard, styles.cardOrange]}>
            <Text style={styles.cardNumber}>156</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.statCard, styles.cardPurple]}>
            <MaterialIcons name="trending-up" size={32} color="white" />
            <Text style={styles.cardTitle}>Ventes</Text>
            <Text style={styles.cardNumber}>€8.5K</Text>
          </TouchableOpacity>
        </View>

        {/* Alertes verticales */}
        <View style={styles.promoSection}>
          <Text style={styles.promoTitle}>Alertes</Text>

          <View style={styles.alertsContainer}>
            {/* Alerte 1 */}
            <View style={styles.alertCard}>
              <MaterialIcons name="warning" size={24} color="#fff" />
              <View style={styles.promoText}>
                <Text style={styles.promoSubtitle}>Titre d'alerte 1</Text>
                <Text style={styles.promoDescription}>Description de l'alerte 1</Text>
              </View>
            </View>

            {/* Alerte 2 */}
            <View style={styles.alertCard}>
              <MaterialIcons name="warning" size={24} color="#fff" />
              <View style={styles.promoText}>
                <Text style={styles.promoSubtitle}>Titre d'alerte 2</Text>
                <Text style={styles.promoDescription}>Description de l'alerte 2</Text>
              </View>
            </View>

            {/* Alerte 3 */}
            <View style={styles.alertCard}>
              <MaterialIcons name="warning" size={24} color="#fff" />
              <View style={styles.promoText}>
                <Text style={styles.promoSubtitle}>Titre d'alerte 3</Text>
                <Text style={styles.promoDescription}>Description de l'alerte 3</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* POPUP PROFILE 
      {showProfilePopup && (
        <View style={styles.profilePopup}>
          <View style={styles.profilePopupContent}>
            <View style={styles.profilePopupHeader}>
              <Text style={styles.profilePopupTitle}>Mon Profil</Text>
              <TouchableOpacity 
                onPress={() => setShowProfilePopup(false)} 
                activeOpacity={0.7}
              >
                <Ionicons name="close" size={20} color="#666" />
              </TouchableOpacity>
            </View>
            
            <View style={styles.profileInfoCard}>
              <Ionicons name="person-circle-outline" size={50} color="#7C4DFF" />
              <Text style={styles.profileNamePopup}>Vannesa Angelina</Text>
              <Text style={styles.profileEmailPopup}>vannesaolivaras@gmail.com</Text>
            </View>
          </View>
        </View>
      )}

      */}
      
    </View>
    </SafeAreaView>
  );
};

export default BankingAppUI;