import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import styles from '../(tabs)/styles/accueilStyles'; // Ajustez le chemin

type LogoutPopupProps = {
  visible: boolean;
  onClose: () => void;
};

const LogoutPopup = ({ visible, onClose }: LogoutPopupProps) => {
  const router = useRouter();

  const handleLogout = () => {
    router.replace('/login');
    onClose(); // Ferme le popup après navigation
  };

  if (!visible) return null;

  return (
    <View style={styles.logoutPopup}>
      <View style={styles.logoutPopupHeader}>
        <Text style={styles.logoutPopupTitle}>Compte</Text>
        <TouchableOpacity onPress={onClose} activeOpacity={0.7}>
          <Ionicons name="close" size={18} color="#333" />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.logoutPopupButton} onPress={handleLogout} activeOpacity={0.7}>
        <Ionicons name="log-out-outline" size={20} color="#FF4444" />
        <Text style={styles.logoutPopupText}>Déconnexion</Text>
      </TouchableOpacity>
    </View>
  );
};

export default LogoutPopup;
