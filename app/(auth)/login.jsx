import { StyleSheet, Text } from 'react-native'
import { Link } from 'expo-router'
import ThemedView from '../../components/ThemedView'
import ThemedText from '../../components/ThemedText'
import ThemedButton from '../../components/ThemedButton'
import Spacer from '../../components/Spacer'

export default function Login() {
  const handleSubmit = async () => {
    console.log('login submitted')
  }

  return (
    <ThemedView style={styles.container}>
      <Spacer />
      <ThemedText title style={styles.title}>Login to Your Account</ThemedText>
      <Spacer height={80} />
      <ThemedButton onPress={handleSubmit} style={styles.btn}>
        <Text style={{ color: '#f2f2f2', fontSize: 16 }}>Login</Text>
      </ThemedButton>
      <Spacer height={20} />
      <Link href="/register" replace>
        <ThemedText style={{ textAlign: 'center' }}>Register instead</ThemedText>
      </Link>
    </ThemedView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', padding: 24 },
  title: { fontSize: 24, fontWeight: 'bold' },
  btn: { width: '100%' },
})
