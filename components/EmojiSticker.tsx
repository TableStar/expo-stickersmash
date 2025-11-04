import { Image } from "expo-image";
import { ImageSourcePropType, View } from "react-native";

type Props = {
  imageSize: number;
  stickerSrc: ImageSourcePropType;
};

export default function EmojiSticker({ imageSize, stickerSrc }: Props) {
  return (
    <View style={{ top: -350 }}>
      <Image
        source={stickerSrc}
        style={{ width: imageSize, height: imageSize }}
      />
    </View>
  );
}
