import React from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";

export default function Entretenimiento({ navigation }) {
  const entretenimiento = [
    {
      name: "Cineplex",
      desc: "Cine moderno con las últimas películas y salas premium.",
      rating: "4.5",
    },
    {
      name: "Teatro Principal",
      desc: "Disfruta de obras de teatro y espectáculos en vivo.",
      rating: "4.7",
    },
    {
      name: "Parque de Diversiones Aventura",
      desc: "Atracciones para toda la familia y mucha diversión.",
      rating: "4.9",
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Entretenimiento</Text>
      <Text style={styles.description}>
        Encuentra diversión para todas las edades: teatros, cines, espectáculos y más.
      </Text>

      <View style={styles.grid}>
        {entretenimiento.map((item, i) => (
          <View key={i} style={styles.card}>
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardDesc}>{item.desc}</Text>
            <Text style={styles.cardRating}>⭐ {item.rating}</Text>
          </View>
        ))}
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Home")} // Cambia según tu navegación
        >
          <Text style={styles.buttonText}>Volver al inicio</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "rgba(253, 224, 71, 0.3)", // Fondo aproximado
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#374151", // gris oscuro
    textAlign: "center",
    marginBottom: 16,
  },
  description: {
    color: "#4B5563",
    textAlign: "center",
    maxWidth: 400,
    alignSelf: "center",
    marginBottom: 24,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    width: "48%", // para dos columnas en pantalla ancha
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  cardTitle: {
    fontWeight: "600",
    fontSize: 16,
  },
  cardDesc: {
    color: "#6B7280",
    fontSize: 12,
    marginTop: 8,
  },
  cardRating: {
    marginTop: 12,
    color: "#F59E0B", // amarillo
    fontWeight: "500",
  },
  buttonContainer: {
    marginTop: 32,
    alignItems: "center",
  },
  button: {
    backgroundColor: "#EC4899", // rosa fuerte
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 9999,
    shadowColor: "#DB2777",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 6,
    elevation: 5,
  },
  buttonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 16,
  },
});
