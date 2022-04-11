import React, { useEffect } from 'react';
import { Col, Row } from 'react-bootstrap';
import Sessioncustomerbox from './../../../../component/Sessions/Sessioncustomerbox';
import Sessioncworkdatabox from './../../../../component/Sessions/Sessioncworkbox';
import Sessionpworkdatabox from './../../../../component/Sessions/Sessionpworkbox';
import Sessionvehiclebox from './../../../../component/Sessions/Sessionvehiclebox';
import { useNavigate } from 'react-router';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { CardActionArea } from '@mui/material';
import ServiceCard from './../../../../component/cards/ServiceCard';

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

function WorkerHome() {
  const navigate = useNavigate()

  useEffect((e) => {
    if(sessionStorage.getItem('loginStatus') != 1)
    {
      navigate('/signin')
    }
  },[])
  return (
    <div>
        <br />
            <Card sx={{ display: 'flex' }}>
                <CardActionArea>
                  <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                    <CardContent>
                      <Typography component="div" variant="h5">
                      <h1 style={styles.heading2}>Worker Home Page</h1>
                      </Typography>
                    </CardContent>
                  </Box>
                </CardActionArea>
            </Card>
        <br />
        <Row>
          <Col xs={3}><Sessioncustomerbox /></Col>
          <Col xs={3}><Sessionvehiclebox /></Col>
          <Col xs={3}><Sessioncworkdatabox /></Col>
          <Col xs={3}><Sessionpworkdatabox /></Col>
        </Row>
        <br />
        <div>
        <ServiceCard />
      </div><br />
    </div>
  )
}

export default WorkerHome