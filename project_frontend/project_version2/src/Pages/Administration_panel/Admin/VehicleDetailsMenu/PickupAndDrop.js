import React from 'react'
import axios from 'axios'
import { useState,useEffect } from 'react'
import Box from '@mui/material/Box'
import { Row } from 'react-bootstrap'
import VehicleCard from './../../../../component/cards/VehicleCards';
import { URL } from './../../../../config';
import { useNavigate } from 'react-router'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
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

function PickupAndDrop() {
  const [data, setData] = useState([])
  const navigate = useNavigate()
  
  let token = localStorage.getItem('token')
  console.log(token);

  const loadPickDropStatus =() =>{
    if(sessionStorage.getItem('customer_id'))
    {
      const url = `${URL}/vehicle/V_pickupdropstatusbyid/${sessionStorage.getItem('customer_id')}`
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
    else
    {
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
    <br />
      <Card sx={{ display: 'flex' }}>
          <CardActionArea>
            <Box sx={{ display: 'flex', flexDirection: 'column' }}>
              <CardContent>
                <Typography component="div" variant="h5">
                <h1 style={styles.heading2}>Vehicle Pick-up & Drop Status</h1>
                </Typography>
              </CardContent>
            </Box>
          </CardActionArea>
      </Card>
    <br />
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

export default PickupAndDrop