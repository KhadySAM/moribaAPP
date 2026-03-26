import { useColorScheme } from "@/hooks/use-color-scheme";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  TextInput as RNTextInput,
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import styles from "./styles/loginStyles";

export default function LoginScreen() {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); // 👈 État erreur pro
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  const emailRef = useRef<RNTextInput>(null);
  const passwordRef = useRef<RNTextInput>(null);

  const handleLogin = () => {
    setError(""); // Reset erreur

    if (!email || !password) {
      setError("Veuillez remplir tous les champs"); // 👈 Erreur élégante
      return;
    }

    // 👉 Login OK → onglet accueil
    router.replace("/(tabs)/accueil");
  };

  const isDark = colorScheme === "dark";

  return (
    <SafeAreaView style={[isDark ? styles.safeAreaDark : styles.safeArea]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.container}
      >
        <View style={styles.content}>
          {/* Logo Moriba */}
          <View style={styles.headerLogo}>
            <Image
              source={require("@/assets/images/moriba.png")}
              style={styles.logoImage}
              resizeMode="contain"
            />
          </View>

          <Text style={[styles.title, isDark ? styles.titleDark : null]}>
            Gestion de stock
          </Text>

          <Text style={[styles.subtitle, isDark ? styles.subtitleDark : null]}>
            Connectez‑vous à votre espace de gestion de stock
          </Text>

          <View style={[styles.formContainer, isDark ? styles.formContainerDark : null]}>
            {/* Email */}
            <View style={styles.inputContainer}>
              <Text style={[styles.label, isDark ? styles.labelDark : null]}>Email</Text>
              <TextInput
                ref={emailRef}
                placeholder="exemple@email.com"
                placeholderTextColor="#94a3b8"  // 👈 Gris discret
                style={[
                  styles.input,
                  isDark ? styles.inputDark : null,
                  emailFocused ? styles.inputFocused : null,
                ]}
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  if (error) setError(""); // Clear erreur
                }}
                keyboardType="email-address"
                autoCapitalize="none"
                onSubmitEditing={() => passwordRef.current?.focus()}
                onBlur={() => setEmailFocused(false)}
                onFocus={() => setEmailFocused(true)}
              />
            </View>

            {/* Mot de passe */}
            <View style={styles.inputContainer}>
              <Text style={[styles.label, isDark ? styles.labelDark : null]}>Mot de passe</Text>
              <TextInput
                ref={passwordRef}
                placeholder="••••••••"
                placeholderTextColor="#94a3b8"  // 👈 Gris discret
                secureTextEntry
                style={[
                  styles.input,
                  isDark ? styles.inputDark : null,
                  passwordFocused ? styles.inputFocused : null,
                ]}
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  if (error) setError(""); // Clear erreur
                }}
                onSubmitEditing={handleLogin}
                onBlur={() => setPasswordFocused(false)}
                onFocus={() => setPasswordFocused(true)}
              />
            </View>

            {error ? (
              <View style={[styles.errorContainer, isDark ? styles.errorContainerDark : null]}>
                <Text style={[styles.errorText, isDark ? styles.errorTextDark : null]}>
                  {error}
                </Text>
              </View>
            ) : null}

            {/* Bouton */}
            <TouchableOpacity style={styles.button} onPress={handleLogin}>
              <Text style={styles.buttonText}>Se connecter</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
