import React, { useState } from "react";
import { View, Text, TextInput, FlatList, Button, StyleSheet } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { addItem, removeItem, clearCart } from "../redux/cartSlice";

const CartScreen = () => {
    const [productName, setProductName] = useState("");

    const items = useSelector((state) => state.cart.items);
    const dispatch = useDispatch();

    const handleAddItem = () => {
        if (productName.trim() !== '') {
            dispatch(addItem(productName));
            setProductName("");
        }
    }

    return(
        <View style={styles.container}>
            <TextInput
            style={styles.input}
            placeholder='Digite o nome do produto:'
            value={productName}
            onChangeText={setProductName}
            />

            <View style={styles.addButton}>
                <Button title="Adicionar" color='green' onPress={handleAddItem} />
            </View>
                
            
            <View style={styles.clearButton}>
                <Button title="Limpar tudo" onPress={() => dispatch(clearCart())} />
            </View>

            <FlatList
            data={items}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
                <View style={styles.removeButton}>
                    <Text style={styles.itemText}>{item.name}</Text>

                    <Button title="Remover" color="red" onPress={() => dispatch(removeItem(item.id))} />
                </View>
            )}
        />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 50,
        paddingHorizontal: 20,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        marginBottom: 10,
        borderRadius: 5,
    },
    addButton: {
        marginTop: 10,
        marginBottom: 10,
    },
    clearButton: {
        marginTop: 10,
        marginBottom: 20,
    },
    removeButton: {
        marginTop: 10,
        marginBottom: 20,
    },
    listItem: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 25,
        backgroundColor: "#f9f9f9",
        borderBottomWidth: 1,
        borderColor: "#ddd",
    },
    itemText: {
        fontSize: 16,
    }
});

export default CartScreen;