import { Dimensions, StyleSheet } from "react-native";

const { width } = Dimensions.get("window");

export default StyleSheet.create({
  // 🌐 Fond global
  safeArea: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },

  // 🌙 Mode sombre
  safeAreaDark: {
    flex: 1,
    backgroundColor: "#0f172a",
  },

  // 📦 Contenu
  container: {
    flex: 1,
  },

  content: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 40,
  },

  // 🎭 Logo Moriba
  headerLogo: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },

  logoImage: {
    width: 140,
    height: 140,
    resizeMode: "contain",
  },

  // 🔹 Titres
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#0f172a",
    textAlign: "center",
    marginBottom: 8,
  },

  titleDark: {
    color: "#f1f5f9",
  },

  subtitle: {
    fontSize: 15,
    color: "#64748b",
    textAlign: "center",
    marginBottom: 32,
  },

  subtitleDark: {
    color: "#cbd5e1",
  },

  // 🅾️ Formulaire
  formContainer: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 4,
  },

  formContainerDark: {
    backgroundColor: "#1e293b",
  },

  // 📥 Champs
  inputContainer: {
    marginBottom: 16,
  },

  label: {
    fontSize: 14,
    color: "#64748b",
    marginBottom: 6,
    fontWeight: "500",
  },

  labelDark: {
    color: "#94a3b8",
  },

  input: {
    borderWidth: 1.5,
    borderColor: "#e2e8f0",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: "#0f172a",
  },

  inputDark: {
    borderColor: "#334155",
    color: "#f1f5f9",
    backgroundColor: "#1e293b",
  },

  inputFocused: {
    borderColor: "#059669",
  },

  // ❌ Erreur pro
  errorContainer: {
    backgroundColor: "#fef2f2",
    borderRadius: 8,
    padding: 12,
    marginTop: 8,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#ef4444",
  },

  errorContainerDark: {
    backgroundColor: "#451a03",
  },

  errorText: {
    color: "#dc2626",
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
  },

  errorTextDark: {
    color: "#f87171",
  },

  // 🔘 Bouton
  button: {
    backgroundColor: "#059669",
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 12,
  },

  buttonDisabled: {
    backgroundColor: "#94a3b8",
  },

  buttonText: {
    color: "#f8fafc",
    fontSize: 16,
    fontWeight: "600",
  },
});
