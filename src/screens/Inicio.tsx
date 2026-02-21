import React from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native'
import { stylesGlobal } from '../theme/appTheme'
import { CommonActions, useNavigation } from '@react-navigation/native'




export const Inicio = () => {
    const navigation = useNavigation();
  return (
   <View style={stylesGlobal.contenedor}>
    <View>
        <Text style={stylesGlobal.text}>BIENVENIDO</Text>
    </View>
    <View>
        <Image style={stylesGlobal.imagen}
          source={{
            uri: 'https://utel.mx/blog/wp-content/uploads/2013/04/shutterstock_99308006.jpg',
          }}
        />
    </View>
    <View >
          <Text style={stylesGlobal.text}>Aplicaciones Móviles</Text>
        </View>
    <View>
        <TouchableOpacity style={stylesGlobal.boton} onPress={()=> {navigation.dispatch(CommonActions.navigate('Pantalla1'))}}>
            <Text style={stylesGlobal.textButton}>Acceder</Text>
        </TouchableOpacity>
     </View>     


   </View>
    
  )
}
