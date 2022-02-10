import React from 'react'
import Signin from './pages/customer/Signin'
import Signup from './pages/customer/Signup'
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Home from './pages/home page/Home'
import Navbar from './component/Navbar/navbar';
import SearchBar from './component/search bar/searchBar';
import Vehicleinfo from './pages/vehicle page/vehicleInfo'

function App() {
  return (
    <div className="container">
      <BrowserRouter>
      <Navbar />
      <SearchBar />
      <Vehicleinfo />
        <Routes>
          <Route path="/customer/signin" element={<Signin />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/home" element={<Home />} />
        </Routes>
      </BrowserRouter>
      <ToastContainer theme="colored" />
    </div>
  )
}

export default App
