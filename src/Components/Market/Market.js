import React from 'react';
import { View, Text, StyleSheet, TextInput } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import MarketList from './MarketList';

const products = [
  {
    id: '1',
    name: 'Ananas',
    price: '2$',
    image: require('../assets/images/img_ananas.jpg'),
  },
  {
    id: '2',
    name: 'Orange',
    price: '2$',
    image: require('../assets/images/img_citron.jpg'),
  },
  {
    id: '3',
    name: 'Avocat',
    price: '1.5$',
    image: require('../assets/images/img_avocat.jpg'),
  },
  {
    id: '4',
    name: 'Banane 3$',
    price: '$1.5',
    image: require('../assets/images/img_banane.jpg'),
  },
  {
    id: '5',
    name: 'Noix',
    price: '1$',
    image: require('../assets/images/img_coco.jpg'),
  },
  {
    id: '6',
    name: 'Mangue',
    price: '2.5$',
    image: require('../assets/images/img_mangue.jpg'),
  },
  {
    id: '7',
    name: 'Pomme 3$',
    price: '$1.5',
    image: require('../assets/images/img_pomme.jpg'),
  },
];

export default function Market() {
  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.title}>BOUTIQUE HERITIER</Text>
        <Icon name="shopping-bag" size={24} color="white" />
      </View>

      <View style={styles.search}>
        <Icon name="search" size={18} color="#94a3b8" />
        <TextInput
          placeholder="Rechercher un article..."
          placeholderTextColor="#94a3b8"
          style={styles.input}
        />
      </View>

      <MarketList products={products} />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  title: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
  },

  search: {
    flexDirection: 'row',
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 10,
    marginVertical: 20,
    alignItems: 'center',
  },

  input: {
    marginLeft: 10,
    color: 'white',
    flex: 1,
  },
});