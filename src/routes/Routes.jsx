import { useSelector } from 'react-redux'
import Unauthorized from './Unauthorized'
import { Outlet } from 'react-router-dom'

const AdminRoute = () => {
  const { isAuthenticated, currentRole: role } = useSelector((state) => state.auth)

  if (isAuthenticated && role === 'ADMIN') {
    return <Outlet />
  }
  return <Unauthorized />
}

const UserRoute = () => {
  const { isAuthenticated, currentRole: role } = useSelector((state) => state.auth)

  if (isAuthenticated && role === 'USER') {
    return <Outlet />
  }
  return <Unauthorized />
}

const CommonRoute = () => {
  const { isAuthenticated } = useSelector((state) => state.auth)

  if (isAuthenticated) {
    return <Outlet />
  }
  return <Unauthorized />
}

export { AdminRoute, UserRoute, CommonRoute }
