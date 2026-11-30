import "../global.css";

import { useFonts } from "expo-font";
import { Stack } from "expo-router";

export default function RootLayout() {
  const [loaded] = useFonts({
    anton: require("@/assets/CPCLibrary/fonts/Anton-Regular.ttf"),
    amstrad: require("@/assets/CPCLibrary/fonts/cpc464.ttf"),
  });

  if (!loaded) return null;

  return <Stack screenOptions={{headerShown: false}}/>;
}
