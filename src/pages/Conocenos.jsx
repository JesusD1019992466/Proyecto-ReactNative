import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

const Conocenos = () => {
  const navigation = useNavigation();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>¿Quiénes somos?</Text>

        <Text style={styles.paragraph}>
          Somos una plataforma creada para ayudarte a resolver esos momentos en los que no sabes a dónde ir o qué hacer. Aquí podrás encontrar y calificar lugares que te inspiren, te relajen o te ayuden a descubrir nuevas experiencias.
        </Text>

        <Text style={styles.paragraph}>
          Nuestro objetivo es brindarte una comunidad confiable y amigable que te apoye con recomendaciones reales y honestas, para que siempre tengas un lugar a dónde ir y una experiencia que disfrutar.
        </Text>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>© {new Date().getFullYear()} Tu Plataforma de Reseñas</Text>
          <View style={styles.footerLinks}>
            <TouchableOpacity onPress={() => navigation.navigate("Terminos")}>
              <Text style={styles.footerLink}>Términos</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate("Privacidad")}>
              <Text style={styles.footerLink}>Privacidad</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 24,
    alignItems: "center",
    backgroundColor: "#F3F4F6", // gris claro similar a bg-gray-100
  },
  card: {
    backgroundColor: "white",
    padding: 24,
    borderRadius: 30,
    shadowColor: "#A396D7",
    shadowOffset: { width: 0, height: 15 },
    shadowOpacity: 0.3,
    shadowRadius: 35,
    elevation: 8,
    width: "100%",
    maxWidth: 600,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 16,
    color: "#7f7ea3",
  },
  paragraph: {
    fontSize: 16,
    color: "#a8a7c7",
    textAlign: "center",
    marginBottom: 16,
    lineHeight: 24,
  },
  footer: {
    marginTop: 24,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#e5e4f0",
    alignItems: "center",
  },
  footerText: {
    color: "#9b9ab9",
    fontSize: 13,
    marginBottom: 10,
  },
  footerLinks: {
    flexDirection: "row",
    gap: 20,
  },
  footerLink: {
    color: "#EC4899",
    fontSize: 14,
    fontWeight: "500",
  },
});

export default Conocenos;
