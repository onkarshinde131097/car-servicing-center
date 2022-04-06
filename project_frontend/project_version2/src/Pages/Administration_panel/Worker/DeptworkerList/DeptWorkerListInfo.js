import React from 'react'
import axios from 'axios'
import { useState,useEffect } from 'react'
import Box from '@mui/material/Box'
import { Row } from 'react-bootstrap'
import { URL } from './../../../../config';
import WorkerProfileCard from '../../../../component/cards/ProfileCard';
import WorkerNavbar from './../../../../component/Navbar/WorkerNavbar/WorkerNavbar';
import { useNavigate } from 'react-router'

function DeptWorkerListInfo() {
  const [data, setData] = useState([])
  const navigate = useNavigate()

  let token = localStorage.getItem('token')
  console.log(token);

  let deptid = sessionStorage.getItem('dept_id');

  const body = 
  {
   dept_id : deptid,
  }

  console.log({body});
  const loadProfiles = () =>{
    const url = `${URL}/worker/W_deptwiseworkerlist/${deptid}`
    const options = {
      method: 'GET',
      headers: { 'token': token },
      data : body,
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
      <WorkerNavbar />
      <h1 style={{border:'1px dotted black',padding:'20px',textAlign:'center'}}>Department Members</h1>
      <Box sx={{ flexGrow: 1 }}>
      <Row xs={1} md={3} className="g-4">
      {data.map((data) => (
        <WorkerProfileCard data={data} />        
      ))}
      </Row>
      </Box>
      <br />
    </table>  
  )
}

export default DeptWorkerListInfo