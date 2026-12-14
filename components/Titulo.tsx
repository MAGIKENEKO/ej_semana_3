import { ColorValue, StyleSheet, Text, View } from 'react-native'
import React from 'react'

type TituloProps = {
    texto : string,
    color : ColorValue
}

export default function Titulo({texto, color} : TituloProps) {
  return (
    <Text style={{fontSize:24, fontWeight:"bold", marginVertical:20, color}}>{texto}</Text>
  )
}

const styles = StyleSheet.create({})