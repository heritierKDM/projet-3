import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';

export default function MarketListItem({ product }) {
  return (
    <View style={styles.card}>

      <Image source={product.image} style={styles.image} />

      <TouchableOpacity style={styles.favorite}>
        <Icon name="heart" size={16} color="white" />
      </TouchableOpacity>

      <View style={styles.info}>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>{product.price}</Text>

        <TouchableOpacity style={styles.cart}>
          <Icon name="shopping-cart" size={20} color="white" />
        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1e293b',
    borderRadius: 16,
    margin: 8,
    flex: 1,
    overflow: 'hidden',
  },

  image: {
    width: '100%',
    height: 120,
  },

  favorite: {
    position: 'absolute',
    right: 10,
    top: 10,
    backgroundColor: '#330303',
    padding: 6,
    borderRadius: 20,
  },

  info: {
    padding: 10,
  },

  name: {
    color: 'white',
    fontWeight: 'bold',
  },

  price: {
    color: '#38bdf8',
    marginVertical: 5,
  },

  cart: {
    backgroundColor: '#38bdf8',
    padding: 6,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
});