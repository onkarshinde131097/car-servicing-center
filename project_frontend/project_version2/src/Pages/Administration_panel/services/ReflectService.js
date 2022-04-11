import React from 'react';
import axios from 'axios'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router';
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify';
import MappingService from './MappingService'
import { URL } from './../../../config';
import Box from '@mui/material/Box';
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

const ShowServices = ()=>{
    const [services, setServices] = useState([])
    const navigate = useNavigate()

    let token = localStorage.getItem('token')
    console.log(token);

    useEffect((e) => {
        if(sessionStorage.getItem('loginStatus') != 1)
        {
            navigate('/signin')
        }
        console.log(`Profile component got loaded`)
        getServices()
    }, [])

    const getServices = () => {
        const url = `${URL}/admin/S_getservices`
        const options = {
            method: 'GET',
            headers: { 'token': token },
            url,
        };
        axios(options).then((response) => {
            const result = response.data
            if (result.status == 'success') {
                console.log(result);
                toast.success('datafetched successfully...')
                setServices(result.data)
            } else {
                console.log(result);
                toast.warning('kuch to gadbad hain daya...')
            }
        })
    }

    return (
    <div className='container'>
        <br />
            <Card sx={{ display: 'flex' }}>
                <CardActionArea>
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                    <CardContent>
                    <Typography component="div" variant="h5">
                    <h1 style={styles.heading2}>Product Detailing</h1>
                    </Typography>
                    </CardContent>
                </Box>
                </CardActionArea>
            </Card>
        <br />
        <div>
        { sessionStorage.getItem('role') == 'admin' ?
        <Link to="/updateservice" className='btn btn-success' style={{margin:'2%'}}>
            Add Service
        </Link>
        :
        <>
        </>
        }
        </div>
        <div>
        {services.map((service) =>{
        return <MappingService service={service} />
        })}
        </div>
        <Link to="/profileshowadmin">
            <a className="btn btn-warning">Back</a>
        </Link>
    </div>
    )
}

export default ShowServices