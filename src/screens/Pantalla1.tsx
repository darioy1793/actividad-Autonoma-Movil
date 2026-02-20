import React, { useState } from 'react'
import { Text, View } from 'react-native'
import { Title } from '../components/Title'
import { Body } from '../components/Body'
import { Input } from '../components/Input'
import { Button } from '../components/Button'
import { stylesGlobal } from '../theme/appTheme'

interface FormDatos{
  num1:string;
  num2:string;
}

export const Pantalla1 = () => {
  const [formDatos, setformDatos] = useState<FormDatos>({
    num1:'',
    num2:''
  });
  const [result, setResult] = useState<string>();

//funcion para capturar los valores del formulario
const handleChangeValue = (name:string, value:string):void => {
  setformDatos({
    ...formDatos,
    [name]: value
  });
}

//funcion para dividir
const handleDivide = ():void => {
  const num1 = parseFloat(formDatos.num1);
  const num2 = parseFloat(formDatos.num2);

  if (isNaN(num1) || isNaN(num2)) {
    setResult('Por favor ingrese números válidos');
    return;
  }

  if (num2 === 0) {
    if (num1 === 0) {
      setResult('INDETERMINACIÓN');
    } else {
      setResult('NO EXISTE DIVISIÓN PARA CERO');
    }
  } else {
    const division = num1 / num2;
    setResult(`Resultado: ${division}`);
  }
}

  return (
    <View style={stylesGlobal.contenedor}>
     <Title title='Operaciones'/>   
     <Body>
      <Text style={stylesGlobal.welcomeText}>Divisiones</Text>
      <View style={stylesGlobal.inputContainer}>
      <Input placeholder='numero 1' keyboardType='number-pad'
      handleChangeValue={handleChangeValue} name='num1'/>
      <Input placeholder='numero 2' keyboardType='number-pad'
      handleChangeValue={handleChangeValue} name='num2'/>
      </View>
      <Button buttonText='Dividir' onPress={handleDivide}/>
      <Text style={stylesGlobal.welcomeText}>{result}</Text> 
     </Body>
    </View>
  )
}
