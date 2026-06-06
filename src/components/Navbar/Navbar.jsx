import React from 'react'
import { useTranslation } from 'react-i18next'
import i18n from '../../i18n'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'

function Navbar({ onNavigate, current }) {
  const { t } = useTranslation()

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang)
    localStorage.setItem('language', lang)
  }

  return (
    <AppBar position="static" color="transparent" elevation={0} sx={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
      <Toolbar sx={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Typography variant="h6" component="div">
            {t('library')}
          </Typography>
          <Stack direction="row" spacing={1}>
            <Button color={current === 'home' ? 'primary' : 'inherit'} onClick={() => onNavigate('home')} sx={{ textTransform: 'none' }}>
              {t('home')}
            </Button>
            <Button color={current === 'books' ? 'primary' : 'inherit'} onClick={() => onNavigate('books')} sx={{ textTransform: 'none' }}>
              {t('books')}
            </Button>
          </Stack>
        </Box>

        <Stack direction="row" spacing={1} alignItems="center">
          <Stack direction="row" spacing={0.5}>
            <Button color="inherit" size="small" onClick={() => changeLanguage('uz')}>
              UZ
            </Button>
            <Button color="inherit" size="small" onClick={() => changeLanguage('en')}>
              EN
            </Button>
            <Button color="inherit" size="small" onClick={() => changeLanguage('ru')}>
              RU
            </Button>
          </Stack>
          <Button variant="outlined" color="primary" size="small">
            {t('logout')}
          </Button>
        </Stack>
      </Toolbar>
    </AppBar>
  )
}

export default Navbar
