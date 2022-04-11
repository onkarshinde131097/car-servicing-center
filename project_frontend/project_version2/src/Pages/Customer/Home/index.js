import React from 'react'
import { useEffect } from 'react';
import './index.css'
import { useNavigate } from 'react-router';
import ServiceCard from './../../../component/cards/ServiceCard';
import SymbolMarquee from './../../../component/SymbolMarquee/SymbolMarquee';
import Carousel from './../../../component/carousel/home/carousel';
import Card from '@mui/material/Card';
import { Player } from 'video-react';
import Video from '../../../Assets/images/NA000N7Y_Audi_prologue_Trailer_2014_AMTV_en_8000k.mp4'
import Image from "../../../Assets/images/car.jpg"
import Box from '@mui/material/Box';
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

function Home() {
  const navigate = useNavigate()

  useEffect(() => {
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
                  <h1 style={styles.heading2}>Customer Home Page</h1>
                  <h4>{`wel-come ${sessionStorage.getItem('first_name')}${' '}${sessionStorage.getItem('last_name')}`}</h4>
                </Typography>
              </CardContent>
            </Box>
          </CardActionArea>
        </Card>
      <br />
      <Carousel />
      <div>
        <ServiceCard />
      <Card>
      <div style={{padding:'3%'}}> 
      <Player
      playsInline
      poster={Image}
      src={Video}
      />
      </div>
      <h1 style={{fontFamily:'Dancing Script',fontSize:'3em',Display:'flex',fontWidth:'100%',fontWeight:'bolder',textShadow:'10px 10px 8px gray',color:'black',textAlign:'center',border:'3px solid black',padding:'2%',margin:'3% 10% 0 10%'}} id='title'>OUR GEAND CLIENTS</h1><br />
        <SymbolMarquee />
        </Card>
      </div>
  </div>
  )
}

export default Home