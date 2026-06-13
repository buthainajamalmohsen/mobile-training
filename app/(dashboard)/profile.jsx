import { StyleSheet } from 'react-native'
import ThemedView from '../../components/ThemedView'
import ThemedText from '../../components/ThemedText'
import Spacer from '../../components/Spacer'

export default function Profile() {
  return (
    <ThemedView style={styles.container}>
      <Spacer />
      <ThemedText title style={styles.title}>Movie Fan Profile</ThemedText>
      <ThemedText>your.email@example.com</ThemedText>
      <Spacer height={12} />
      <ThemedText>Share your favorite genre and movie picks.</ThemedText>
    </ThemedView>
  )
}
const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 8 },
})
