
import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

import {
  NavigationContainer,
  DefaultTheme,
} from '@react-navigation/native';

import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack';

import {
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';

import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';

// Import screens
import DashboardScreen from './src/screens/DashboardScreen';
import ScheduleScreen from './src/screens/ScheduleScreen';
import ActivityDetailsScreen from './src/screens/ActivityDetailsScreen';

// Import sample data
import { volunteers } from './src/data/volunteers';
import { shifts as initialShifts } from './src/data/shifts';

// Import theme
import { colors } from './src/theme/colors';

//import bookshifts
import {
  bookShift,
  cancelShift,
} from './src/utils/booking';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Application navigation theme
const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.primary,
    background: colors.background,
    card: colors.surface,
    text: colors.text,
    border: colors.border,
    notification: colors.warning,
  },
};

// Bottom tab navigation
function MainTabs({
  shifts,
  activeVolunteer,
  setActiveVolunteer,
}) {
  return (
    <Tab.Navigator
      initialRouteName="Dashboard"
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,

        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          paddingTop: 6,
        },

        tabBarItemStyle: {
          minHeight: 48,
          minWidth: 48,
        },

        tabBarLabelStyle: {
          fontSize: 16,
          fontWeight: '500',
        },

        tabBarAllowFontScaling: true,

        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Dashboard') {
            iconName = focused
              ? 'home'
              : 'home-outline';
          } else {
            iconName = focused
              ? 'calendar'
              : 'calendar-outline';
          }

          return (
            <Ionicons
              name={iconName}
              size={size}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen name="Dashboard">
        {(props) => (
          <DashboardScreen
            {...props}
            shifts={shifts}
            activeVolunteer={activeVolunteer}
            setActiveVolunteer={setActiveVolunteer}
          />
        )}
      </Tab.Screen>

      <Tab.Screen name="Schedule">
        {(props) => (
          <ScheduleScreen
            {...props}
            shifts={shifts}
            activeVolunteer={activeVolunteer}
          />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

// Main application
export default function App() {

  const [shifts, setShifts] = useState(initialShifts);

  const [activeVolunteer, setActiveVolunteer] =
    useState(volunteers[0]);
  
// Handle booking requests
const handleBooking = (shiftId) => {
  const result = bookShift(
    shifts,
    shiftId,
    activeVolunteer
  );

  if (result.success) {
    setShifts(result.shifts);
  }

  return result;
};

// Handle confirmed cancellation requests
const handleCancellation = (shiftId) => {
  const result = cancelShift(
    shifts,
    shiftId,
    activeVolunteer
  );

  if (result.success) {
    setShifts(result.shifts);
  }

  return result;
};


  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />

      <NavigationContainer theme={navigationTheme}>
        <Stack.Navigator
          initialRouteName="Main"
          screenOptions={{
            headerStyle: {
              backgroundColor: colors.surface,
            },

            headerTintColor: colors.primary,

            headerTitleStyle: {
              fontSize: 18,
              fontWeight: '600',
              color: colors.text,
            },

            headerShadowVisible: false,

            contentStyle: {
              backgroundColor: colors.background,
            },
          }}
        >
          <Stack.Screen
            name="Main"
            options={{ headerShown: false }}
          >
            {() => (
              <MainTabs
                shifts={shifts}
                activeVolunteer={activeVolunteer}
                setActiveVolunteer={setActiveVolunteer}
              />
            )}
          </Stack.Screen>

          <Stack.Screen
            name="ActivityDetails"
            options={{
              title: 'Activity details',
              headerBackButtonDisplayMode: 'minimal',
            }}
          >
            {(props) => (
              <ActivityDetailsScreen
                {...props}
                shifts={shifts}
                activeVolunteer={activeVolunteer}
                onBook={handleBooking}
                onCancel={handleCancellation}
              />
            )}
          </Stack.Screen>
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
