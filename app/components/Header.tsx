import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import styles from '../(tabs)/styles/accueilStyles';

type HeaderProps = {
  userName: string;
  userEmail: string;
  onProfilePress?: () => void;
};

const Header = ({ userName, userEmail, onProfilePress }: HeaderProps) => {
  return (
    <View style={styles.profileSection}>
      <View style={styles.profileInfo}>
        <TouchableOpacity
          style={styles.profileText}
          onPress={onProfilePress}
          activeOpacity={0.8}
        >
          <View style={styles.nameRow}>
            <Ionicons name="person-circle-outline" size={24} color="white" />
            <Text style={styles.profileName}>{userName}</Text>
          </View>
          <Text style={styles.profileEmail}>{userEmail}</Text>
        </TouchableOpacity>
      </View>

      <View>
        <Image
          source={require('../../assets/images/moriba.png')}
          style={styles.moribaLogo}
          resizeMode="contain"
        />
      </View>
    </View>
  );
};

export default Header;