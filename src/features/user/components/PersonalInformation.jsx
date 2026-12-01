import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'

import { Card, CardContent, Typography, Box, TextField, Button, Snackbar } from '@mui/material'
import MuiAlert from '@mui/material/Alert'

import { updateUser } from '../slices/userSlice'
import { setCurrentUser } from '../../auth/slices/authSlice'

const PersonalInformation = () => {
  const dispatch = useDispatch()
  const currentUser = useSelector((state) => state.auth.currentUser)

  const [isEditing, setIsEditing] = useState(false)
  const [form, setForm] = useState({
    firstName: currentUser.firstName,
    lastName: currentUser.lastName
  })
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' })

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleCancel = () => {
    setForm({ firstName: currentUser.firstName, lastName: currentUser.lastName })
    setIsEditing(false)
  }

  const handleSave = async () => {
    // Email is the sign-in name, so it stays as it is here
    const user = { ...form, email: currentUser.email }
    const result = await dispatch(updateUser({ userId: currentUser.userId, user }))
    if (updateUser.fulfilled.match(result)) {
      dispatch(setCurrentUser({ ...currentUser, ...form }))
      setIsEditing(false)
      setSnackbar({ open: true, message: 'Info updated successfully', severity: 'success' })
    } else {
      setSnackbar({ open: true, message: 'Could not update your info', severity: 'error' })
    }
  }

  return (
    <Card sx={{ maxWidth: 570, my: 6 }}>
      <CardContent>
        {isEditing ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField label="First Name" name="firstName" value={form.firstName} onChange={handleChange} />
            <TextField label="Last Name" name="lastName" value={form.lastName} onChange={handleChange} />
            <TextField label="Email" value={currentUser.email} disabled />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
              <Button onClick={handleCancel}>Cancel</Button>
              <Button variant="contained" onClick={handleSave}>
                Save
              </Button>
            </Box>
          </Box>
        ) : (
          <>
            <Typography variant="h6" gutterBottom>
              First Name: {currentUser.firstName}
            </Typography>
            <Typography variant="h6" gutterBottom>
              Last Name: {currentUser.lastName}
            </Typography>
            <Typography variant="h6" gutterBottom>
              Email: {currentUser.email}
            </Typography>
            <Button variant="contained" sx={{ mt: 2 }} onClick={() => setIsEditing(true)}>
              Edit
            </Button>
          </>
        )}
      </CardContent>
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar((s) => ({ ...s, open: false }))}>
        <MuiAlert elevation={6} variant="filled" severity={snackbar.severity}>
          {snackbar.message}
        </MuiAlert>
      </Snackbar>
    </Card>
  )
}

export default PersonalInformation
