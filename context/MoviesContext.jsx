import { createContext, useContext, useState } from 'react'

const MoviesContext = createContext(null)

export const MoviesProvider = ({ children }) => {
  const [movies, setMovies] = useState([])

  const addMovie = title => {
    const trimmed = title.trim()
    if (!trimmed) return
    setMovies(prev => [{ id: Date.now().toString(), title: trimmed }, ...prev])
  }

  return (
    <MoviesContext.Provider value={{ movies, addMovie }}>
      {children}
    </MoviesContext.Provider>
  )
}

export const useMovies = () => {
  const context = useContext(MoviesContext)
  if (!context) {
    throw new Error('useMovies must be used within MoviesProvider')
  }
  return context
}
