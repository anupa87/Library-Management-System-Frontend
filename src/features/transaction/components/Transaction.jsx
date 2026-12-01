import { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Box, Snackbar, ToggleButton, Typography } from '@mui/material'
import MuiAlert from '@mui/material/Alert'

import { borrowBook, returnBook, getAllTransactions } from '../slices/transactionSlice'
import { selectCurrentUser } from '../../auth/slices/authSlice'
import { getBookById } from '../../book/slices/bookSlice'

// Borrow / return button on a book's page
const Transaction = () => {
  const dispatch = useDispatch()
  const currentUser = useSelector(selectCurrentUser)
  const selectedBook = useSelector((state) => state.books.selectedBook)
  const transactions = useSelector((state) => state.transactions.transactions)
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' })

  useEffect(() => {
    dispatch(getAllTransactions())
  }, [dispatch])

  // The signed-in user's open loan for this book, if any
  const myLoan = transactions.find(
    (t) =>
      t.status === 'BORROWED' &&
      t.book?.bookId === selectedBook.bookId &&
      t.user?.userId === currentUser?.userId
  )

  const refresh = () => {
    dispatch(getAllTransactions())
    dispatch(getBookById(selectedBook.bookId))
  }

  const notify = (message, severity = 'success') => setSnackbar({ open: true, message, severity })

  const handleBorrow = async () => {
    const result = await dispatch(borrowBook({ bookId: selectedBook.bookId }))
    if (borrowBook.fulfilled.match(result)) {
      notify('Book borrowed successfully')
    } else {
      notify('Failed to borrow book. Please try again.', 'error')
    }
    refresh()
  }

  const handleReturn = async () => {
    const result = await dispatch(returnBook({ transactionId: myLoan.transactionId }))
    if (returnBook.fulfilled.match(result)) {
      notify('Book returned successfully')
    } else {
      notify('Failed to return book. Please try again.', 'error')
    }
    refresh()
  }

  let action
  if (myLoan) {
    action = (
      <ToggleButton color="secondary" value="return" onClick={handleReturn}>
        Return
      </ToggleButton>
    )
  } else if (selectedBook.status === 'AVAILABLE') {
    action = (
      <ToggleButton color="primary" value="borrow" onClick={handleBorrow}>
        Borrow
      </ToggleButton>
    )
  } else {
    action = <Typography>This book is currently on loan.</Typography>
  }

  return (
    <Box mt={2} display="flex" justifyContent="flex-end">
      {action}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar((s) => ({ ...s, open: false }))}>
        <MuiAlert severity={snackbar.severity} elevation={6} variant="filled">
          {snackbar.message}
        </MuiAlert>
      </Snackbar>
    </Box>
  )
}

export default Transaction
