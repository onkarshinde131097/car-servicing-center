import React, { useEffect } from 'react'
import { useNavigate } from 'react-router';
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
        <RegistrationTabs />
        <br />
    </div>
  )
}

export default VehicleRegistration