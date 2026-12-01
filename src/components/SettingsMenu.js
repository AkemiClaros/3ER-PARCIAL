import { Pressable, StyleSheet, Text, View } from "react-native";

import { Ionicons } from "@expo/vector-icons";

const options = [
  {
    title: "Language",
    icon: "chatbox-ellipses-outline",
  },
  {
    title: "Feedback",
    icon: "chatbubble-ellipses-outline",
  },
  {
    title: "Rate us",
    icon: "star-outline",
  },
  {
    title: "New Version",
    icon: "arrow-up-circle-outline",
  },
];

export default function SettingsMenu() {
  const renderOption = (title, icon, action) => (
    <Pressable key={title} style={styles.option} onPress={action}>
      <Ionicons name={icon} size={27} color="#555B60" />

      <Text style={styles.optionText}>{title}</Text>

      <Ionicons name="chevron-forward" size={23} color="#999999" />
    </Pressable>
  );

  return (
    <View style={styles.container}>
      {/* Configuración de cuenta */}
      <View style={styles.account}>
        <Ionicons name="person-circle-outline" size={32} color="#555B60" />

        <Text style={styles.accountText}>Account setting</Text>

        <Ionicons name="create-outline" size={27} color="#555B60" />
      </View>

      {/* Otras opciones */}
      <View style={styles.menu}>
        {options.map((item) =>
          renderOption(item.title, item.icon, () => console.log(item.title)),
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 20,
  },

  account: {
    height: 115,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 8,
  },

  accountText: {
    flex: 1,
    marginLeft: 15,
    fontSize: 20,
    color: "#44494E",
  },

  menu: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingHorizontal: 20,
    paddingVertical: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 8,
  },

  option: {
    height: 71,
    flexDirection: "row",
    alignItems: "center",
  },

  optionText: {
    flex: 1,
    marginLeft: 20,
    fontSize: 19,
    color: "#44494E",
  },
});
