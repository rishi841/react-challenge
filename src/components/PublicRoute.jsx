import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router'

const PublicRoute = () => {
  const { currentUser } = useSelector((state) => state.auth)

  if (currentUser) {
    return <Navigate to="/home" />
  }


  return <Outlet />
}

export default PublicRoute
