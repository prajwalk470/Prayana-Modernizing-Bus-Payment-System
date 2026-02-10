import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import Start from "./screens/Start";
import SignIn from "./screens/signIn";
import Login from "./screens/Login";
import FaceScan from "./screens/FaceScan";
import Home from "./screens/Home";
import { UserProvider } from "./context/userContext";
import Payment from "./screens/payment";
import { StripeProvider } from '@stripe/stripe-react-native';
import './main.css'
const Stack = createNativeStackNavigator();
import { LogBox } from 'react-native';
LogBox.ignoreLogs(['Warning: ...']); 
LogBox.ignoreAllLogs();

export default function App() {
  const [isLoading, setIsLoading] = useState(true); 
  const [isLoggedIn, setIsLoggedIn] = useState(false); 

  useEffect(() => {
    const checkToken = async () => {
      try {
        const token = await AsyncStorage.getItem("token");
        if (token) {
          setIsLoggedIn(true);
        } else {
          setIsLoggedIn(false); 
        }
      } catch (error) {
        console.log("Error retrieving token:", error);
      } finally {
        setIsLoading(false); 
      }
    };

    checkToken();
  }, []);

  if (isLoading) {
    return null;
  }
  
  return (
    <StripeProvider
    publishableKey="pk_test_51QCjBSEsAc9b7pOOqlIdKkCqgJzTTEs3KuHzeMum2sR341u6SQ5BHNHxSD5Vn8d8Ja2XaxhcdgQsmVRrxl1GIKfI00vn3j9HXk"
    merchantIdentifier="merchant.identifier" 
    urlScheme="your-url-scheme" 
  >
    <UserProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName={isLoggedIn ? "Home" : "Start"} 
        >
          {/* Home screen */}
          <Stack.Screen
            name="Home"
            component={Home}
            options={{ headerShown: false }}
          />
          
          {/* Start screen */}
          <Stack.Screen
            name="Start"
            component={Start}
            options={{ headerShown: false }}
          />

          {/* Sign In screen */}
          <Stack.Screen
            name="SignIn"
            component={SignIn}
            options={{ headerShown: false }}
          />
          
          {/* Login screen */}
          <Stack.Screen
            name="Login"
            component={Login}
            options={{ headerShown: false }}
          />
          {/* Face Scan */}
          <Stack.Screen
            name="FaceScan"
            component={FaceScan}
            options={{ headerShown: false }}
          />
          {/* payment */}
          <Stack.Screen
            name="Payment"
            component={Payment}
            options={{ headerShown: false }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </UserProvider>
    </StripeProvider>
  );
}
