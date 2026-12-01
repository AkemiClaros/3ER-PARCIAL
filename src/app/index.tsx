import { Ionicons } from "@expo/vector-icons";
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F6F8" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* TÍTULO */}
        <Text style={styles.title}>Booking History</Text>

        {/* PERFIL */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={35} color="#FFFFFF" />
          </View>

          <View style={styles.profileInfo}>
            <Text style={styles.name}>Sadek Hossen</Text>
            <Text style={styles.email}>sadekbranding@gmail.com</Text>
          </View>

          <TouchableOpacity style={styles.notification}>
            <Ionicons name="notifications-outline" size={25} color="#333333" />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>3</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* ACCOUNT SETTING */}
        <Text style={styles.sectionTitle}>Account</Text>

        <TouchableOpacity style={styles.accountCard}>
          <View style={styles.iconBox}>
            <Ionicons name="person-outline" size={23} color="#333333" />
          </View>

          <Text style={styles.optionText}>Account setting</Text>

          <Ionicons name="create-outline" size={22} color="#888888" />
        </TouchableOpacity>

        {/* MENÚ DE OPCIONES */}
        <Text style={styles.sectionTitle}>Settings</Text>

        <View style={styles.menuCard}>
          <TouchableOpacity style={styles.menuItem}>
            <Ionicons name="language-outline" size={23} color="#444444" />
            <Text style={styles.optionText}>Language</Text>
            <Ionicons name="chevron-forward" size={20} color="#999999" />
          </TouchableOpacity>

          <View style={styles.separator} />

          <TouchableOpacity style={styles.menuItem}>
            <Ionicons
              name="chatbubble-ellipses-outline"
              size={23}
              color="#444444"
            />
            <Text style={styles.optionText}>Feedback</Text>
            <Ionicons name="chevron-forward" size={20} color="#999999" />
          </TouchableOpacity>

          <View style={styles.separator} />

          <TouchableOpacity style={styles.menuItem}>
            <Ionicons name="star-outline" size={23} color="#444444" />
            <Text style={styles.optionText}>Rate us</Text>
            <Ionicons name="chevron-forward" size={20} color="#999999" />
          </TouchableOpacity>

          <View style={styles.separator} />

          <TouchableOpacity style={styles.menuItem}>
            <Ionicons
              name="information-circle-outline"
              size={23}
              color="#444444"
            />
            <Text style={styles.optionText}>New Version</Text>
            <Text style={styles.version}>1.0.0</Text>
          </TouchableOpacity>
        </View>

        {/* CERRAR SESIÓN */}
        <TouchableOpacity style={styles.logoutButton}>
          <Ionicons name="log-out-outline" size={21} color="#FFFFFF" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* NAVEGACIÓN INFERIOR */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.tab}>
          <Ionicons name="home-outline" size={25} color="#777777" />
          <Text style={styles.tabText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tab}>
          <Ionicons name="calendar-outline" size={25} color="#777777" />
          <Text style={styles.tabText}>Booking</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tab}>
          <Ionicons name="person" size={25} color="#36A875" />
          <Text style={[styles.tabText, styles.activeTab]}>Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F6F8",
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 55,
    paddingBottom: 25,
  },
  title: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#202020",
    marginBottom: 25,
  },
  profileCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 17,
    padding: 17,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 27,
    elevation: 2,
  },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "#36A875",
    justifyContent: "center",
    alignItems: "center",
  },
  profileInfo: {
    flex: 1,
    marginLeft: 13,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#222222",
  },
  email: {
    fontSize: 11,
    color: "#888888",
    marginTop: 5,
  },
  notification: {
    position: "relative",
    padding: 5,
  },
  badge: {
    position: "absolute",
    top: -2,
    right: -2,
    width: 17,
    height: 17,
    borderRadius: 9,
    backgroundColor: "#F04444",
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "bold",
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#292929",
    marginBottom: 12,
  },
  accountCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
    elevation: 1,
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: "#F1F2F4",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  optionText: {
    flex: 1,
    fontSize: 14,
    color: "#333333",
    fontWeight: "500",
    marginLeft: 12,
  },
  menuCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    paddingHorizontal: 16,
    marginBottom: 28,
    elevation: 1,
  },
  menuItem: {
    minHeight: 58,
    flexDirection: "row",
    alignItems: "center",
  },
  separator: {
    height: 1,
    backgroundColor: "#EEEEEE",
  },
  version: {
    color: "#999999",
    fontSize: 12,
  },
  logoutButton: {
    backgroundColor: "#EF5350",
    borderRadius: 13,
    paddingVertical: 15,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 35,
    marginBottom: 15,
  },
  logoutText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
    marginLeft: 9,
  },
  bottomBar: {
    height: 75,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#EEEEEE",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  tab: {
    alignItems: "center",
    justifyContent: "center",
  },
  tabText: {
    fontSize: 11,
    color: "#777777",
    marginTop: 4,
  },
  activeTab: {
    color: "#36A875",
    fontWeight: "bold",
  },
});
