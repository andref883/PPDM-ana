import React from "react";
import {NaavigationContainer} from "@react-navigation/native";
import {createStackNavigator} from "@react-navigation/stack";

import {TelePergaminho} from './src/screens/TelePergaminho';
import {TelePergaminho} from './src/screens/TelePergaminho';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Taverna">
        <Stack.screen
        name="Taverna"
        component={TelePergaminho}
        options={{title: "Nova Missão"}}
        />
      </Stack.Navigator>
      
    </NavigationContainer>
  );
}
