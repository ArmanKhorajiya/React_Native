import * as ImagePicker from "expo-image-picker";
import { Pressable, Text, View } from "react-native";

export default function PracticeScreen() {
  const openCamera = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();

    if (permission.granted) {
      console.log("Permission Granted");
    } else {
      console.log("Not Granted");
    }
  };

  return (
    <View
      style={{
        flex: 1,
        paddingTop: 91,
        alignItems: "center",
        gap: 10,
      }}
    >
      <Pressable
        onPress={openCamera}
        style={{ backgroundColor: "green", padding: 12 }}
      >
        <Text>Open Camera</Text>
      </Pressable>
    </View>
  );
}
