import React, { useState } from "react";
import { View, TextInput, Button, Text, StyleSheet, ScrollView } from "react-native";

export default function App() {
  const [note, setNote] = useState("");
  const [notesList, setNotesList] = useState([]);

  const addNote = () => {
    if (note.trim().length > 0) {
      setNotesList([...notesList, note]);
      setNote("");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>MINI-ONLINE X</Text>
      <TextInput
        style={styles.input}
        placeholder="Écris une note..."
        value={note}
        onChangeText={setNote}
      />
      <Button title="Ajouter" onPress={addNote} />
      <ScrollView style={styles.list}>
        {notesList.map((n, i) => (
          <Text key={i} style={styles.note}>{n}</Text>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  input: { borderWidth: 1, borderColor: "#999", padding: 10, marginBottom: 10 },
  list: { marginTop: 20 },
  note: { padding: 10, borderBottomWidth: 1, borderBottomColor: "#ddd" }
});