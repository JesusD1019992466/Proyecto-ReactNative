import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import Icon from "react-native-vector-icons/FontAwesome";

const Dashboard = () => {
  const navigation = useNavigation();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loadUser = async () => {
      const userData = await AsyncStorage.getItem("user");
      if (userData) setUser(JSON.parse(userData));
    };
    loadUser();
  }, []);

  const handleLogout = async () => {
    await AsyncStorage.removeItem("user");
    await AsyncStorage.removeItem("token");
    navigation.replace("Login"); // Asegúrate que la ruta se llame así
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.welcome}>¡Bienvenido 🎉!</Text>
        {user ? (
          <>
            <Text style={styles.username}>
              Hola <Text style={styles.bold}>{user.nombre_usuario}</Text> 👋
            </Text>
            <Text style={styles.email}>{user.correo_usuario}</Text>
          </>
        ) : (
          <Text style={styles.email}>No hay usuario logueado.</Text>
        )}

        <View style={styles.buttonGroup}>
          {/* Botón: Ingresar Lugares */}
          <TouchableOpacity
            style={[styles.button, styles.green]}
            onPress={() => navigation.navigate("LugaresForm")}
          >
            <Icon name="plus" size={18} color="#fff" />
            <Text style={styles.buttonText}>Ingresar Lugares</Text>
          </TouchableOpacity>

          {/* Botón: Mi Perfil */}
          <TouchableOpacity
            style={[styles.button, styles.blue]}
            onPress={() => navigation.navigate("Profile")}
          >
            <Icon name="user" size={18} color="#fff" />
            <Text style={styles.buttonText}>Mi Perfil</Text>
          </TouchableOpacity>

          {/* Botón: Cerrar Sesión */}
          <TouchableOpacity
            style={[styles.button, styles.pink]}
            onPress={handleLogout}
          >
            <Icon name="sign-out" size={18} color="#fff" />
            <Text style={styles.buttonText}>Cerrar Sesión</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default Dashboard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FDE2E4", // Similar al bg-gradient en colores pastel
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  card: {
    backgroundColor: "white",
    borderRadius: 30,
    padding: 24,
    width: "100%",
    maxWidth: 400,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 20,
    elevation: 8,
    alignItems: "center",
  },
  welcome: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#EC4899",
    marginBottom: 12,
  },
  username: {
    fontSize: 18,
    color: "#374151",
  },
  bold: {
    fontWeight: "600",
  },
  email: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 4,
    marginBottom: 20,
  },
  buttonGroup: {
    width: "100%",
    marginTop: 16,
    gap: 12,
  },
  button: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    borderRadius: 16,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  green: {
    backgroundColor: "#34D399",
  },
  blue: {
    backgroundColor: "#60A5FA",
  },
  pink: {
    backgroundColor: "#F472B6",
  },
});
