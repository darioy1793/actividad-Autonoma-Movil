import React from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native'
import { stylesGlobal } from '../theme/appTheme'
import { useNavigation } from '@react-navigation/native'
// MaterialIcons from 'react-native-vector-icons/MaterialIcons';



export const Inicio = () => {
    const navigation = useNavigation<any>();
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
        <TouchableOpacity style={stylesGlobal.boton} onPress={()=> navigation.navigate('Pantalla1')}>
            <Text style={stylesGlobal.textButton}>Acceder</Text>
            {/* <MaterialIcons name="arrow-circle-right" size={22} color="#a20a0a" /> */}
        </TouchableOpacity>
     </View>     


   </View>
    
  )
}
