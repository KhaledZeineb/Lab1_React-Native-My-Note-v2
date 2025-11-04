import { useEffect } from "react";
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import LogoutButton from "../components/LogoutButton";
import { useAuth } from "../contexts/AuthContext";

const HomeScreen = ({ navigation }) => {
  const { user, isAuthenticated, loading } = useAuth();

  // 🔒 Redirige vers l'écran d'auth si l'utilisateur n'est pas connecté
  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigation.replace("Auth");
    }
  }, [isAuthenticated, loading, navigation]);

  // 🔘 Ajoute le bouton Logout dans le header
  useEffect(() => {
    navigation.setOptions({
      headerRight: () => <LogoutButton navigation={navigation} />,
      title: "Notes App",
      headerStyle: { backgroundColor: "#3498db" },
      headerTintColor: "#fff",
      headerTitleStyle: { fontWeight: "bold" },
    });
  }, [navigation]);

  // ⏳ Pendant le chargement
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#3498db" />
        <Text style={{ marginTop: 10, color: "#555" }}>Loading...</Text>
      </View>
    );
  }

  // 🌟 Page principale
  return (
    <View style={styles.container}>
      <Text style={styles.welcomeText}>
        Welcome back, {user?.name ? user.name : "dear user"} 👋
      </Text>
      <Text style={styles.subtitle}>
        Keep your ideas, lists, and reminders organized in one place.
      </Text>

      <TouchableOpacity
        style={styles.notesButton}
        onPress={() => navigation.navigate("Notes")}
      >
        <Text style={styles.buttonText}>Go to Notes</Text>
      </TouchableOpacity>
    </View>
  );
};

export default HomeScreen;

// 💅 Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    padding: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  welcomeText: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: 10,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#7f8c8d",
    marginBottom: 40,
    textAlign: "center",
    paddingHorizontal: 10,
  },
  notesButton: {
    backgroundColor: "#3498db",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 10,
    elevation: 3,
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
});
