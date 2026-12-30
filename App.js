import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Dashboard, Inventory, Products, Purchases, Reports, Sales, Settings, Suppliers } from './src/screens';
import { C, Card, Page } from './src/ui';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const header = { headerStyle: { backgroundColor: C.navy }, headerTintColor: '#fff' };
const more = { Purchases, Suppliers, Reports, Settings };

const Menu = ({ navigation }) => <Page>{Object.keys(more).map(n => <Card key={n} title={n} onPress={() => navigation.navigate(n)} />)}</Page>;
const More = () => (
  <Stack.Navigator screenOptions={header}>
    <Stack.Screen name="Menu" component={Menu} options={{ title: 'More' }} />
    {Object.entries(more).map(([n, c]) => <Stack.Screen key={n} name={n} component={c} />)}
  </Stack.Navigator>
);
const tabs = [['Dashboard', Dashboard, 'grid'], ['Products', Products, 'cube'], ['Sales', Sales, 'cart'], ['Inventory', Inventory, 'layers'], ['More', More, 'menu']];

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor={C.navy} />
      <NavigationContainer>
        <Tab.Navigator screenOptions={{ ...header, tabBarActiveTintColor: C.navy }}>
          {tabs.map(([name, component, icon]) => <Tab.Screen key={name} name={name} component={component}
            options={{ headerShown: name !== 'More', tabBarIcon: ({ color, size }) => <Ionicons name={icon} color={color} size={size} /> }} />)}
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
