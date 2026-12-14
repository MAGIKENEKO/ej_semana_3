import { Image, ImageSourcePropType, StyleSheet, Text, View } from 'react-native'
import React from 'react'

type FotoAlojamientoProps = {
    foto : ImageSourcePropType
}

export default function FotoAlojamiento({foto} : FotoAlojamientoProps) {
  return (
    <Image 
        source={foto}
        style={{ width: "50%", aspectRatio: 1, margin: 5 }}
    />
  )
}

const styles = StyleSheet.create({})