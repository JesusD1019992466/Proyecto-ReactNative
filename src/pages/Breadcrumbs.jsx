import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";

const Breadcrumbs = () => {
  const navigation = useNavigation();
  const route = useRoute();

  // Obtener el path y separarlo en segmentos
  // En React Navigation normalmente tienes solo el nombre de la ruta,
  // así que para simular breadcrumbs con rutas anidadas, asumiremos que
  // route.name contiene el path completo o similar.

  // Aquí asumiremos que route.name es un string con rutas separadas por "/"
  // Ejemplo: "home/section/subsection"
  const pathnames = route.name ? route.name.split("/").filter((x) => x) : [];

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.navigate("Home")}>
        <Text style={[styles.link, styles.firstLink]}>Inicio</Text>
      </TouchableOpacity>
      {pathnames.map((value, index) => {
        const isLast = index === pathnames.length - 1;

        return (
          <View key={index} style={styles.breadcrumbItem}>
            <Text style={styles.separator}>/</Text>
            {isLast ? (
              <Text style={styles.current}>{capitalize(value)}</Text>
            ) : (
              <TouchableOpacity
                onPress={() => {
                  // Aquí puedes construir la navegación adecuada
                  // según tu estructura de rutas. Por simplicidad,
                  // navegamos a la ruta con el nombre completo hasta este punto.
                  const toRoute = pathnames.slice(0, index + 1).join("/");
                  navigation.navigate(toRoute);
                }}
              >
                <Text style={styles.link}>{capitalize(value)}</Text>
              </TouchableOpacity>
            )}
          </View>
        );
      })}
    </View>
  );
};

// Función para capitalizar texto
const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    marginBottom: 12,
    flexWrap: "wrap",
  },
  breadcrumbItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  separator: {
    marginHorizontal: 6,
    color: "#4B5563", // gray-600
    fontSize: 14,
  },
  link: {
    color: "#2563EB", // blue-600
    fontSize: 14,
  },
  firstLink: {
    fontWeight: "bold",
  },
  current: {
    color: "#374151", // gray-700
    fontSize: 14,
    textTransform: "capitalize",
  },
});

export default Breadcrumbs;
