import { StyleSheet } from "react-native";

// app/index.tsx
import { Redirect } from "expo-router";

export default function Index() {
  return <Redirect href="/login" />;
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#f8fafc" },
  title: { fontSize: 24, fontWeight: "700", color: "#0f172a" },
});