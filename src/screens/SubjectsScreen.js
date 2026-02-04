import { useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function SubjectsScreen() {
  const [subjects, setSubjects] = useState([]);
  const [subjectName, setSubjectName] = useState("");

  const addSubject = () => {
    if (subjectName.trim() !== "") {
      setSubjects([...subjects, { id: Date.now().toString(), name: subjectName }]);
      setSubjectName("");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Subjects</Text>

      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Enter subject name"
          style={styles.input}
          value={subjectName}
          onChangeText={setSubjectName}
        />
        <TouchableOpacity style={styles.addButton} onPress={addSubject}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={subjects}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.subjectItem}>
            <Text style={styles.subjectText}>{item.name}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={{ textAlign: "center", marginTop: 20 }}>No subjects yet</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  inputContainer: { flexDirection: "row", marginBottom: 20 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 45
  },
  addButton: {
    marginLeft: 10,
    backgroundColor: "#007AFF",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 15
  },
  addButtonText: { color: "#fff", fontWeight: "600" },
  subjectItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#eee"
  },
  subjectText: { fontSize: 16 }
});
