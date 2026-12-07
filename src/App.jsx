import React from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Outlet,
  Navigate
} from 'react-router-dom'

// Existing public components

import Navbar from './Navbar'
import Footer from './Footer'
import Home from './Home'
import Contact from './Contact'
import About from './About'
import Tools from './Tools'
import Login from './Login'
import Signup from './Signup'

// Admin components

import AdminLayout from './admin/layouts/AdminLayout'
import AdminDashboard from './admin/pages/AdminDashboard'
import UserManagement from './admin/pages/UserManagement'

// Public website layout

const PublicLayout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  )
}

const App = () => {
  return (
    <BrowserRouter>

      <Routes>

        {/* Public Routes */}

        <Route element={<PublicLayout />}>

          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Signup />} />

        </Route>

        {/* Admin Routes */}

        <Route path="/admin" element={<AdminLayout />}>

          <Route
            index
            element={<Navigate to="dashboard" replace />}
          />

          <Route
            path="dashboard"
            element={<AdminDashboard />}
          />
           <Route
            path="users"
            element={<UserManagement />}
          />
          
        </Route>

      </Routes>

    </BrowserRouter>
  )
}

export default App