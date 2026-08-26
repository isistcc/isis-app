import { useFonts } from 'expo-font'
import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { Text, StyleSheet, TextInput, Pressable, Alert, Image, View } from 'react-native'

export default function RootLayout() {

  const [fontes] = useFonts({
    CormorantGaramondLight: require("@/assets/fonts/CormorantGaramond-Light.ttf"),
    CormorantGaramondRegular: require("@/assets/fonts/CormorantGaramond-Regular.ttf"),
    CormorantGaramondBold: require("@/assets/fonts/CormorantGaramond-Bold.ttf"),
    PoppinsLight: require("@/assets/fonts/Poppins-Light.ttf"),
    PoppinsRegular: require("@/assets/fonts/Poppins-Regular.ttf"),
    PoppinsBold: require("@/assets/fonts/Poppins-Bold.ttf"),
  })

  if (!fontes) {
    console.log('Carregando fontes...')
    return null
  }

  return (
    <SafeAreaProvider>
      <StatusBar style='light' />
      <Stack screenOptions={{headerShown: false}}>
        <Stack.Screen name='index' />
        <Stack.Screen name='novoUsuario' />
      </Stack>
    </SafeAreaProvider>
  )
}
