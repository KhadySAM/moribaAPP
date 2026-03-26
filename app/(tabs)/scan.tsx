import { MaterialIcons } from '@expo/vector-icons';
import { BarCodeScanner } from 'expo-barcode-scanner';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import LogoutPopup from '../components/LogoutPopup';
import scanStyles from './styles/scanStyles';

const ScanScreen = () => {
  const [showLogoutPopup, setShowLogoutPopup] = useState(false);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [scanned, setScanned] = useState(false);

  // Demande de permission caméra une seule fois
  const requestCameraPermission = async () => {
    const { status } = await BarCodeScanner.requestPermissionsAsync();
    setHasPermission(status === 'granted');
    if (status === 'granted') setCameraActive(true);
  };

  const handleBarCodeScanned = ({ data }: { data: string }) => {
    setScanned(true);
    alert(`Code scanné: ${data}`);
    setCameraActive(false); // Fermer la caméra après scan
    setScanned(false);
  };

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


      <View style={scanStyles.scanContainer}>
        {!cameraActive ? (
          // Zone de scan avant activation caméra
          <View style={scanStyles.scanFrame}>
            <MaterialIcons name="qr-code" size={120} color="#050506" />
            <Text style={scanStyles.scanInstruction}>
              Positionnez le code QR dans le cadre
            </Text>

            <TouchableOpacity
              style={scanStyles.primaryButton}
              onPress={requestCameraPermission} // active caméra au clic
            >
              <MaterialIcons name="camera-alt" size={28} color="white" />
              <Text style={scanStyles.primaryButtonText}>Scanner</Text>
            </TouchableOpacity>
          </View>
        ) : (
          // Caméra active
          <View style={StyleSheet.absoluteFill}>
            <BarCodeScanner
              onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
              style={StyleSheet.absoluteFill}
            />
            <Text style={scanStyles.scanInstructionCamera}>
              Positionnez le QR Code devant la caméra
            </Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

export default ScanScreen;