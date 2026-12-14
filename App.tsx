import { ScrollView, StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import { TEMA_CLARO } from './themes/TemaClaro';
import { TEMA_OSCURO } from './themes/TemaOscuro';
import Cabecera from './components/Cabecera';
import Titulo from './components/Titulo';
import GaleriaFotos from './components/GaleriaFotos';
import GaleriaRutas from './components/GaleriaRutas';
import GaleriaAlojamientos from './components/GaleriaAlojamientos';


export default function App() {
  const LISTA_ACTIVIDADES = [
    require("./assets/actividad1.jpg"),
    require("./assets/actividad2.jpg"),
    require("./assets/actividad3.jpg"),
    require("./assets/actividad4.jpg"),
    require("./assets/actividad5.jpg"),
  ]
  const RUTAS = {
    "Albaicín": require("./assets/mejores1.jpg"),
    "Sacromonte": require("./assets/mejores2.jpg"),
    "El Centro": require("./assets/mejores3.jpg"),
  }
  const LISTA_ALOJAMIENTOS = [
    require("./assets/alojamiento1.jpg"),
    require("./assets/alojamiento2.jpg"),
    require("./assets/alojamiento3.jpg"),
    require("./assets/alojamiento4.jpg"),
  ];
  const esquema = useColorScheme();
  console.log("Tema del dispositivo: ", esquema)
  const temaActivo = esquema === "light" ? TEMA_CLARO : TEMA_OSCURO;
  return (
    <View style={[styles.contenedorPrincipal, { backgroundColor: temaActivo.colorFondo }]}>
      <ScrollView>
      <Cabecera tema={esquema}></Cabecera>
      <View style={styles.contenedorSecundario}>
        <Titulo texto='Qué hacer en Granada' color={temaActivo.colorTitulo}></Titulo>
        <GaleriaFotos fotos={LISTA_ACTIVIDADES}/>
        <Titulo texto='Las mejores rutas' color={temaActivo.colorTitulo}></Titulo>
        <GaleriaRutas fotos={RUTAS} color={temaActivo.colorTextoFoto}/>
        <Titulo texto='Los mejores alojamientos' color={temaActivo.colorTitulo}></Titulo>
        <GaleriaAlojamientos fotos={LISTA_ALOJAMIENTOS}/>
      </View>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
    contenedorPrincipal : {
        flex:1,
    },
    contenedorSecundario : {
        flex:1,
        padding:15
    }
})