import { View, Text, Pressable, Image } from "react-native";
import React from "react";
import {
  DrawerContentScrollView,
  DrawerItemList,
} from "@react-navigation/drawer";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "expo-router";
import { DrawerActions } from "@react-navigation/native";

export default function DrawerLayout(props: any) {
  const { bottom } = useSafeAreaInsets();
  const navigation = useNavigation();

  const closeDrawer = () => {
    navigation.dispatch(DrawerActions.closeDrawer());
  };
  return (
    <View style={{ flex: 1 }}>
      <DrawerContentScrollView {...props} scrollEnabled={true}>
        <View style={{ padding: 20 }}>
          <View
            style={{
              display: "flex",
              flexDirection: "row",
              flexWrap: "nowrap",
              gap: 2,
              justifyContent: "flex-start",
              alignItems: "center",
            }}
          >
            <Image
              style={{ height: 35 }}
              resizeMode="contain"
              source={require("../assets/images/favicon.png")}
            />
            <Text
              style={{
                fontSize: 18,
                fontWeight: "bold",
                color: "black",
              }}
            >
              Keithel
            </Text>
          </View>
        </View>
        <DrawerItemList {...props} />
      </DrawerContentScrollView>

      <Pressable
        onPress={closeDrawer}
        style={{
          padding: 20,
          backgroundColor: "salmon",
          borderTopLeftRadius: 10,
          borderTopRightRadius: 10,
        }}
      >
        <Text style={{ fontSize: 18, color: "white" }}>Logout</Text>
      </Pressable>
    </View>
  );
}
