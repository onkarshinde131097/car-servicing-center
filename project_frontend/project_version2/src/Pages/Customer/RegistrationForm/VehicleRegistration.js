import React from 'react'
import AdminNavbar from '../../../component/Navbar/AdminNavbar/AdminNavbar';
import RegistrationTabs from './../../../component/Tabs/RegistrationTabs';

function VehicleRegistration(data) {
  return (
    <div>
        <AdminNavbar />
        <RegistrationTabs />
        <br />
    </div>
  )
}

export default VehicleRegistration