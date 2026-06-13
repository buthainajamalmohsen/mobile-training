// If you don't have logo images yet, render a styled Text placeholder instead
import { Text, useColorScheme } from 'react-native'
import { Colors } from '../constants/Colors'

const ThemedLogo = () => {
  const colorScheme = useColorScheme()
  const theme = Colors[colorScheme] ?? Colors.light
  return (
    <Text style={{ fontSize: 32, fontWeight: 'bold', color: Colors.primary }}>
      🎬 MoviePicker
    </Text>
  )
}
export default ThemedLogo
