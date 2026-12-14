import { FlatList, ImageSourcePropType, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import FotoAlojamiento from './FotoAlojamiento'

type GaleriaAlojamientosProps = {
    fotos : ImageSourcePropType []
}

export default function GaleriaAlojamientos({fotos} : GaleriaAlojamientosProps) {
  return (
    <FlatList 
        data={fotos}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => <FotoAlojamiento foto={item} />}
        numColumns={2}
        scrollEnabled={false}
    />
  )
}

const styles = StyleSheet.create({})