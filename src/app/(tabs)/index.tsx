import { Text, View, Image, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from 'expo-router'

export default function Index() {
  const insets = useSafeAreaInsets()
  return (
    <Pressable
      onPress={() => router.replace("/(tabs)/accueil")}
      style={{flex: 1}}>
      <View className="mainscreen" style={{paddingTop: insets.top}}>
        <Image source={require("@/assets/CPCLibrary/images/amstrad.png")} resizeMode="contain" className="image"/>
        <Text className="title">CPC Library</Text>
        <Text className="text" style={{paddingTop: 100}}>* Appuyez pour continuer *</Text>
      </View>
    </Pressable>
  );
}

