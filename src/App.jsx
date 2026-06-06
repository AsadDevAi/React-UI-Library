import React, { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar/Navbar'
import Home from './pages/Home'
import Books from './pages/Books'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import Container from '@mui/material/Container'

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#4f46e5' },
    background: { default: '#0f1724', paper: '#111827' }
  },
  typography: {
    fontFamily: ['Inter', 'Roboto', 'sans-serif'].join(',')
  }
})

function App() {
  const [page, setPage] = useState('home')

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div className="app">
        <header className="header">
          <Navbar onNavigate={setPage} current={page} />
        </header>

        <Container maxWidth="lg" sx={{ py: 3 }}>
          {page === 'home' && <Home onNavigate={setPage} />}
          {page === 'books' && <Books />}
        </Container>
      </div>
    </ThemeProvider>
  )
}

export default App
