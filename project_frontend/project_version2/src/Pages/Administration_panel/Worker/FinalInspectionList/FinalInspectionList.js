import React from 'react'
import axios from 'axios';
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router';
import { Button, Form, Table, FormControl, Row, Col } from 'react-bootstrap';
import FinalInspectionDetails from './FinalInspectionDetails';
import { URL } from './../../../../config';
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

function FinalInspectionList() {
    const [data, setData] = useState([])
    const navigate = useNavigate()
    let token = localStorage.getItem('token')
    console.log(token);

    const loadinspectWorkDetails = () => {
        if(sessionStorage.getItem('customer_id'))
        {
            const url = `${URL}/vehicle/V_masterfinalinspectionstatusbyid/${sessionStorage.getItem('customer_id')}`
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
            const url = `${URL}/vehicle/V_masterfinalinspectionstatus`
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
        if(sessionStorage.getItem('loginStatus') != 1)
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
                            <h1 style={styles.heading2}>Master Final Work Status</h1>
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
            <>
                <Row>
                    <Form.Group as={Col} xs={10}>
                    </Form.Group>

                    <Form.Group as={Col} xs={2}>
                        <Button className='btn btn-outline-warning' onClick={() => navigate('/vehicleservicemapping')}>Edit Comment</Button>
                    </Form.Group>
                </Row>
            </>
            :
            <>
                { sessionStorage.getItem('customer_id') ?
                <>
                    <Row>
                        <Form.Group as={Col} xs={10}>
                        </Form.Group>

                        <Form.Group as={Col} xs={2}>
                        <Button className='btn btn-outline-warning' onClick={() => navigate('/paymentdetails')}>Process Payment</Button>
                        </Form.Group>
                    </Row>
                </>
                :
                <>
                </>
                }
            </>
            }
            <br />
            <Table responsive striped bordered hover size="xl" style={{background:'white'}}>
                <thead>
                    <tr>
                      <th>Customer_Id</th>
                      <th>Customer_Name</th>
                      <th>Mobile_No</th>
                      <th>Vehicle_Inspection_Id</th>
                      <th>Vehicle_Id</th>
                      <th>Company_Name</th>
                      <th>Model</th>
                      <th>RTO_Reg_No</th>
                      <th>Final_Work_Status</th>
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
                        return <FinalInspectionDetails data={data} />
                    })} 
                </tbody>        
            </Table>
        </div>
    )
}

export default FinalInspectionList