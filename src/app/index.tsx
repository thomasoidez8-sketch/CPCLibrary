import { Text, View, Image, Pressable } from "react-native";
import { router } from 'expo-router'

export default function Index() {
  return (
    <Pressable
      onPress={() => router.replace("/(tabs)/liste")}
      style={{flex: 1}}>
      <View className="mainscreen">
        <Image source={require("@/assets/CPCLibrary/images/amstrad.png")} resizeMode="contain" className="logo"/>
        <Text className="title">CPC Library</Text>
        <Text className="text" style={{paddingTop: 100}}>* Appuyez pour continuer *</Text>
      </View>
    </Pressable>
  );
}

