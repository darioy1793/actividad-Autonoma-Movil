import { createStackNavigator } from '@react-navigation/stack';
import { Inicio } from '../screens/Inicio';
import { Pantalla1 } from '../screens/Pantalla1';


const Stack = createStackNavigator();

export const StackNavigator=()=> {
  return (
    <Stack.Navigator screenOptions={{cardStyle:{borderStartColor:'#de1b1b'}}}> 
      <Stack.Screen name="Home" options={{headerShown:false}} component={Inicio} />
      <Stack.Screen name="Pantalla1"  options={{ title: 'Operaciones' }}  component={Pantalla1} />
      
    </Stack.Navigator>
  )
} 