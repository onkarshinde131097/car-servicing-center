import React from 'react'
import axios from 'axios'
import { useState,useEffect } from 'react'
import Box from '@mui/material/Box'
import { Row } from 'react-bootstrap'
import { URL } from '../../../../config';
import ProfileCard from '../../../../component/cards/ProfileCard';
import { useNavigate } from 'react-router'
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { CardActionArea } from '@mui/material';

const styles = {
  heading1 : {
      fontFamily: 'Dancing Script',
      fontSize: '3em',
      Display: 'flex',
      fontWidth: '100%',
      fontWeight:'bolder',
      textShadow: '5px 10px 10px black',
      color:'white',
  },
  heading2 : {
    fontFamily: 'Dancing Script',
    fontSize: '3em',
    Display: 'flex',
    fontWidth: '100%',
    fontWeight:'bolder',
    textShadow: '5px 5px 10px gray',
    color:'black',
  },
  heading3 : {
    fontFamily: 'Dancing Script',
    textAlign: 'center',
    fontSize: '3em',
    Display: 'flex',
    fontWidth: '100%',
    fontWeight:'bolder',
    textShadow: '5px 5px 10px gray',
    color:'black',
  },
}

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
    <br />
      <Card sx={{ display: 'flex' }}>
          <CardActionArea>
            <Box sx={{ display: 'flex', flexDirection: 'column' }}>
              <CardContent>
                <Typography component="div" variant="h5">
                <h1 style={styles.heading2}>Staff Profile Details</h1>
                </Typography>
              </CardContent>
            </Box>
          </CardActionArea>
      </Card>
  <br />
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