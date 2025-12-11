import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const HeroWidget = ({ title }) => (
  <View style={styles.heroContainer}>
    <Text style={styles.heroText}>{title}</Text>
  </View>
);

export default HeroWidget;

const styles = StyleSheet.create({
  heroContainer: {
    backgroundColor: '#2196F3',
    padding: 20,
    borderRadius: 10,
    width: '90%',
    alignItems: 'center',
  },
  heroText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
  },
});
