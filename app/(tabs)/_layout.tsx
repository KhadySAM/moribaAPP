import { MaterialIcons } from '@expo/vector-icons';
import { Tabs, usePathname, useRouter } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import styles from './styles/accueilStyles';

type TabPath = 
  | '/(tabs)/accueil'
  | '/(tabs)/stock' 
  | '/(tabs)/scan'
  | '/(tabs)/inventory'
  | '/(tabs)/profil';

type TabItem = {
  name: string;
  path: TabPath;
  icon: string;
  label: string;
};

export default function TabLayout() {
  const pathname = usePathname();
  const router = useRouter();

  const tabs: TabItem[] = [
    { name: 'accueil', path: '/(tabs)/accueil' as TabPath, icon: 'home', label: 'Accueil' },
    { name: 'stock', path: '/(tabs)/stock' as TabPath, icon: 'account-balance-wallet', label: 'Stock' },
    { name: 'scan', path: '/(tabs)/scan' as TabPath, icon: 'qr-code-scanner', label: 'Scan' },
    { name: 'inventory', path: '/(tabs)/inventory' as TabPath, icon: 'insights', label: 'Inventaire' },
    { name: 'profil', path: '/(tabs)/profil' as TabPath, icon: 'person', label: 'Profile' },
  ];

  const currentPageName = pathname?.split('/').pop() || 'accueil';
  const activeTab = tabs.find(tab => tab.name === currentPageName)?.name || 'accueil';

  return (
    <Tabs screenOptions={{ headerShown: false }} tabBar={() => (
      <CustomTabBar tabs={tabs} activeTab={activeTab} router={router} />
    )}>
      <Tabs.Screen name="accueil" options={{ href: null }} />
      <Tabs.Screen name="stock" options={{ href: null }} />
      <Tabs.Screen name="scan" options={{ href: null }} />
      <Tabs.Screen name="inventory" options={{ href: null }} />
      <Tabs.Screen name="profil" options={{ href: null }} />
    </Tabs>
  );
}

interface CustomTabBarProps {
  tabs: TabItem[];
  activeTab: string;
  router: any;
}

const CustomTabBar: React.FC<CustomTabBarProps> = ({ tabs, activeTab, router }) => {
  return (
    <View style={styles.bottomNav}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab.name}
          style={[styles.navItem, activeTab === tab.name && styles.navItemActive]}
          onPress={() => {
            router.push(tab.path);
          }}
          activeOpacity={0.7}
        >
          <MaterialIcons 
            name={tab.icon as any} 
            size={24} 
            color={activeTab === tab.name ? '#7C4DFF' : 'gray'} 
          />
          <Text style={[
            styles.navText, 
            activeTab === tab.name && styles.navTextActive
          ]}>
            {tab.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};
