import React from 'react';
import { useState, useEffect } from 'react'
import InspectionWork from './inspectdetails'
import axios from 'axios';
import { URL } from '../../../../config';
import { Table, Form, FormControl, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router';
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

function Inspectinfo() {
    const [data, setData] = useState([])
    const navigate = useNavigate()

    let token = localStorage.getItem('token')
    console.log(token);

    const loadinspectWorkDetails = () => {
    if(sessionStorage.getItem('customer_id'))
    {
        const url = `${URL}/worker/W_viewalldeptworklistbyid/${sessionStorage.getItem('customer_id')}`
        const options = {
            method: 'GET',
            headers: { 'token': token },
            url,
        };
        axios(options).then((response) => {
            const result = response.data
            console.log(result)
            if (result['status'] == 'success') {
                setData(result['data'])
                console.log(result)
            }
        })
    }
    else
    {
        const url = `${URL}/worker/W_viewalldeptworklist`
        const options = {
            method: 'GET',
            headers: { 'token': token },
            url,
        };
        axios(options).then((response) => {
            const result = response.data
            console.log(result)
            if (result['status'] == 'success') {
                setData(result['data'])
                console.log(result)
            }
        })
    }
    }

    useEffect(() => {
        if(sessionStorage.getItem('loginStatus') != 1 )
        {
            navigate('/signin')
        }
       loadinspectWorkDetails()
    }, []);

    return (
        <div>
            <br />
                <Card sx={{ display: 'flex' }}>
                    <CardActionArea>
                    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                        <CardContent>
                        <Typography component="div" variant="h5">
                        <h1 style={styles.heading2}> Master Departmental Work Status </h1>
                        </Typography>
                        </CardContent>
                    </Box>
                    </CardActionArea>
                </Card>
            <br />
            <Form className="d-flex">
              <FormControl
                type="search"
                placeholder="Search"
                className="me-2"
                aria-label="Search"
              />
              <Button variant="outline-success" >Search</Button>
            </Form>
            <br />
            { sessionStorage.getItem('role') == 'worker' ?
                <Button >Edit Comment</Button>
            :
            <></>
            }
            <br /><br />
            <Table responsive striped bordered hover size="xl" style={{background:'white'}}>
                <thead>
                    <tr>
                      <th>dept_id</th>
                      <th>dept_name</th>
                      <th>inspection_comment</th>
                      <th>vehicle_id</th>
                      <th>chasis_no</th>
                      <th>model</th>
                      <th>cust_fname</th>
                      <th>cust_lname</th>
                      <th>dept_work_status</th>
                      { sessionStorage.getItem('role') == 'worker' ?
                        <>
                            <th>Operations</th>
                        </>
                        :
                        <></>
                      } 
                    </tr>
                </thead>
                <tbody>
                {data.map((data) => {
                    return <InspectionWork data={data} />
                })} 
                </tbody>        
            </Table>
        </div>
    )

}

export default Inspectinfo;