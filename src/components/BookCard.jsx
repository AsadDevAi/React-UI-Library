import React from 'react'
import { useTranslation } from 'react-i18next'
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Chip,
  Stack
} from '@mui/material'

function BookCard({ item, onOpen, onRemove }) {
  const { t } = useTranslation()

  return (
    <Card sx={{ minHeight: 260, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <CardContent>
        <Stack spacing={1} mb={2}>
          <Typography variant="h6">{t(item.titleKey)}</Typography>
          <Chip label={t(item.authorKey)} size="small" color="primary" />
        </Stack>
        <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
          {t(item.descKey)}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" variant="contained" onClick={() => onOpen(item)}>
          {t('view')}
        </Button>
        <Button size="small" variant="outlined" color="error" onClick={() => onRemove(item)}>
          {t('delete')}
        </Button>
      </CardActions>
    </Card>
  )
}

export default BookCard
