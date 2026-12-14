const students = [
  { id: 1, name: "Arman" },
  { id: 2, name: "Nazil" },
  { id: 3, name: "Atif" },
  { id: 4, name: "Aman" },
  { id: 5, name: "Rahul" },
];

import { useState } from "react";
import { FlatList, Pressable, Text, View } from "react-native";
export default function App() {
  const [value, setValue] = useState("");

  return (
    <View
      style={{
        flex: 1,
        paddingTop: 90,
        justifyContent: "center",
      }}
    >
      <Text>Practice Code:-</Text>

      <FlatList
        data={students}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => setValue(item.name)}
            style={{
              backgroundColor: value === item.name ? "green" : "grey",
              padding: 10,
            }}
          >
            <Text>{item.name}</Text>
          </Pressable>
        )}
      />

      <Text style={{ color: "black", fontSize: 50 }}>
        Selected Student: {value || "None"}
      </Text>
    </View>
  );
}
