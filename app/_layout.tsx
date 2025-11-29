/**import FontAwesome from '@expo/vector-icons/FontAwesome';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import 'react-native-reanimated';

import { useColorScheme } from '@/components/useColorScheme';

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from 'expo-router';

export const unstable_settings = {
  // Ensure that reloading on `/modal` keeps a back button present.
  initialRouteName: '(tabs)',
};

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    ...FontAwesome.font,
  });

  // Expo Router uses Error Boundaries to catch errors in the navigation tree.
  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return <RootLayoutNav />;
}

function RootLayoutNav() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
      </Stack>
    </ThemeProvider>
  );
}**/

import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Drawer } from "expo-router/drawer";
import DrawerLayout from "@/components/DrawerLayout";
import { Ionicons } from "@expo/vector-icons";

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer drawerContent={DrawerLayout}>
        <Drawer.Screen
          name="index" // This is the name of the page and must match the url from root
          options={{
            drawerLabel: "Home",
            title: "overview",
            drawerIcon: ({ size, color }: { size: number; color: string }) => (
              <Ionicons name="home" size={size} color={color} />
            ),
          }}
        />
         <Drawer.Screen
          name="profile" // This is the name of the page and must match the url from root
          options={{
            drawerLabel: "Profile",
            title: "Profile",
            headerShown: false, // Hide the header for the product page
            drawerIcon: ({ size, color }: { size: number; color: string }) => (
              <Ionicons name="person" size={size} color={color} />
            ),
          }}
        />
         <Drawer.Screen
          name="setting" // This is the name of the page and must match the url from root
          options={{
            drawerLabel: "Setting",
            title: "Setting",
            headerShown: false, // Hide the header for the product page
            drawerIcon: ({ size, color }: { size: number; color: string }) => (
              <Ionicons name="settings" size={size} color={color} />
            ),
          }}
        />
         <Drawer.Screen
          name="support" // This is the name of the page and must match the url from root
          options={{
            drawerLabel: "Support",
            title: "support",
            headerShown: false, // Hide the header for the product page
            drawerIcon: ({ size, color }: { size: number; color: string }) => (
              <Ionicons name="help-buoy" size={size} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="modal"
          options={{
            drawerLabel: "Test Modal",
            title: "modal",
            drawerIcon: ({ size, color }: { size: number; color: string }) => (
              <Ionicons name="help" size={size} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="cart"
          options={{
            drawerLabel: "Shopping Cart",
            title: "Shopping Cart",
            drawerIcon: ({ size, color }: { size: number; color: string }) => (
              <Ionicons name="cart" size={size} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="product/[id]" // This is the name of the page and must match the url from root
          options={{
            drawerLabel: "Product",
            title: "Product",
            drawerStyle: { display: "none" }, // Hide the product page from the drawer
            headerShown: false, // Hide the header for the product page
            drawerIcon: ({ size, color }: { size: number; color: string }) => (
              <Ionicons name="cart" size={size} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="(tabs)"
          options={{
            drawerLabel: "Tabs", // You can customize the label or hide it
            title: "Tabs",
            drawerItemStyle: { display: "none" }, // Hide the (tabs) route from the drawer
          }}
        />
        <Drawer.Screen
          name="+not-found" // This is the name of the page and must match the url from root
          options={{
            drawerLabel: "Not Found",
            title: "Not found",
            drawerItemStyle: { display: "none" }, // Hide the not found page from the drawer
          }}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}
