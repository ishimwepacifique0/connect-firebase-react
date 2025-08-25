import React from 'react'
import { Routes, Route } from 'react-router'
import Home from '../pages/Home'
import Login from '../pages/Login'
import SignUP from '../pages/SignUP'

function Index() {
  return (
    <Routes>
      <Route index path="/" element={<Login />} />
      <Route path="/home" element={<Home />} />
      <Route path="/signup" element={<SignUP />} />
    </Routes>
  )
}

export default Index
