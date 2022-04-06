import React from 'react'
import axios from 'axios'
import { useState,useEffect } from 'react'
import Box from '@mui/material/Box'
import { Row } from 'react-bootstrap'
import VehicleCard from '../../../../component/cards/VehicleCards'
import { URL } from './../../../../config';
import WorkerNavbar from './../../../../component/Navbar/WorkerNavbar/WorkerNavbar';
import { useNavigate } from 'react-router'

function VehicleDetailsStatus() {
  const [data, setData] = useState([])
  const navigate= useNavigate()

  let token = localStorage.getItem('token')
  console.log(token);

  const loadPickDropStatus =() =>{
    const url = `${URL}/vehicle/V_pickupdropstatus`
    const options = {
      method: 'GET',
      headers: { 'token': token },
      url,
    };
    axios(options).then((response) => {
      const result = response.data
      if (result['status'] == 'success') {
        setData(result['data'])
        console.log(result)
      }
    })
  }

  useEffect(() => {
    if(sessionStorage.getItem('loginStatus') != 1)
    {
        navigate('/signin')
    }
    loadPickDropStatus()
  }, []);

  return (
  <table>
   <WorkerNavbar />
    <h1 style={{border:'1px solid black',padding:'20px',textAlign:'center'}}>Vehicle Pick-up & Drop Status</h1>
    <Box sx={{ flexGrow: 1 }}>
      <Row xs={1} md={2} className="g-4">
        {data.map((data) => (
          <VehicleCard data={data} />        
        ))}
      </Row>
    </Box>
    <br />
  </table>  
  )
}

export default VehicleDetailsStatus