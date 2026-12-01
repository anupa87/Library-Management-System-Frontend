import { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'

import {
  Box,
  Typography,
  TableContainer,
  Paper,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Button,
  Snackbar,
  CircularProgress
} from '@mui/material'
import MuiAlert from '@mui/material/Alert'

import { getAllTransactions, returnBook } from '../slices/transactionSlice'

const LOAN_DAYS = 30

const MyTransactions = () => {
  const dispatch = useDispatch()

  const transactions = useSelector((state) => state.transactions.transactions)
  const status = useSelector((state) => state.transactions.status)
  const error = useSelector((state) => state.transactions.error)
  const [isSnackbarOpen, setIsSnackbarOpen] = useState(false)

  useEffect(() => {
    dispatch(getAllTransactions())
  }, [dispatch])

  // The API only returns the signed-in user's loans; show the ones not yet returned
  const filteredTransactions = transactions.filter((t) => t.status === 'BORROWED')

  const getReturnDate = (borrowedDate) => {
    const due = new Date(borrowedDate)
    due.setDate(due.getDate() + LOAN_DAYS)
    return due.toISOString().split('T')[0]
  }

  const handleReturn = async (transactionId) => {
    await dispatch(returnBook({ transactionId }))
    dispatch(getAllTransactions())
    setIsSnackbarOpen(true)
  }

  if (status === 'loading' && transactions.length === 0) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="50vh">
        <CircularProgress />
      </Box>
    )
  }

  if (status === 'failed') {
    return (
      <Typography variant="body1" color="error">
        Error: {error}
      </Typography>
    )
  }

  return (
    <TableContainer component={Paper} style={{ minHeight: 200 }}>
      {filteredTransactions.length === 0 ? (
        <Box display="flex" justifyContent="center" alignItems="center" sx={{ mt: 8 }}>
          <Typography variant="h5" color="secondary" align="center">
            You don't have any active transaction
          </Typography>
        </Box>
      ) : (
        <Table sx={{ minWidth: 650 }} aria-label="Transaction table">
          <TableHead sx={{ backgroundColor: 'secondary.main' }}>
            <TableRow>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Book</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Borrowed Date</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Return Date</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Status</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredTransactions.map((transaction) => (
              <TableRow key={transaction.transactionId}>
                <TableCell>{transaction.book.title}</TableCell>
                <TableCell>{transaction.borrowedDate}</TableCell>
                <TableCell>{getReturnDate(transaction.borrowedDate)}</TableCell>
                <TableCell>
                  {getReturnDate(transaction.borrowedDate) < new Date().toISOString().split('T')[0] ? (
                    <span style={{ color: 'red' }}>OVERDUE</span>
                  ) : (
                    <span style={{ color: 'green' }}>VALID</span>
                  )}
                </TableCell>
                <TableCell>
                  <Button
                    variant="contained"
                    onClick={() => handleReturn(transaction.transactionId)}>
                    RETURN
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
      <Snackbar
        open={isSnackbarOpen}
        autoHideDuration={3000}
        onClose={() => setIsSnackbarOpen(false)}>
        <MuiAlert elevation={6} variant="filled" severity="success">
          Book returned successfully!
        </MuiAlert>
      </Snackbar>
    </TableContainer>
  )
}

export default MyTransactions
