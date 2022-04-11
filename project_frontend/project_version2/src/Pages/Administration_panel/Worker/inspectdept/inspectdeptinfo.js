import React from 'react';
import { useState, useEffect } from 'react'
import InspectionDept from './inspectdept'
import axios from 'axios';
import { URL } from '../../../../config';
import { Table, Form, FormControl, Button} from 'react-bootstrap';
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

function Inspectdeptinfo() {
    const [data, setData] = useState([])
    let token = localStorage.getItem('token')
    console.log(token);

    const loadinspectDeptDetails = () => {
        
        let deptid = sessionStorage.getItem('dept_id');
        const body = {
         dept_id : deptid,
        }
      
        console.log({body});
        const url = `${URL}/worker/W_viewalldeptwork/${deptid}`
        const options = {
            method: 'GET',
            headers: { 'token': token },
            data : body,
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

    useEffect(() => {
       loadinspectDeptDetails()
    }, []);

    return (
        <div>
            <br />
                <Card sx={{ display: 'flex' }}>
                    <CardActionArea>
                    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                        <CardContent>
                        <Typography component="div" variant="h5">
                        <h1 style={styles.heading2}>Pending Department Work Status</h1>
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
            <Table responsive striped bordered hover size="xl">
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
                    </tr>
                </thead>
                <tbody>
                {data.map((data) => {
                    return <InspectionDept data={data} />
                })} 
                </tbody>        
            </Table>
        </div>
    )
}

export default Inspectdeptinfo;