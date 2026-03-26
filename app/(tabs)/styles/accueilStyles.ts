import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    backgroundColor: '#f5f5f5',
  },

  // Profil
  profileSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#7C4DFF',
    padding: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1, // Prend tout l'espace
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  profileText: {
    marginLeft: 10,
  },


  // Solde
  balanceSection: {
    backgroundColor: 'white',
    padding: 20,
    margin: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginTop: -15,
    alignItems: 'center',
  },
  balanceAmount: {
    color: 'black',
    fontSize: 24,
    fontWeight: 'bold',
  },

  // 👇 4 CARTES COLORÉES
  cardsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginVertical: 16,
    gap: 12,
  },
  statCard: {
    width: '48%',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  // Couleurs des cartes
  cardGreen: {
    backgroundColor: '#10B981',
  },
  cardBlue: {
    backgroundColor: '#3B82F6',
  },
  cardOrange: {
    backgroundColor: '#F59E0B',
  },
  cardPurple: {
    backgroundColor: '#8B5CF6',
  },
  cardTitle: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 8,
    marginBottom: 4,
  },
  cardNumber: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },

  // Alerte
  promoSection: {
    padding: 20,
  },
  promoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  promoContent: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#7C4DFF',
    padding: 15,
    borderRadius: 10,
    justifyContent: 'space-between',
  },
  promoImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
     display: 'none'
  },
  promoText: {
    marginLeft: 10,
    flex: 1,
  },
  promoSubtitle: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  promoDescription: {
    color: 'white',
    fontSize: 12,
  },
  seeAllButton: {
    backgroundColor: 'white',
    padding: 8,
    borderRadius: 5,
  },
  seeAllText: {
    color: '#7C4DFF',
    fontSize: 12,
  },

  alertRow: {
  flexDirection: 'row',
  alignItems: 'center',
  marginBottom: 4,
},

alertContainer: {
  flexDirection: 'row',
  alignItems: 'flex-start',
  flex: 1, // 👈 Prend tout l'espace à gauche
},


profileLeft: {
  flex: 1, // 👈 Prend espace à gauche
},
nameRow: {
  flexDirection: 'row',
  alignItems: 'center',
},
profileName: {
  color: 'white',
  fontSize: 16,
  fontWeight: 'bold',
  marginLeft: 12, // 👈 Espace après icône
},
profileEmail: {
  color: 'rgba(255,255,255,0.8)',
  fontSize: 12,
  marginLeft: 12, // 👈 Aligné sous nom
},

// Styles pour le modal de déconnexion
modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
},
logoutModal: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    minWidth: 200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
},
logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
},
logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FF4444',
    marginLeft: 12,
},

// Styles pour le popup déconnexion
logoutPopup: {
    position: 'absolute',
    top: 40,  // Ajuste selon ta navbar
    left: 16, // Position à côté de l'icône profil
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 999,
    minWidth: 150,
},
logoutPopupHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
    paddingBottom: 4,
},
logoutPopupTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
},
logoutPopupButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 4,
    borderRadius: 6,
},
logoutPopupText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '500',
    color: '#FF4444',
},

// Styles pour le popup Profile
profilePopup: {
  position: 'absolute',
  bottom: 90,  // Au-dessus de la nav bar
  right: 20,   // À droite, près de l'onglet profile
  zIndex: 1000,
  elevation: 10,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.25,
  shadowRadius: 8,
},
profilePopupContent: {
  backgroundColor: 'white',
  borderRadius: 16,
  padding: 20,
  minWidth: 220,
  alignItems: 'center',
},
profilePopupHeader: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  width: '100%',
  marginBottom: 15,
},
profilePopupTitle: {
  fontSize: 18,
  fontWeight: '600',
  color: '#333',
},
profileInfoCard: {
  alignItems: 'center',
  marginBottom: 20,
  padding: 15,
  backgroundColor: '#F8F9FF',
  borderRadius: 12,
  borderWidth: 1,
  borderColor: '#E1E8FF',
},
profileNamePopup: {
  fontSize: 18,
  fontWeight: '700',
  color: '#1A1A1A',
  marginTop: 10,
  marginBottom: 5,
},
profileEmailPopup: {
  fontSize: 14,
  color: '#666',
  marginBottom: 5,
},
profileEditButton: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: '#7C4DFF',
  paddingHorizontal: 16,
  paddingVertical: 12,
  borderRadius: 10,
  minWidth: 160,
},
profileEditText: {
  color: 'white',
  fontSize: 14,
  fontWeight: '600',
  marginLeft: 8,
},

// Styles pour navbar fixe + active
bottomNav: {
  position: 'absolute',
  bottom: 0,
  left: 0,
  right: 0,
  backgroundColor: 'white',
  flexDirection: 'row',
  paddingTop: 6,
  paddingBottom: 25,
  borderTopLeftRadius: 16,
  borderTopRightRadius: 16,
  elevation: 6,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: -1 },
  shadowOpacity: 0.08,
  shadowRadius: 6,
},
navItem: {
  flex: 1,
  alignItems: 'center',
  paddingVertical: 4,
  paddingHorizontal: 8,
  marginHorizontal: 1,
},
navText: {
  fontSize: 8,
  marginTop: 0,
  color: 'gray',
},


navItemActive: {
  backgroundColor: '#F0EFFF',
  borderRadius: 12,
  transform: [{ scale: 1.05 }],
},
navTextActive: {
  color: '#7C4DFF',
  fontWeight: '700',
},


// Style card texte (pas bouton)
profileCardInfo: {
  backgroundColor: '#7C4DFF',     // ✅ Violet
  paddingHorizontal: 16,
  paddingVertical: 12,
  borderRadius: 12,
  marginTop: 8,
  alignItems: 'center',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.15,
  shadowRadius: 3,
  elevation: 3,
},
profileCardText: {
  fontSize: 16,          // ✅ Plus grand
  fontWeight: '700',     // ✅ Gras
  color: 'white',        // ✅ Blanc
},


moribaLogo: {
  width: 28,
  height: 28,
},


  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#7C4DFF',
    padding: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  notificationIcon: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 20,
    padding: 8,
  },
  searchSection: {
    padding: 20,
    marginTop: -10,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchPlaceholder: {
    color: 'gray',
  },
  stocksHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  stocksHeaderTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  
  stocksList: {
    paddingHorizontal: 20,
  },
  stockItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  stockInfo: {
    flex: 1,
  },
  stockName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  stockSymbol: {
    fontSize: 14,
    color: 'gray',
    marginTop: 2,
  },
  stockPriceInfo: {
    alignItems: 'flex-end',
  },
  stockPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  stockChangeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stockChangePositive: {
    color: 'green',
    fontSize: 14,
    marginRight: 5,
  },
  stockChangeNegative: {
    color: 'red',
    fontSize: 14,
    marginRight: 5,
  },

  alertsContainer: {
  flexDirection: 'column', 
  gap: 10,                  // espace entre alertes
},

alertCard: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: '#7C4DFF',
  padding: 15,
  borderRadius: 10,
  marginBottom: 10,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 4,
},

});


