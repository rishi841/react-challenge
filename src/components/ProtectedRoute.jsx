import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router'

const ProtectedRoute = () => {
  const { currentUser } = useSelector((state) => state.auth)

  if (!currentUser) {
    return <Navigate to="/" />
  }

  return <Outlet />
}

export default ProtectedRoute
