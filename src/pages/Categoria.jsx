import React from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { lugares } from "../Data/lugares"; // Asegúrate de que esta ruta sea válida

export default function Categoria() {
  const route = useRoute();
  const navigation = useNavigation();
  const { categoria } = route.params;

  const lugaresFiltrados = lugares.filter(
    (lugar) => lugar.categoria === categoria
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Lugares de {capitalize(categoria)}</Text>

      {lugaresFiltrados.length > 0 ? (
        <View style={styles.grid}>
          {lugaresFiltrados.map((lugar) => (
            <View key={lugar.id} style={styles.card}>
              <Image
                source={{ uri: lugar.imagen }}
                style={styles.image}
                resizeMode="cover"
              />
              <View style={styles.cardContent}>
                <Text style={styles.cardTitle}>{lugar.nombre}</Text>
                <Text style={styles.cardDesc}>{lugar.descripcion}</Text>
              </View>
            </View>
          ))}
        </View>
      ) : (
        <Text style={styles.noResults}>
          No hay lugares disponibles en esta categoría.
        </Text>
      )}

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Home")} // Ajusta "Home" según tu ruta
        >
          <Text style={styles.buttonText}>Volver al Inicio</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6", // gray-100
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1F2937", // gray-800
    textAlign: "center",
    marginBottom: 20,
    textTransform: "capitalize",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    width: "100%",
    backgroundColor: "white",
    borderRadius: 12,
    marginBottom: 20,
    overflow: "hidden",
    elevation: 4,
  },
  image: {
    width: "100%",
    height: 160,
  },
  cardContent: {
    padding: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
  },
  cardDesc: {
    marginTop: 8,
    fontSize: 13,
    color: "#6B7280",
  },
  noResults: {
    textAlign: "center",
    color: "#6B7280",
    marginTop: 20,
  },
  buttonContainer: {
    marginTop: 30,
    alignItems: "center",
  },
  button: {
    backgroundColor: "#EC4899",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 9999,
    elevation: 5,
  },
  buttonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 16,
  },
});
