import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StyleSheet, Text } from 'react-native';
import { HomeScreen } from '../screens/HomeScreen';
import { HikeListScreen } from '../screens/HikeListScreen';
import { PlaceholderScreen } from '../screens/PlaceholderScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { HikeFormScreen } from '../screens/HikeFormScreen';
import { ConfirmHikeScreen } from '../screens/ConfirmHikeScreen';
import { HikeDetailsScreen } from '../screens/HikeDetailsScreen';
import { RootStackParamList, TabParamList } from '../types/navigation';
import { colors } from '../theme';
const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();
const icon = (letter: string) =>
  function TabIcon({ color }: { color: string }) {
    return <Text style={[styles.icon, { color }]}>{letter}</Text>;
  };
const HomeIcon = icon('\u2302'),
  HikesIcon = icon('\u2667'),
  MapIcon = icon('\u2316'),
  SearchIcon = icon('\u2315'),
  SettingsIcon = icon('\u2699');
const MapTab = () => <PlaceholderScreen kind="Map" />;
const SearchTab = () => <PlaceholderScreen kind="Search" />;
function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: colors.white,
        headerTitleStyle: { fontWeight: '700' },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: { height: 64, paddingBottom: 7, paddingTop: 5, backgroundColor: colors.white },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'M-Hike', tabBarIcon: HomeIcon }}
      />
      <Tab.Screen name="Hikes" component={HikeListScreen} options={{ tabBarIcon: HikesIcon }} />
      <Tab.Screen name="Map" component={MapTab} options={{ tabBarIcon: MapIcon }} />
      <Tab.Screen name="Search" component={SearchTab} options={{ tabBarIcon: SearchIcon }} />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ tabBarIcon: SettingsIcon }}
      />
    </Tab.Navigator>
  );
}
export function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: colors.primary },
          headerTintColor: colors.white,
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} />
        <Stack.Screen
          name="HikeForm"
          component={HikeFormScreen}
          options={({ route }) => ({ title: route.params?.hikeId ? 'Edit hike' : 'Plan a hike' })}
        />
        <Stack.Screen
          name="ConfirmHike"
          component={ConfirmHikeScreen}
          options={{ title: 'Confirm hike details', gestureEnabled: false }}
        />
        <Stack.Screen
          name="HikeDetails"
          component={HikeDetailsScreen}
          options={{ title: 'Hike details' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
const styles = StyleSheet.create({ icon: { fontSize: 18, fontWeight: '800' } });
