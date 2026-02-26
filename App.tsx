import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { RootStackParamList } from "./src/types/navigation";
import { AuthProvider }  from "./src/context/AuthContext";

///Import your screens here
import SplashScreen from "./src/screens/SplashScreen";
import LoginScreen from "./src/screens/LoginScreen";
import ProfileScreen from "./src/screens/ProfileScreen";
import RegisterScreen from "./src/screens/RegisterScreen";

const Stack = createStackNavigator<RootStackParamList>();

const App = () => {
  return (
    <AuthProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Splash" screenOptions = {{ headerShown: false }}>
          <Stack.Screen name = "Splash" component = {SplashScreen} />
          <Stack.Screen name = "Login" component = {LoginScreen} />
          <Stack.Screen name = "Register" component = {RegisterScreen} />
          <Stack.Screen name = "Profile" component = {ProfileScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </AuthProvider>
  );
};


export default App;