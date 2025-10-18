import React from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";

export default function Restaurantes({ navigation }) {
  const restaurantes = [
    {
      name: "La Pizzería Nonna Italiana",
      desc: "Auténtica pizza artesanal con ingredientes frescos y de calidad.",
      rating: "4.8",
    },
    {
      name: "Sushi House",
      desc: "Delicioso sushi preparado al instante por chefs expertos.",
      rating: "4.6",
    },
    {
      name: "El Asador Grill",
      desc: "Cortes de carne premium con el mejor sabor y ambiente.",
      rating: "4.9",
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Restaurantes</Text>
      <Text style={styles.description}>
        Descubre los mejores restaurantes de la ciudad y disfruta de experiencias
        gastronómicas inolvidables.
      </Text>

      <View style={styles.grid}>
        {restaurantes.map((item, i) => (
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
          onPress={() => navigation.navigate("Home")} // Ajusta el nombre de la pantalla según tu configuración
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
    backgroundColor: "rgba(253, 224, 71, 0.3)", // simula gradiente suave
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#374151",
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
