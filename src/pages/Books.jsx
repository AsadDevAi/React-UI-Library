import React, { useEffect, useState } from 'react'
import { books as booksData } from '../services/books'
import BookCard from '../components/BookCard'
import {
  Box,
  Grid,
  Typography,
  CircularProgress,
  Card,
  CardContent,
  Skeleton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button
} from '@mui/material'
import { useTranslation } from 'react-i18next'

function Books() {
  const { t } = useTranslation()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)
  const [confirmOpen, setConfirmOpen] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setItems(booksData)
      setLoading(false)
    }, 650)
    return () => clearTimeout(timer)
  }, [])

  const handleOpen = (item) => setSelected(item)
  const handleClose = () => setSelected(null)
  const handleDelete = (item) => {
    setSelected(item)
    setConfirmOpen(true)
  }

  const confirmDelete = () => {
    setItems((prev) => prev.filter((book) => book.id !== selected?.id))
    setConfirmOpen(false)
    setSelected(null)
  }

  return (
    <Box sx={{ mt: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', mb: 3 }}>
        <Typography variant="h4">{t('books')}</Typography>
        {loading && <CircularProgress color="primary" />}
      </Box>

      {loading ? (
        <Grid container spacing={3}>
          {[...Array(3)].map((_, index) => (
            <Grid item xs={12} md={6} lg={4} key={index}>
              <Card sx={{ bgcolor: 'background.paper' }}>
                <Skeleton variant="rectangular" height={160} />
                <CardContent>
                  <Skeleton width="60%" height={32} sx={{ mb: 1 }} />
                  <Skeleton width="40%" height={24} sx={{ mb: 2 }} />
                  <Skeleton width="90%" height={18} sx={{ mb: 1 }} />
                  <Skeleton width="80%" height={18} />
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Grid container spacing={3}>
          {items.map((item) => (
            <Grid item xs={12} md={6} lg={4} key={item.id}>
              <BookCard item={item} onOpen={handleOpen} onRemove={handleDelete} />
            </Grid>
          ))}
        </Grid>
      )}

      <Dialog open={Boolean(selected) && !confirmOpen} onClose={handleClose}>
        <DialogTitle>{selected ? t(selected.titleKey) : ''}</DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {selected ? t(selected.descKey) : ''}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>{t('close')}</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
        <DialogTitle>{t('delete_confirm_title')}</DialogTitle>
        <DialogContent>
          <Typography>{t('delete_confirm_text')}</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)}>{t('cancel')}</Button>
          <Button variant="contained" color="error" onClick={confirmDelete}>
            {t('delete')}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default Books
