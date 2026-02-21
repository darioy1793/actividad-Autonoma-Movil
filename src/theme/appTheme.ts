import { StyleSheet } from 'react-native';


export const stylesGlobal = StyleSheet.create({
    contenedor: {
    flex: 1,
   backgroundColor: '#0c1727',
   justifyContent: 'center',
   alignItems: 'center',
   borderRadius:10
    

   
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
    backgroundColor: '#18383f',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderWidth: 3,
    borderColor: '#ffffff',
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
    color: '#9c9090',
    fontWeight: '900',
    justifyContent:'center',
    textAlign:'center',
    marginHorizontal:10
  },
  containerBody:{
    backgroundColor: '#11242f',
    padding: 20,
    alignItems: 'center',
    width: '100%',
    height: '100%',
    borderRadius:10
  },
  button: {
    backgroundColor: '#a20a0a',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginTop: 20,
    width: '80%',
    alignItems: 'center',
  },
  buttonText:{
    textAlign:'center',
    fontSize: 18,
    color:'#ffffff',
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#e1dad8',
    borderRadius: 5,
    padding: 10,
    marginVertical: 10,
    width: '80%',
    backgroundColor: '#535050',
    color: '#e1dcd8',
    fontSize: 16,
  },
  title: {
    fontSize: 28,
    color: '#acb4ac',
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 30,
  },
  welcomeText: {
    fontSize: 24,
    color: '#e1dcd8',
    textAlign: 'center',
    marginBottom: 20,
    marginTop:20,
  
  },
  inputContainer: {
    width: '100%',
    alignItems: 'center',
  },
})