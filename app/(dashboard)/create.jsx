import { StyleSheet, TextInput, View } from 'react-native'
import { useState } from 'react'
import ThemedView from '../../components/ThemedView'
import ThemedText from '../../components/ThemedText'
import ThemedButton from '../../components/ThemedButton'
import Spacer from '../../components/Spacer'
import { useMovies } from '../../context/MoviesContext'

export default function Create() {
  const [title, setTitle] = useState('')
  const { addMovie } = useMovies()

  const handleSubmit = () => {
    addMovie(title)
    setTitle('')
  }

  return (
    <ThemedView style={styles.container}>
      <Spacer />
      <ThemedText title style={styles.title}>Add a Movie</ThemedText>
      <ThemedText style={styles.subtitle}>Enter the name of your favorite film.</ThemedText>
      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="Movie title"
        placeholderTextColor="#999"
        style={styles.input}
      />
      <ThemedButton onPress={handleSubmit} style={styles.btn}>
        <ThemedText style={styles.btnText}>Add Movie</ThemedText>
      </ThemedButton>
    </ThemedView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', padding: 24 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 8 },
  subtitle: { fontSize: 16, marginBottom: 20, textAlign: 'center' },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 14,
    marginBottom: 20,
    color: '#000',
    backgroundColor: '#fff',
  },
  btn: { width: '100%' },
  btnText: { color: '#fff', fontSize: 16 },
})
