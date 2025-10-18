import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const EscribirResena = () => {
  const navigation = useNavigation();
  const [usuarioLogueado, setUsuarioLogueado] = useState(false);
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [calificacion, setCalificacion] = useState("5");

  useEffect(() => {
    const verificarSesion = async () => {
      const user = await AsyncStorage.getItem("user");
      if (user) setUsuarioLogueado(true);
    };
    verificarSesion();
  }, []);

  const manejarEnvio = () => {
    if (!titulo || !descripcion) {
      Alert.alert("Campos obligatorios", "Completa todos los campos.");
      return;
    }

    // Aquí iría la lógica de enviar la reseña al backend
    Alert.alert("¡Listo!", "Reseña publicada correctamente.");
    // limpiar campos
    setTitulo("");
    setDescripcion("");
    setCalificacion("5");
  };

  if (!usuarioLogueado) {
    return (
      <View style={styles.centeredContainer}>
        <Text style={styles.warningText}>⚠️ Primero debes registrarte o iniciar sesión</Text>
        <Text style={styles.subText}>
          Para escribir una reseña necesitas tener una cuenta en{" "}
          <Text style={styles.boldPink}>Find & Rate</Text>.
        </Text>
        <View style={styles.buttonGroup}>
          <TouchableOpacity
            style={[styles.button, styles.pink]}
            onPress={() => navigation.navigate("Registro")}
          >
            <Text style={styles.buttonText}>Registrarme</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.purple]}
            onPress={() => navigation.navigate("Login")}
          >
            <Text style={styles.buttonText}>Iniciar Sesión</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>✍️ Escribir una Reseña</Text>

      <View style={styles.form}>
        <Text style={styles.label}>Título de la reseña</Text>
        <TextInput
          placeholder="Ej. Experiencia en la playa"
          value={titulo}
          onChangeText={setTitulo}
          style={styles.input}
        />

        <Text style={styles.label}>Descripción</Text>
        <TextInput
          placeholder="Escribe tu experiencia aquí..."
          value={descripcion}
          onChangeText={setDescripcion}
          style={[styles.input, styles.textarea]}
          multiline
          numberOfLines={5}
        />

        <Text style={styles.label}>Calificación</Text>
        <TextInput
          placeholder="5"
          value={calificacion}
          onChangeText={setCalificacion}
          style={styles.input}
          keyboardType="numeric"
        />

        <TouchableOpacity style={styles.submitButton} onPress={manejarEnvio}>
          <Text style={styles.submitText}>Publicar Reseña</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default EscribirResena;

const styles = StyleSheet.create({
  centeredContainer: {
    flex: 1,
    backgroundColor: "#fef3c7", // from-yellow-100
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  warningText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#4b5563",
    marginBottom: 12,
    textAlign: "center",
  },
  subText: {
    color: "#6b7280",
    textAlign: "center",
    marginBottom: 24,
  },
  boldPink: {
    fontWeight: "600",
    color: "#ec4899",
  },
  buttonGroup: {
    flexDirection: "row",
    gap: 12,
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 999,
    marginHorizontal: 8,
  },
  pink: {
    backgroundColor: "#ec4899",
  },
  purple: {
    backgroundColor: "#a78bfa",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  container: {
    flexGrow: 1,
    backgroundColor: "#fef3c7",
    padding: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    color: "#4b5563",
    marginBottom: 20,
  },
  form: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 5,
  },
  label: {
    marginBottom: 6,
    color: "#374151",
    fontWeight: "500",
  },
  input: {
    backgroundColor: "#f9fafb",
    borderColor: "#d1d5db",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 16,
  },
  textarea: {
    height: 100,
    textAlignVertical: "top",
  },
  submitButton: {
    backgroundColor: "#f472b6",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  submitText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});
