import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Accueil from "./screens/Accueil";
import RgieGuide from "./screens/RgieGuide";
import Checklist from "./screens/Checklist";
import Calculateur from "./screens/Calculateur";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Accueil">
        <Stack.Screen name="Accueil" component={Accueil} />
        <Stack.Screen name="RgieGuide" component={RgieGuide} options={{ title: "Guide RGIE" }} />
        <Stack.Screen name="Checklist" component={Checklist} options={{ title: "Check-list Conformité" }} />
        <Stack.Screen name="Calculateur" component={Calculateur} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
