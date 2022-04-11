import React from 'react';
import { useState, useEffect } from 'react'
import axios from 'axios';
import { URL } from './../../../../config';
import { Table, Form, FormControl, Button, Col } from 'react-bootstrap';
import { useLocation, useNavigate } from 'react-router';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { CardActionArea } from '@mui/material';
import Customerdetails from './customerDetails';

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

function CustomerInfo() {
    const [data, setData] = useState([])
    const { state } = useLocation()
    const { vehicle_id } = state
    const navigate = useNavigate()

    let token = localStorage.getItem('token')
    console.log(token);

    const loadCustomerDetails = () => {
      const url = `${URL}/worker/W_customerpickupdropdetails/${vehicle_id}`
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

    useEffect(() => {
      if(sessionStorage.getItem('loginStatus') != 1)
      {
          navigate('/signin')
      }
      loadCustomerDetails()
    }, []);

    return (
        <div>
          <br />
          { !sessionStorage.getItem('customer_id') ?
          <>
          <br />
              <Card sx={{ display: 'flex' }}>
                  <CardActionArea>
                    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                      <CardContent>
                        <Typography component="div" variant="h5">
                        <h1 style={styles.heading2}>Update Pick_up and Drop Status</h1>
                        <h4>(You can <b>Update the status for pick_up and drop</b> here...)</h4>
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
            <Table responsive striped bordered hover size="xl" style={{background:'white'}}>
                <thead>
                    <tr>
                        <th>customer_id</th>
                        <th>vehicle_id</th>
                        <th>customer first_name</th>
                        <th>customer Last Name</th>
                        <th>mobile_no</th>
                        <th>company_name </th>
                        <th>model</th>
                        <th>chasis_no</th>
                        <th>Save_Changes_operation</th>
                        <th>vehicle_pick_up_status</th>
                        <th>vehicle_drop_status</th>
                        <th>vehicle_pic</th>
                    </tr>
                </thead>
                <tbody style={{textAlign:'center'}}>
                {data.map((data) => {
                    return <Customerdetails data={data} />
                })} 
                </tbody>        
            </Table>
          <br />
          </>
          :
          <>
          </>
          }
          <h1 style={{ marginTop:'20px',margin:'0 10% 0 10%',padding:' 1% 0 1% 19%',border:'1px solid black'}}></h1><br />
          <br />
              <Card sx={{ display: 'flex' }}>
                  <CardActionArea>
                    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                      <CardContent>
                        <Typography component="div" variant="h5">
                        <h1 style={styles.heading2}>Vehicle Pick_up and Drop Status</h1>
                        <h4>(You can <b>check the status for pick_up and drop</b> here...)</h4>
                        </Typography>
                      </CardContent>
                    </Box>
                  </CardActionArea>
              </Card>
          <br />
            <Table responsive striped bordered hover size="xl" style={{background:'white'}}>
                <thead>
                    <tr>
                        <th>customer_id</th>
                        <th>vehicle_id</th>
                        <th>customer first_name</th>
                        <th>customer Last Name</th>
                        <th>mobile_no</th>
                        <th>company_name </th>
                        <th>model</th>
                        <th>chasis_no</th>
                        <th>vehicle_pick_up_status</th>
                        <th>vehicle_drop_status</th>
                        <th>vehicle_pic</th>
                    </tr>
                </thead>
                <tbody style={{textAlign:'center'}}>
                {data.map((data) => {
                    return (
                      <tr>
                        <td>{data.customer_id}</td>
                        <td>{data.vehicle_id}</td>
                        <td>{data.c_fname}</td>
                        <td>{data.c_lname}</td>
                        <td>{data.mobile_no}</td>
                        <td>{data.company_name}</td>
                        <td>{data.model}</td>
                        <td>{data.chasis_no}</td>
                        <td>{data.pick_up_status}</td>
                        <td>{data.drop_status}</td>
                        <td>
                          <Form.Group as={Col}>
                            <img src={'http://localhost:4000/' + data.vehicle_pic} alt="onkar shinde" style={{border:'2px solid black',bordeCollapse: 'collapse',alignItems:'center'}} height={350} width={600} />
                          </Form.Group>
                        </td>
                      </tr>
                    )
                })} 
                </tbody>        
            </Table>
        </div>
    )

}

export default CustomerInfo;



