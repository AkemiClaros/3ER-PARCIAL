import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

export default function ProfileCard() {
  return (
    <View style={styles.card}>
      {/* Foto de perfil */}
      <View style={styles.avatar}>
        <Ionicons name="person" size={38} color="#555555" />
      </View>

      {/* Información del usuario */}
      <View style={styles.info}>
        <Text style={styles.name}>Sadek Hossen</Text>

        <Text style={styles.email}>sadekbranding@gmail.com</Text>
      </View>

      {/* Notificaciones */}
      <View style={styles.notification}>
        <Ionicons name="notifications-outline" size={28} color="#343A40" />

        <View style={styles.badge}>
          <Text style={styles.badgeText}>3</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 115,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },

  avatar: {
    width: 58,
    height: 58,
    borderRadius: 30,
    backgroundColor: "#EEEEEE",
    justifyContent: "center",
    alignItems: "center",
  },

  info: {
    flex: 1,
    marginLeft: 14,
  },

  name: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#343A40",
  },

  email: {
    fontSize: 13,
    color: "#858585",
    marginTop: 5,
  },

  notification: {
    position: "relative",
    padding: 8,
  },

  badge: {
    position: "absolute",
    top: 0,
    right: 0,
    width: 19,
    height: 19,
    borderRadius: 10,
    backgroundColor: "#E94B50",
    justifyContent: "center",
    alignItems: "center",
  },

  badgeText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "bold",
  },
});
