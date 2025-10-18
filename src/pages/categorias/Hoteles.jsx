import React from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";

export default function Hoteles({ navigation }) {
  const hoteles = [
    {
      name: "Resort Playa Paraíso",
      desc: "Lujo y comodidad frente al mar, ideal para vacaciones en familia.",
      rating: "5.0",
    },
    {
      name: "Hotel Urbano",
      desc: "Excelente ubicación en el centro de la ciudad, perfecto para negocios.",
      rating: "4.7",
    },
    {
      name: "Eco Lodge",
      desc: "Una experiencia única en contacto con la naturaleza.",
      rating: "4.8",
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Hoteles</Text>
      <Text style={styles.description}>
        Encuentra el alojamiento perfecto para tu próxima aventura.
      </Text>

      <View style={styles.grid}>
        {hoteles.map((item, i) => (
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
          onPress={() => navigation.navigate("Home")} // Ajusta según tu stack de navegación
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
    backgroundColor: "rgba(253, 224, 71, 0.3)", // simulación fondo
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
    width: "48%",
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
    color: "#F59E0B",
    fontWeight: "500",
  },
  buttonContainer: {
    marginTop: 32,
    alignItems: "center",
  },
  button: {
    backgroundColor: "#EC4899",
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
