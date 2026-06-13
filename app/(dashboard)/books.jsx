import { FlatList, StyleSheet } from 'react-native'
import ThemedView from '../../components/ThemedView'
import ThemedText from '../../components/ThemedText'
import ThemedCard from '../../components/ThemedCard'
import Spacer from '../../components/Spacer'
import { useMovies } from '../../context/MoviesContext'

export default function Books() {
  const { movies } = useMovies()

  return (
    <ThemedView style={styles.container}>
      <Spacer />
      <ThemedText title style={styles.title}>Your Favorite Movies</ThemedText>
      {movies.length === 0 ? (
        <ThemedText>No movies yet. Add your first favorite!</ThemedText>
      ) : (
        <FlatList
          data={movies}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <ThemedCard style={styles.card}>
              <ThemedText style={styles.movieTitle}>{item.title}</ThemedText>
            </ThemedCard>
          )}
        />
      )}
    </ThemedView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', padding: 24 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 12 },
  list: { width: '100%', paddingTop: 12 },
  card: { marginBottom: 12 },
  movieTitle: { fontSize: 18, fontWeight: '600' },
})
