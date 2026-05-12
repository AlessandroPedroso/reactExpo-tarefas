import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { useState } from "react";
import Tarefa from "./src/Tarefa";

export default function App() {
  const [tarefa, setTarefa] = useState("");
  const [list, setList] = useState([]);

  function handleAdd() {
    // alert("Tarefa adicionada: " + tarefa);
    if (tarefa === "") {
      alert("Digite uma tarefa para adicionar!");
      return;
    }

    const dados = {
      key: Date.now(),
      tarefa: tarefa,
    };

    setList((oldArray) => [dados, ...oldArray]);
    setTarefa(""); // Limpa o campo de input após adicionar a tarefa
  }

  function handleDelete(key) {
    const filtroItem = list.filter((item) => item.key !== key);
    setList(filtroItem);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tarefas</Text>
      <View style={styles.containerInput}>
        <TextInput
          value={tarefa}
          onChangeText={setTarefa}
          placeholder="Digite sua tarefa..."
          style={styles.input}
        />
        <TouchableOpacity style={styles.buttonAdd} onPress={handleAdd}>
          <FontAwesome name="plus" size={20} color="#FFF" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={list}
        keyExtractor={(item) => item.key}
        renderItem={({ item }) => (
          <Tarefa
            data={item}
            deleteItem={() => handleDelete(item.key)}
          />
        )}
        style={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#22272e",
    paddingTop: 28,
  },
  title: {
    fontWeight: "bold",
    fontSize: 24,
    color: "#FFF",
    marginTop: "5%",
    paddingStart: "5%",
    marginBottom: 12,
  },
  containerInput: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    height: 44,
    justifyContent: "center",
    marginBottom: 22,
  },
  input: {
    width: "75%",
    backgroundColor: "#FBFBFB",
    height: 44,
    borderRadius: 4,
    paddingHorizontal: 14,
  },
  buttonAdd: {
    width: "15%",
    height: 44,
    backgroundColor: "#73F7FF",
    marginLeft: 8,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 4,
  },
  list: {
    flex: 1,
    backgroundColor: "#FFF",
    paddingStart: "4%",
    paddingEnd: "4%",
  },
});
