import React from "react";
import {
        View,
        Text,
        FlatList,
        StyleSheet,
        TouchableOpacity,
        Image,
} from "react-native";

const CartScreen = () => {
        const cartItems = [
                {
                        id: "1",
                        name: "Item 1",
                        price: 10.99,
                        quantity: 1,
                        image: "https://via.placeholder.com/100",
                },
                {
                        id: "2",
                        name: "Item 2",
                        price: 15.49,
                        quantity: 2,
                        image: "https://via.placeholder.com/100",
                },
                {
                        id: "3",
                        name: "Item 3",
                        price: 7.99,
                        quantity: 1,
                        image: "https://via.placeholder.com/100",
                },
        ];

        const renderCartItem = ({ item }: { item: (typeof cartItems)[0] }) => (
                <View style={styles.cartItem}>
                        {/* <Image source={{ uri: item.image }} style={styles.itemImage} /> */}
                        <Image source={require("../assets/images/favicon.png")} style={styles.itemImage} />
                        <View style={styles.itemDetails}>
                                <Text style={styles.itemName}>{item.name}</Text>
                                <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>
                                <Text style={styles.itemQuantity}>Quantity: {item.quantity}</Text>
                        </View>
                </View>
        );

        const calculateTotal = () => {
                return cartItems
                        .reduce((total, item) => total + item.price * item.quantity, 0)
                        .toFixed(2);
        };

        return (
                <View style={styles.container}>
                        <Text style={styles.title}>Shopping Cart</Text>
                        <FlatList
                                data={cartItems}
                                renderItem={renderCartItem}
                                keyExtractor={(item) => item.id}
                                contentContainerStyle={styles.listContainer}
                        />
                        <View style={styles.footer}>
                                <Text style={styles.totalText}>Total: ${calculateTotal()}</Text>
                                <TouchableOpacity style={styles.checkoutButton}>
                                        <Text style={styles.checkoutButtonText}>Checkout</Text>
                                </TouchableOpacity>
                        </View>
                </View>
        );
};

const styles = StyleSheet.create({
        container: {
                flex: 1,
                padding: 16,
                backgroundColor: "#fff",
        },
        title: {
                fontSize: 24,
                fontWeight: "bold",
                marginBottom: 16,
        },
        listContainer: {
                paddingBottom: 16,
        },
        cartItem: {
                flexDirection: "row",
                marginBottom: 16,
                padding: 8,
                borderWidth: 1,
                borderColor: "#ddd",
                borderRadius: 8,
                backgroundColor: "#f9f9f9",
        },
        itemImage: {
                width: 80,
                height: 80,
                marginRight: 16,
                borderRadius: 8,
        },
        itemDetails: {
                flex: 1,
                justifyContent: "center",
        },
        itemName: {
                fontSize: 16,
                fontWeight: "bold",
        },
        itemPrice: {
                fontSize: 14,
                color: "#555",
                marginVertical: 4,
        },
        itemQuantity: {
                fontSize: 14,
                color: "#555",
        },
        footer: {
                borderTopWidth: 1,
                borderColor: "#ddd",
                paddingTop: 16,
                alignItems: "center",
        },
        totalText: {
                fontSize: 18,
                fontWeight: "bold",
                marginBottom: 16,
        },
        checkoutButton: {
                backgroundColor: "#007BFF",
                paddingVertical: 12,
                paddingHorizontal: 32,
                borderRadius: 8,
        },
        checkoutButtonText: {
                color: "#fff",
                fontSize: 16,
                fontWeight: "bold",
        },
});

export default CartScreen;