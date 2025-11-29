import React from "react";
import { View, Text, Image, StyleSheet, Button } from "react-native";

const ProductScreen = () => {
  const mockProduct = {
    id: 1,
    name: "Sample Product",
    description: "This is a sample product description.",
    price: "$19.99",
    image: "images/adaptive-icon.png",
  };

  return (
    <View style={styles.container}>
      <Image
        // source={require("@expo/assets/images/adaptive-icon.png")}
        source={{uri:"https://picsum.photos/seed/696/3000/2000"}}
        style={styles.image}
      />
      <Text style={styles.name}>{mockProduct.name}</Text>
      <Text style={styles.description}>{mockProduct.description}</Text>
      <Text style={styles.price}>{mockProduct.price}</Text>
      <Button title="Add to Cart" onPress={() => alert("Added to cart")} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
  },
  image: {
    width: "100%",
    height: 200,
    marginBottom: 16,
    borderRadius: 18,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: "#555",
    marginBottom: 8,
  },
  price: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 16,
  },
});

export default ProductScreen;
