import { useState } from 'react'

import { Box, Typography, Card, CardActionArea, CardContent, Dialog } from '@mui/material'
import AddIcon from '@mui/icons-material/Add'

import AddUser from '../features/user/components/AddUser'
import AddAuthor from '../features/author/components/AddAuthor'
import AddCategory from '../features/category/components/AddCategory'
import AddBook from '../features/book/components/AddBook'

const Cards = () => {
  const [openUserModal, setOpenUserModal] = useState(false)
  const [openAuthorModal, setOpenAuthorModal] = useState(false)
  const [openCategoryModal, setOpenCategoryModal] = useState(false)
  const [openBookModal, setOpenBookModal] = useState(false)

  const handleAddUser = () => {
    setOpenUserModal(true)
  }

  const handleAddAuthor = () => {
    setOpenAuthorModal(true)
  }

  const handleAddCategory = () => {
    setOpenCategoryModal(true)
  }

  const handleAddBook = () => {
    setOpenBookModal(true)
  }

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5, ml: 8, mb: 2 }}>
      {[
        ['Add Users', handleAddUser],
        ['Add Authors', handleAddAuthor],
        ['Add Categories', handleAddCategory],
        ['Add Books', handleAddBook]
      ].map(([label, onClick]) => (
        <Card
          key={label}
          sx={{ width: 275, mr: 4, backgroundColor: 'secondary.main', color: 'white' }}>
          <CardActionArea
            onClick={onClick}
            sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', py: 1 }}>
            <AddIcon />
            <CardContent>
              <Typography variant="h6">{label}</Typography>
            </CardContent>
          </CardActionArea>
        </Card>
      ))}
      <Dialog
        open={openUserModal}
        onClose={() => setOpenUserModal(false)}
        PaperProps={{ style: { width: '80%' } }}>
        <AddUser
          openUserModal={openUserModal}
          onClose={() => setOpenUserModal(false)}
          setOpenUserModal={setOpenUserModal}
        />
      </Dialog>

      <Dialog
        open={openAuthorModal}
        onClose={() => setOpenAuthorModal(false)}
        PaperProps={{ style: { width: '80%' } }}>
        <AddAuthor
          openAuthorModal={openAuthorModal}
          onClose={() => setOpenAuthorModal(false)}
          setOpenAuthorModal={setOpenAuthorModal}
        />
      </Dialog>

      <Dialog
        open={openCategoryModal}
        onClose={() => setOpenCategoryModal(false)}
        PaperProps={{ style: { width: '80%' } }}>
        <AddCategory
          openCategoryModal={openCategoryModal}
          onClose={() => setOpenCategoryModal(false)}
          setOpenCategoryModal={setOpenCategoryModal}
        />
      </Dialog>

      <Dialog
        open={openBookModal}
        onClose={() => setOpenBookModal(false)}
        PaperProps={{ style: { width: '80%' } }}>
        <AddBook
          openBookModal={openBookModal}
          onClose={() => setOpenBookModal(false)}
          setOpenBookModal={setOpenBookModal}
        />
      </Dialog>
    </Box>
  )
}

export default Cards
