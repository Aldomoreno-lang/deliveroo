import "./global.css"
import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from "./screens/HomeScreen";
import { HeaderTitle } from "@react-navigation/elements";

export default function App() {
  const Stack = createNativeStackNavigator();

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} options={{
          headerTitle:()=>{
            <Text style={{fontSize:15, fontWeight:"bold", textAlign:"center"}}>
              Home
            </Text>            
          }
        }} />
      </Stack.Navigator>
    </NavigationContainer>
  );

}


