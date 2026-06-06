import React from 'react'
import { useTranslation } from 'react-i18next'
import { Box, Typography, Link } from '@mui/material'

function Home({ onNavigate }) {
  const { t } = useTranslation()

  return (
    <Box sx={{ textAlign: 'center', color: 'white', pt: 6 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        {t('welcome')}
      </Typography>
      <Typography variant="body1" sx={{ opacity: 0.88, mb: 4 }}>
        {t('browse')}
      </Typography>
      <Link
        component="button"
        underline="hover"
        color="primary"
        onClick={() => onNavigate('books')}
        sx={{ fontSize: '1rem' }}
      >
        {t('view_books')}
      </Link>
    </Box>
  )
}

export default Home
