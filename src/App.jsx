import { useState } from 'react'
import { 
  Button, 
  TextField, 
  Container, 
  Typography, 
  Box, 
  Paper,
  Snackbar,
  Alert,
  ThemeProvider,
  createTheme,
  CssBaseline,
  useMediaQuery
} from '@mui/material'
import { Send } from '@mui/icons-material'
import './App.css'

function App() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    mensagem: ''
  })
  const [openSnackbar, setOpenSnackbar] = useState(false)

  const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)')

  const theme = createTheme({
    palette: {
      mode: prefersDarkMode ? 'dark' : 'light',
      primary: {
        main: prefersDarkMode ? '#90caf9' : '#1976d2',
        light: prefersDarkMode ? '#bbdefb' : '#42a5f5',
        dark: prefersDarkMode ? '#64b5f6' : '#1565c0',
      },
      secondary: {
        main: prefersDarkMode ? '#f48fb1' : '#dc004e',
      },
      background: {
        default: prefersDarkMode ? '#121212' : '#f5f5f5',
        paper: prefersDarkMode ? '#1e1e1e' : '#ffffff',
      },
      text: {
        primary: prefersDarkMode ? '#ffffff' : '#000000',
        secondary: prefersDarkMode ? '#b0b0b0' : '#666666',
      }
    },
    typography: {
      fontFamily: 'Roboto, Arial, sans-serif',
      h4: {
        fontWeight: 700,
      },
    },
    shape: {
      borderRadius: 12,
    },
    components: {
      MuiTextField: {
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: 12,
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-1px)',
                boxShadow: prefersDarkMode 
                  ? '0 4px 12px rgba(255, 255, 255, 0.1)' 
                  : '0 4px 12px rgba(0, 0, 0, 0.1)',
              },
            },
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            textTransform: 'none',
            fontWeight: 600,
            transition: 'all 0.3s ease',
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: prefersDarkMode 
                ? '0 6px 20px rgba(144, 202, 249, 0.4)' 
                : '0 6px 20px rgba(25, 118, 210, 0.4)',
            },
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            borderRadius: 16,
            transition: 'all 0.3s ease',
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: prefersDarkMode 
                ? '0 12px 40px rgba(255, 255, 255, 0.1)' 
                : '0 12px 40px rgba(0, 0, 0, 0.15)',
            },
          },
        },
      },
    },
  })

  const handleInputChange = (field) => (event) => {
    setFormData(prev => ({
      ...prev,
      [field]: event.target.value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Dados do formulário:', formData)
    setOpenSnackbar(true)
  }

  const isFormValid = formData.nome && formData.email && formData.mensagem

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box 
        className="app-container"
        sx={{
          background: prefersDarkMode 
            ? 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)'
            : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          minHeight: '100vh',
          py: { xs: 2, sm: 4 },
          position: 'relative'
        }}
      >
        <Container maxWidth="md">
          <Paper 
            elevation={8} 
            className="form-paper"
            sx={{
              p: { xs: 3, sm: 4, md: 5 },
              mt: { xs: 2, sm: 4 },
              borderRadius: 4,
              background: prefersDarkMode 
                ? 'rgba(30, 30, 30, 0.95)' 
                : 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(10px)',
              border: `1px solid ${prefersDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.2)'}`,
            }}
          >
            <Typography 
              variant="h4" 
              component="h1"
              gutterBottom
              align="center"
              sx={{
                fontSize: { xs: '1.75rem', sm: '2.125rem' },
                fontWeight: 'bold',
                color: 'primary.main',
                mb: { xs: 2, sm: 3 }
              }}
            >
              Formulário de Contato
            </Typography>
            
            <Typography 
              variant="body1" 
              align="center" 
              color="text.secondary"
              sx={{ mb: { xs: 3, sm: 4 } }}
            >
              Entre em contato conosco. Responderemos em breve!
            </Typography>

            <Box 
              component="form" 
              onSubmit={handleSubmit}
              sx={{ width: '100%' }}
            >
              <TextField
                label="Nome Completo"
                variant="outlined"
                fullWidth
                required
                value={formData.nome}
                onChange={handleInputChange('nome')}
                margin="normal"
                sx={{ mb: 2 }}
              />
              
              <TextField
                label="E-mail"
                type="email"
                variant="outlined"
                fullWidth
                required
                value={formData.email}
                onChange={handleInputChange('email')}
                margin="normal"
                sx={{ mb: 2 }}
              />
              
              <TextField
                label="Mensagem"
                variant="outlined"
                fullWidth
                required
                multiline
                rows={4}
                value={formData.mensagem}
                onChange={handleInputChange('mensagem')}
                margin="normal"
                sx={{ mb: 3 }}
              />
              
              <Button
                type="submit"
                variant="contained"
                color="primary"
                size="large"
                fullWidth
                disabled={!isFormValid}
                endIcon={<Send />}
                sx={{
                  py: { xs: 1.5, sm: 2 },
                  fontSize: { xs: '1rem', sm: '1.1rem' },
                  fontWeight: 'bold',
                }}
              >
                Enviar Mensagem
              </Button>
            </Box>
          </Paper>

          <Snackbar 
            open={openSnackbar} 
            autoHideDuration={6000} 
            onClose={() => setOpenSnackbar(false)}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
          >
            <Alert 
              onClose={() => setOpenSnackbar(false)} 
              severity="success"
              variant="filled"
              sx={{ borderRadius: 2 }}
            >
              Mensagem enviada com sucesso!
            </Alert>
          </Snackbar>
        </Container>
      </Box>
    </ThemeProvider>
  )
}

export default App
