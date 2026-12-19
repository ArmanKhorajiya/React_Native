import { View, Text, FlatList } from "react-native";
export default function App() {
  const arr = [1, 2, 3, 4];

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        paddingTop: 50,
      }}
    >
      <Text
        style={{
          textAlign: "center",
          fontSize: 50,
        }}
      >
        FlatList Example
      </Text>
      <FlatList
        data={arr}
        keyExtractor={(item) => item.toString()}
        renderItem={({ item }) => (
          <Text style={{ fontSize: 40, textAlign: "center" }}>{item}</Text>
        )}
      />
    </View>
  );
}
