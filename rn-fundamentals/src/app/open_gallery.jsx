import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { Image, Pressable, Text, View } from "react-native";

export default function App() {
  const [images, setImages] = useState([]);

  const openGallery = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsMultipleSelection: true,
    });

    if (!result.canceled) {
      const selectedImages = result.assets.map((item) => item.uri);

      setImages(selectedImages);
    }
  };

  return (
    <View>
      <Text>Image Taking Example</Text>

      {images.map((image, index) => (
        <Image
          key={index}
          source={{ uri: image }}
          style={{ width: 150, height: 150 }}
        />
      ))}

      <Pressable onPress={openGallery}>
        <Text>Open Gallery</Text>
      </Pressable>
    </View>
  );
}
