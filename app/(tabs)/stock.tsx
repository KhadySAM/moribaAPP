import { MaterialIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { FlatList, Text, TextInput, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Header from '../components/Header';
import LogoutPopup from '../components/LogoutPopup'; // Nouveau import
import styles from './styles/stockStyles';

interface Stock {
  id: string;
  name: string;
  symbol: string;
  price: string;
  change: string;
  changePercent: string;
}

const stocksData: Stock[] = [
  { id: '1', name: 'Thé au Gingembre', symbol: 'GING-TEA', price: '4.50', change: '+0.40', changePercent: '+9%' },
  { id: '2', name: 'Thé Bissap (Hibiscus)', symbol: 'BISSAP', price: '4.20', change: '+0.30', changePercent: '+7%' },
  { id: '3', name: 'Tisane Citronnelle', symbol: 'CITRO', price: '3.90', change: '-0.20', changePercent: '-5%' },
  { id: '4', name: 'Tisane Kinkeliba', symbol: 'KINK', price: '4.10', change: '+0.25', changePercent: '+6%' },
  { id: '5', name: 'Boisson Bissap Nature', symbol: 'BISS-DRK', price: '2.50', change: '+0.15', changePercent: '+6%' },
  { id: '6', name: 'Boisson Gingembre', symbol: 'GING-DRK', price: '2.80', change: '-0.10', changePercent: '-3%' },
  { id: '7', name: 'Infusion Baobab', symbol: 'BAO', price: '4.60', change: '+0.35', changePercent: '+8%' },
  { id: '8', name: 'Épices Sucrées Cannelle', symbol: 'CANNEL', price: '3.50', change: '+0.20', changePercent: '+5%' },
  { id: '9', name: 'Épices Sucrées Vanille', symbol: 'VANIL', price: '5.20', change: '+0.50', changePercent: '+10%' },
  { id: '10', name: 'Mix Épices Dessert', symbol: 'DESSERT', price: '4.80', change: '-0.30', changePercent: '-6%' }
];

const NAVBAR_HEIGHT = 70;

const StockPage = () => {
  const [search, setSearch] = useState('');
  const [showLogoutPopup, setShowLogoutPopup] = useState(false);
  const insets = useSafeAreaInsets();

  const filteredData = stocksData.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.symbol.toLowerCase().includes(search.toLowerCase())
  );

  const renderStockItem = ({ item }: { item: Stock }) => (
    <View style={styles.stockItem}>
      <View style={styles.stockInfo}>
        <Text style={styles.stockName}>{item.name}</Text>
        <Text style={styles.stockSymbol}>{item.symbol}</Text>
      </View>
      <View style={styles.stockPriceInfo}>
        <Text style={styles.stockPrice}>${item.price}</Text>
        <View style={styles.stockChangeContainer}>
          <Text style={item.change.includes('-') ? styles.stockChangeNegative : styles.stockChangePositive}>
            {item.change} ({item.changePercent})
          </Text>
          <MaterialIcons
            name={item.change.includes('-') ? 'trending-down' : 'trending-up'}
            size={16}
            color={item.change.includes('-') ? 'red' : 'green'}
          />
        </View>
      </View>
    </View>
  );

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


      {/* Search */}
      <View style={styles.searchSection}>
        <View style={styles.searchBar}>
          <MaterialIcons name="search" size={20} color="gray" style={styles.searchIcon} />
          <TextInput
            placeholder="Recherche"
            value={search}
            onChangeText={setSearch}
            style={{ flex: 1 }}
          />
        </View>
      </View>

      {/* Header liste */}
      <View style={styles.stocksHeader}>
        <Text style={styles.stocksHeaderTitle}>Mes Stocks</Text>
      </View>

      {/* Liste */}
      <FlatList
        data={filteredData}
        renderItem={renderStockItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + NAVBAR_HEIGHT + 16 }}
        style={styles.stocksList}
      />
    </SafeAreaView>
  );
};

export default StockPage;