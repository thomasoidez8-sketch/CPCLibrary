import "../global.css";

import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RootLayout() {
  const [loaded] = useFonts({
    anton: require("@/assets/CPCLibrary/fonts/Anton-Regular.ttf"),
    amstrad: require("@/assets/CPCLibrary/fonts/cpc464.ttf"),
  });

  if (!loaded) return null;

  return (
    <SafeAreaView className="safe_area" edges={['top']}>
      <Stack screenOptions={{headerShown: false}}/>
    </SafeAreaView>
  );
}
