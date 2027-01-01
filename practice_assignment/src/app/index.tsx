import { useState } from "react";
import { Button, FlatList, Text, View } from "react-native";
export default function App() {
  const arr = [1, 2, 3, 4];
  const [count, setCount] = useState(0);
  const onPress = () => {
    setCount((prev) => prev + 1);
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        paddingTop: 50,
      }}
    >
      <Button title="Click" onPress={onPress} />
      <Text
        style={{
          textAlign: "center",
          fontSize: 50,
        }}
      >
        FlatList
      </Text>
      <Text>Example</Text>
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
