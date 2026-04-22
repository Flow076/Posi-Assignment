import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'

const Index = () => {
  return (
    <View style={styles.container}>
      <Image 
        source={require('../../assets/images/memes.jpg')} // change path to your image
        style={styles.image}
      />

      <Text style={styles.boldText}>
        Welcome to P Diddys page
      </Text>
    </View>
  )
}

export default Index

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 300,
    height: 300,
    marginBottom: 20, // space between image and text
    resizeMode: 'contain',
  },
  boldText: {
    fontWeight: 'bold',
    fontSize: 20,
  },
})