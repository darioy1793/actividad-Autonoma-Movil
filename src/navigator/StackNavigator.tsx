import { createStackNavigator } from '@react-navigation/stack';
import { Inicio } from '../screens/Inicio';
import { Pantalla1 } from '../screens/Pantalla1';


const Stack = createStackNavigator();

export const StackNavigator=()=> {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={Inicio} />
      <Stack.Screen name="Pantalla1" component={Pantalla1} />
      
    </Stack.Navigator>
  )
}