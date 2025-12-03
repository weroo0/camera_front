import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Register from './Register';
import Search from './Search';
import { NavigationContainer } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import FontAwesome from '@expo/vector-icons/FontAwesome';







const Tab = createBottomTabNavigator();



export default function Navigator() {
  return (
    <NavigationContainer>
        <Tab.Navigator>
            <Tab.Screen name="Register" component={Register} options={{tabBarIcon: ({focused}) => (
                <FontAwesome6 name="add" size={24} color={focused ? "black" : "gray"}/>
            )}}/>
            <Tab.Screen name="Search" component={Search} options={{tabBarIcon: ({focused}) => (
                <FontAwesome name="search" size={24} color={focused ? "black" : "gray"}/>
            )}}/>
        </Tab.Navigator>
    </NavigationContainer>
  )
}

