import { StyleSheet } from 'react-native';


export const stylesGlobal = StyleSheet.create({
    contenedor: {
    flex: 1,
   backgroundColor: '#060606',
   justifyContent: 'center',
   alignItems: 'center',
    

   
  },
   imagen: {
    width: 500,
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
    borderRadius: 20,
    shadowColor:'#941212',
    borderWidth: 4,
    borderColor: '#FFFFFF',
    elevation: 10,
 
  },
    boton: {
    backgroundColor: '#060606',
    borderRadius: 10,
    //marginTop: 22,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderWidth: 3,
    borderColor: 'rgba(223, 20, 20, 0.5)',
  },
  text:{
    fontSize: 30,
    color: '#e1dcd8',
    fontWeight: '900',
    marginBottom:30,
    justifyContent:'center',
    textAlign:'center'
  },
   textButton:{
    fontSize: 20,
    color: '#a20a0a',
    fontWeight: '900',
    justifyContent:'center',
    textAlign:'center',
    marginHorizontal:10
  },
  

})