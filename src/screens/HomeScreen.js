import { useNavigation } from "@react-navigation/native";
import { signOut } from "firebase/auth";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { auth } from "../config/firebase";

export default function HomeScreen() {
  const navigation = useNavigation();

  const handleLogout = () => {
    signOut(auth);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to StudyFlow 📚</Text>
      <Text style={styles.subtitle}>
        Plan your studies and stay organized
      </Text>

      {/* Logout button */}
      <TouchableOpacity style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>

      {/* Go to Subjects button */}
      <TouchableOpacity
        style={[styles.button, styles.subjectsButton]}
        onPress={() => navigation.navigate("Subjects")}
      >
        <Text style={styles.buttonText}>Go to Subjects</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ADD8E6", // light blue
    justifyContent: "center",
    alignItems: "center",
    padding: 20
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#000"
  },
  subtitle: {
    fontSize: 16,
    color: "#333",
    marginBottom: 40,
    textAlign: "center"
  },
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 12,
    marginTop: 10
  },
  subjectsButton: {
    backgroundColor: "#28A745"
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600"
  }
});


// homescreen