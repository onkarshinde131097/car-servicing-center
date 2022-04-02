import React, { useEffect } from 'react'
import { useNavigate } from 'react-router';
import AdminNavbar from '../../../component/Navbar/AdminNavbar/AdminNavbar';
import RegistrationTabs from './../../../component/Tabs/RegistrationTabs';

function VehicleRegistration() {
  const navigate = useNavigate()

  useEffect((e) => {
    if(sessionStorage.getItem('loginStatus') != 1)
    {
      navigate('/signin')
    }
  },[])

  return (
    <div>
        <AdminNavbar />
        <RegistrationTabs />
        <br />
    </div>
  )
}

export default VehicleRegistration