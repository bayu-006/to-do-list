import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type Todo = {
  id: number;
  tugas: string;
  selesai: boolean;
};

export default function HomeScreen() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    getData();
  }, []);

  async function getData() {
    const data = await AsyncStorage.getItem("todos");
    if (data) {
      setTodos(JSON.parse(data));
    }
  }

  async function simpanData() {
    await AsyncStorage.setItem("todos", JSON.stringify(todos));
  }

  function tambahTodo() {
    if (input == "") return;
    const todoBaru = {
      id: Date.now(),
      tugas: input,
      selesai: false,
    };
    setTodos([...todos, todoBaru]);
    setInput("");
  }

  function toggleSelesai(id: number) {
    const todosUpdate = todos.map((item) =>
      item.id == id ? { ...item, selesai: !item.selesai } : item
    );
    setTodos(todosUpdate);
  }

  function hapusTodo(id: number) {
    const todosUpdate = todos.filter((item) => item.id != id);
    setTodos(todosUpdate);
  }

  function hapusSemua() {
    setTodos([]);
    AsyncStorage.removeItem("todos");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.judul}>To Do List</Text>

      <View style={styles.inputArea}>
        <TextInput
          style={styles.input}
          placeholder="Tulis tugas..."
          value={input}
          onChangeText={setInput}
        />
        <TouchableOpacity style={styles.tombolTambah} onPress={tambahTodo}>
          <Text style={styles.textTombol}>Tambah</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.buttonArea}>
        <TouchableOpacity style={styles.tombolSimpan} onPress={simpanData}>
          <Text style={styles.textTombol}>Simpan</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tombolHapusSemua} onPress={hapusSemua}>
          <Text style={styles.textTombol}>Hapus Semua</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.listHeader}>Daftar Tugas</Text>

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.itemTodo}>
            <TouchableOpacity
              style={styles.itemKiri}
              onPress={() => toggleSelesai(item.id)}
            >
              <View style={[styles.kotak, item.selesai && styles.kotakCentang]}>
                {item.selesai && <Text style={styles.centang}>✓</Text>}
              </View>
              <Text style={[styles.textTodo, item.selesai && styles.textCoret]}>
                {item.tugas}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => hapusTodo(item.id)}>
              <Text style={styles.hapus}>Hapus</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 50,
    backgroundColor: "#fff",
  },
  judul: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  inputArea: {
    flexDirection: "row",
    marginBottom: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginRight: 10,
    borderRadius: 5,
  },
  tombolTambah: {
    backgroundColor: "#28a745",
    padding: 10,
    borderRadius: 5,
    justifyContent: "center",
  },
  buttonArea: {
    flexDirection: "row",
    marginBottom: 20,
    gap: 10,
  },
  tombolSimpan: {
    flex: 1,
    backgroundColor: "#007bff",
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
  },
  tombolHapusSemua: {
    flex: 1,
    backgroundColor: "#dc3545",
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
  },
  textTombol: {
    color: "#fff",
    fontWeight: "bold",
  },
  listHeader: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  itemTodo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  itemKiri: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  kotak: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: "#333",
    marginRight: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  kotakCentang: {
    backgroundColor: "#007bff",
    borderColor: "#007bff",
  },
  centang: {
    color: "#fff",
    fontSize: 12,
  },
  textTodo: {
    fontSize: 16,
  },
  textCoret: {
    textDecorationLine: "line-through",
    color: "#999",
  },
  hapus: {
    color: "red",
  },
});