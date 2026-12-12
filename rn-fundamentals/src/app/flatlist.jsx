import { FlatList, StyleSheet, Text, View } from "react-native";

const arr = [
  { id: 1, name: "Arman" },
  { id: 2, name: "Nazil" },
  { id: 3, name: "Atif" },
  { idL4, name: "Aman" },
  { id: 5, name: "Anim" },
];

export default function Demo() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Practice Code</Text>
      <FlatList
        data={arr}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <Text style={styles.data}>{item.id}</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "white",
  },
  heading: {
    textAlign: "center",
    fontSize: 35,
  },
});
