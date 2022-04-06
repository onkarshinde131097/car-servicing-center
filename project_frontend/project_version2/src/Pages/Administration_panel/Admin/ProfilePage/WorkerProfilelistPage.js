import React from 'react'
import axios from 'axios'
import { useState,useEffect } from 'react'
import Box from '@mui/material/Box'
import { Row } from 'react-bootstrap'
import { URL } from '../../../../config';
import ProfileCard from '../../../../component/cards/ProfileCard';
import AdminNavbar from '../../../../component/Navbar/AdminNavbar/AdminNavbar';
import { useNavigate } from 'react-router'

function WorkerProfilePage() {
  const [data, setData] = useState([])
  const navigate = useNavigate()
  let token = localStorage.getItem('token')
  console.log(token);
  
  const loadProfiles =() =>{
  const url = `${URL}/admin/A_getallworkers`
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
    loadProfiles()
  }, []);

  return (
  <table>
    <AdminNavbar />
    <h1 style={{border:'1px dotted black',padding:'20px',textAlign:'center'}}>Worker Profile List</h1>
    <Box sx={{ flexGrow: 1 }}>
      <Row xs={1} md={3} className="g-4">
        {data.map((data) => (
          <ProfileCard data={data} />        
        ))}
      </Row>
    </Box>
    <br />
  </table>  
  )
}

export default WorkerProfilePage