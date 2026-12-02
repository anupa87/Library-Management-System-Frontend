import { Box } from '@mui/material'
import Menu from './Menu'
import { Outlet } from 'react-router-dom'
import { ThemeProvider } from '@emotion/react'

import theme from '../../styles/theme'

// Side menu plus the routed page; the menu reserves its own width on larger screens
const Layout = () => {
  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ display: 'flex' }}>
        <Menu />
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            minWidth: 0,
            px: { xs: 2, md: 6 },
            pt: `calc(${theme.mixins.toolbar.minHeight}px + 24px)`,
            pb: 4
          }}>
          <Outlet />
        </Box>
      </Box>
    </ThemeProvider>
  )
}

export default Layout
