import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const CardWidget = ({ heading, description, imageUrl }) => (
  <View style={styles.card}>
    {imageUrl ? (
      <Image source={{ uri: imageUrl }} style={styles.image} />
    ) : (
      <View style={styles.placeholder}>
        <Text>No Image</Text>
      </View>
    )}
    <Text style={styles.heading}>{heading}</Text>
    <Text style={styles.description}>
      {description || 'No description available.'}
    </Text>
  </View>
);

export default CardWidget;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginVertical: 10,
    width: '90%',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    padding: 15,
  },
  image: {
    height: 180,
    borderRadius: 8,
    marginBottom: 10,
  },
  placeholder: {
    height: 180,
    borderRadius: 8,
    backgroundColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  heading: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 5,
  },
  description: {
    color: '#555',
  },
});
