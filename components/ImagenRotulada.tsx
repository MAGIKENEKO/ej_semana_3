import {ColorValue, ImageBackground, ImageSourcePropType, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useFonts } from "expo-font";


type ImagenRotuladaProps = {
    foto : ImageSourcePropType,
    texto : string,
    color : ColorValue
}

export default function ImagenRotulada({foto, texto, color} : ImagenRotuladaProps) {
  const [fuenteCargada] = useFonts({
    BebasNeue: require("../assets/BebasNeue-Regular.ttf"),
  })
  if (!fuenteCargada) {
    return null
  }
  return (
    <ImageBackground source={foto} style={styles.estilo}>
        <Text style={[styles.titulo, { color }]}>{texto}</Text>
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
    titulo : {
        fontSize:48,
        fontFamily: "BebasNeue",
        textShadowColor: "#000",
        textShadowOffset: {
            width: 0,
            height: 3,
        },
        textShadowRadius: 4.65,
        elevation: 6,
    },
    estilo : {
        width: "100%",
        height: 200,
        marginVertical: 5,
        justifyContent: "center",
        alignItems: "center",
    }
})