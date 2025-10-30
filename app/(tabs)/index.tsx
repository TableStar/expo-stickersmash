import Button from "@/components/Button";
import ImageViewer from "@/components/ImageViewer";
import * as ImagePicker from 'expo-image-picker';
import { useState } from "react";
import { StyleSheet, View } from "react-native";

const PlaceHolderImg = require("@/assets/images/background-image.png");

export default function Index() {
  const [slctImg,setSlctImg] = useState<string|undefined>(undefined)
  console.log(slctImg);

  const pickImgAsync = async() => {
    let res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes:['images'],
      allowsEditing: true,
      quality:1
    })

    if (!res.canceled) {
      setSlctImg(res.assets[0].uri)
    }else{
      alert('you did not select any img')
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <ImageViewer imgSource={PlaceHolderImg} selectedImg={slctImg} />
      </View>
      <View style={styles.footerContainer}>
        <Button theme="primary" onPress={pickImgAsync} label="Choose a Photo"/>
        <Button label="Use this photo"/>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#25292e",
    alignItems: "center",
  },
  imageContainer: {
    flex: 1,
  },
  footerContainer: {
    flex: 1 / 3,
    alignItems: "center",
  },
});
