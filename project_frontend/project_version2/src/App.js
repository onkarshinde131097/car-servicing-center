import React from 'react'
import Signin from './Pages/Signin/index'
import Signup from './Pages/signup/index'
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Navbar from './component/Navbar/navbar'
import Home from './Pages/Home/index'
import AdminHomePage from './Pages/Admin/adminHomePage'
import 'bootstrap/dist/css/bootstrap.min.css';
import MasterTable from './Pages/Admin/masterTable'
import AdminSignin from './Pages/Admin/Signin/index';

function App() {
  return (
    <div className="container">
      <BrowserRouter>
      <div className='backgroundImage'>
      <Navbar />
      </div>
        <Routes>
          <Route path="/signin" element={<Signin />} />
          <Route path="/adminsignin" element={<AdminSignin />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/home" element={<Home />} />
          <Route path="/admin" element={<AdminHomePage />} />
          <Route path="/admin/mastertable" element={<MasterTable />} />
        </Routes>
      </BrowserRouter>
      <ToastContainer theme="colored" />
    </div>
  )
}

export default App

