import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { Image, Pressable, Text, View } from "react-native";

export default function PracticeScreen() {
  const [image, setImage] = useState(null);

  const openCamera = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();

    if (permission.granted) {
      const result = await ImagePicker.launchCameraAsync();

      if (!result.canceled) {
        setImage(result.assets[0].uri);
        console.log("Image URI:", result.assets[0].uri);
      } else {
        console.log("Camera Cancelled");
      }
    } else {
      console.log("Permission Denied");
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
      {image && (
        <Image source={{ uri: image }} style={{ width: 200, height: 200 }} />
      )}

      <Pressable
        onPress={openCamera}
        style={{ backgroundColor: "green", padding: 12 }}
      >
        <Text>Open Camera</Text>
      </Pressable>
    </View>
  );
}
