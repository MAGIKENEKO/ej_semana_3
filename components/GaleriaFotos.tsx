import { FlatList, ImageSourcePropType, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import FotoGaleria from './FotoGaleria'

type GaleríaFotosProps = {
    fotos : ImageSourcePropType []
}

export default function GaleriaFotos({fotos} : GaleríaFotosProps) {
  return (
    <View style={{height:300}}>
        <FlatList 
            data={fotos}
            keyExtractor={(_, index) => index.toString()}
            renderItem={({ item }) => <FotoGaleria foto={item} />}
            horizontal={true}  
        />
    </View>
  )
}

const styles = StyleSheet.create({})