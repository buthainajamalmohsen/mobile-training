import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { Colors } from '../constants/Colors'
import { MoviesProvider } from '../context/MoviesContext'
import { UserProvider } from '../contexts/UserContext'
// Initialize Firebase (web) — keeps Firebase ready for use in services
import '../services/firebase'

export default function RootLayout() {
  const theme = Colors.dark

  return (
    <UserProvider>
      <MoviesProvider>
        <>
          <StatusBar style="light" />
          <Stack
            screenOptions={{
              headerStyle: { backgroundColor: theme.navBackground },
              headerTintColor: theme.title,
            }}
          >
            <Stack.Screen name="index" options={{ title: 'MoviePicker' }} />
            <Stack.Screen name="(auth)" options={{ headerShown: false }} />
            <Stack.Screen name="(dashboard)" options={{ headerShown: false }} />
          </Stack>
        </>
      </MoviesProvider>
    </UserProvider>
  )
}
