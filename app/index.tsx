// import { StatusBar } from "expo-status-bar";
// import { Platform, Pressable, StyleSheet } from "react-native";

// import EditScreenInfo from "@/components/EditScreenInfo";
// import { Text, View } from "@/components/Themed";
// import { Link } from "expo-router";

// export default function HomeScreen() {
//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Home</Text>
//       <View
//         style={styles.separator}
//         lightColor="#eee"
//         darkColor="rgba(255,255,255,0.1)"
//       />
//       <Text>This is HomePage</Text>

//       <Link
//         href={{
//           pathname: "/product/[id]",
//           params: { id: 12 },
//         }}
//         style={{
//           padding: 10,
//           backgroundColor: "#000",
//           color: "#fff",
//           borderRadius: 5,
//         }}
//       >
//         See Product Detail
//       </Link>

//       <Link
//         href="/products"
//         style={{
//           padding: 10,
//           backgroundColor: "#000",
//           color: "#fff",
//           borderRadius: 5,
//         }}
//       >
//         404 Page
//       </Link>

//       {/* Use a light status bar on iOS to account for the black space above the modal */}
//       <StatusBar style={Platform.OS === "ios" ? "light" : "auto"} />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     alignItems: "center",
//     justifyContent: "center",
//     borderWidth: 1,
//     borderColor: "#000",
//   },
//   title: {
//     fontSize: 20,
//     fontWeight: "bold",
//     borderWidth: 1,
//     borderColor: "#000",
//   },
//   separator: {
//     marginVertical: 30,
//     height: 1,
//     width: "80%",
//   },
// });

import { StatusBar } from "expo-status-bar";
import { StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { Text, View } from "@/components/Themed";
import { Stack, useRouter } from "expo-router";
import { useState } from "react";


type OrderBundle = {
  id: string;
  orders: number;
  totalValue: number;
  deliveryArea: string;
  status: 'available' | 'accepted';
};

export default function DeliveryAgentScreen() {
  const router = useRouter();
  const [bundles, setBundles] = useState<OrderBundle[]>([
    { id: '1', orders: 3, totalValue: 150, deliveryArea: 'Downtown', status: 'available' },
    { id: '2', orders: 2, totalValue: 80, deliveryArea: 'Suburbs', status: 'available' },
  ]);

  const acceptBundle = (bundleId: string) => {
    setBundles(bundles.map(bundle => 
      bundle.id === bundleId 
        ? { ...bundle, status: 'accepted' }
        : bundle
    ));
    // router.push({
    //   pathname: '/delivery/active-bundle',
    //   params: { bundleId }
    // });
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Available Order Bundles' }} />
      <FlatList
        data={bundles}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.bundleItem}
            onPress={() => acceptBundle(item.id)}
            disabled={item.status === 'accepted'}
        >
            <Text style={styles.bundleTitle}>Bundle #{item.id}</Text>
            <Text>Orders: {item.orders}</Text>
            <Text>Value: ${item.totalValue}</Text>
            <Text>Area: {item.deliveryArea}</Text>
          </TouchableOpacity>
        )}
        keyExtractor={item => item.id}
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  bundleItem: {
    padding: 15,
    marginVertical: 8,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  bundleTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  }
});