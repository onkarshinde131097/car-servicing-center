import React from 'react';
import { useState, useEffect } from 'react'
import CompletedWork from './completedwork'
import axios from 'axios';
import { Table, Form, Button, Row, Col } from 'react-bootstrap';
import { URL } from './../../../../config';
import { toast } from 'react-toastify';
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

function Completedworkinfo() {
    const [data, setData] = useState([])
    const [customerlist,setCustomerList] = useState([])
    const [vehiclelist,setVehiclelist] = useState([])
    const [vehicleinspectionlist,setVehicleInspectionlist] = useState([])
    const [customer_id,setCustomer_id] = useState(0)
    const [vehicle_id,setVehicle_id] = useState(0)
    const [vehicle_inspection_id,setVehicle_Inspection_id] = useState(0)
    const [flag,setFlag] = useState(false)
    const navigate = useNavigate()

    let token = localStorage.getItem('token')
    console.log(token);

    const loadCompletedWorkDetails = () => {
        const url = `${URL}/worker/W_vinspectionstatuscompperticular/${vehicle_inspection_id}`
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
            handlechange()
          }
        })
    }

    const loadcustomeridlist = () => {
      const url = `${URL}/admin/A_customeridlist`
      const options = {
        method: 'GET',
        headers: { 'token': token },
        url,
      };
      axios(options).then((response) => {
        const result = response.data
        console.log(result)
        if (result['status'] == 'success') {
          setCustomerList(result['data'])
            console.log(result)
        }
      })
    }

  const getvehiclelistaspercustomer = () => {

    if(sessionStorage.getItem('customer_id'))
    {
      const customer_id = sessionStorage.getItem('customer_id')
      const url = `${URL}/admin/A_vehicleidlistbycustomer/${customer_id}`
      const options = {
        method: 'GET',
        headers: { 'token': token },
        url,
      };
      axios(options).then((response) => {
        const result = response.data
        if (result.status == 'success') 
        {
          console.log(result);
          toast.success('datafetched successfully...')
          setVehiclelist(result.data)
          getvehicleinspectionlist()
        } 
        else
        {
          console.log(result);
          toast.warning('Error while fetching data')
        }
      })
    }
    else
    {
      const url = `${URL}/admin/A_vehicleidlistbycustomer/${customer_id}`
      const options = {
        method: 'GET',
        headers: { 'token': token },
        url,
      };
      axios(options).then((response) => {
        const result = response.data
        if (result.status == 'success') 
        {
          console.log(result);
          toast.success('datafetched successfully...')
          setVehiclelist(result.data)
        } 
        else
        {
          console.log(result);
          toast.warning('Error while fetching data')
        }
      })
    } 
  }

  const getvehicleinspectionlist = () => {
    const url = `${URL}/vehicle/V_vehicleinspectionidlist/${vehicle_id}`
    const options = {
      method: 'GET',
      headers: { 'token': token },
      url,
    };
    axios(options).then((response) => {
      const result = response.data
      if (result.status == 'success') 
      {
        console.log(result);
        toast.success('datafetched successfully...')
        setVehicleInspectionlist(result.data)
      } 
      else
      {
        console.log(result);
        toast.warning('Error while fetching data')
      }
    })
  }

  const handlechange = () => {
    if((customer_id != 0 || sessionStorage.getItem('customer_id')) && vehicle_id != 0 && vehicle_inspection_id != 0)
    {
      setFlag(true)
    }
  }

  useEffect(() => {
    if(sessionStorage.getItem('loginStatus') != 1)
    {
        navigate('/signin')
    }
    if(sessionStorage.getItem('customer_id'))
    {
      getvehiclelistaspercustomer()
    }
    else
    {
      loadcustomeridlist()
    }
  }, []);

    return (
        <div>
          <br />
              <Card sx={{ display: 'flex' }}>
                  <CardActionArea>
                    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                      <CardContent>
                        <Typography component="div" variant="h5">
                        <h1 style={styles.heading2}>Completed Work Details</h1>
                        </Typography>
                      </CardContent>
                    </Box>
                  </CardActionArea>
              </Card>
          <br />
            <h2 style={{fontFamily:'serif',textAlign:'center',fontSize:'400%',border:'2px solid black',borderRadius:'5px',margin:'0 20% 3% 20%',background:'green',color:'white'}}>completed work status</h2>
            { flag == false ?
            <>
            <Row className="mb-3">
              <Form.Group as={Col} xs={12}>
              <Form.Label style={{fontSize:'120%',fontFamily:'serif'}}>( Please select Customer_Id from below list and press search button to fetch data for perticular customer )</Form.Label>
              </Form.Group>
            </Row>
            {/* customer list */}

            { !sessionStorage.getItem('customer_id') ?
              <Row className="mb-3">
                <Form.Group as={Col} xs={2}>
                <Form.Label style={{fontSize:'120%',fontFamily:'serif',marginLeft:'30%'}}>Customer_Id</Form.Label>
                </Form.Group>
                <Form.Group as={Col} xs={3}>
                    <Form.Select onChange={(e) => setCustomer_id(e.currentTarget.value)}>
                    <option>...other</option>
                    {customerlist.map((e) => {
                        return(
                          <option>{e.customer_id}</option>
                        )
                    })}
                    </Form.Select>
                </Form.Group>

                <Form.Group as={Col} xs={3}>
                  <Button variant="outline-success" onClick={() => getvehiclelistaspercustomer()}>Search</Button>
                </Form.Group>

                <Form.Group as={Col} xs={4}>
                </Form.Group>
              </Row>
              :
              <>
                <Row className="mb-3">
                  <Form.Group as={Col} xs={2}>
                    <Form.Label><b>Customer_ID</b></Form.Label>
                  </Form.Group>

                  <Form.Group as={Col} xs={3}>
                    <Form.Control type="text" value={sessionStorage.getItem('customer_id')} style={{fontFamily:'sans-serif'}}/>
                  </Form.Group>

                  <Form.Group as={Col} xs={3}>
                  </Form.Group>

                  <Form.Group as={Col} xs={4}>
                  </Form.Group>
                </Row>
              </>
            }
            <br />

            {/* vehicle list */}
            { customer_id == 0 && !(sessionStorage.getItem('customer_id')) ?
              <>
                {'Waiting for customer_id'}<br /><br />
              </>
              :
              <>
              <Row className="mb-3">
                <Form.Group as={Col} xs={2}>
                <Form.Label style={{fontSize:'120%',fontFamily:'serif',marginLeft:'39%'}}>Vehicle_Id</Form.Label>
                </Form.Group>
                <Form.Group as={Col} xs={3}>
                    <Form.Select onChange={(e) => setVehicle_id(e.target.value)}>
                    <option Select>...other</option>
                    {vehiclelist.map((e) => {
                        return(
                          <option>{e.vehicle_id}</option>
                        )
                    })}
                    </Form.Select>
                </Form.Group>

                <Form.Group as={Col} xs={3}>
                  <Button variant="outline-success" onClick={() => getvehicleinspectionlist()}>Search</Button>
                </Form.Group>

                <Form.Group as={Col} xs={4}>
                </Form.Group>
              </Row>
            <br />
            </>
            }
            {/* vehicle inspection list */}
            { vehicle_id == 0 ?
            <>
                {'Waiting for vehicle_id'}<br /><br />
            </>
            :
            <>
              <Row className="mb-3">
                <Form.Group as={Col} xs={2}>
                <Form.Label style={{fontSize:'120%',fontFamily:'serif'}}>Vehicle_Inspectiopn_Id</Form.Label>
                </Form.Group>
                <Form.Group as={Col} xs={3}>
                    <Form.Select onChange={(e) => setVehicle_Inspection_id(e.target.value)}>
                    <option>...other</option>
                    {vehicleinspectionlist.map((e) => {
                        return(
                          <option>{e.vehicle_inspection_id}</option>
                        )
                    })}
                    </Form.Select>
                </Form.Group>

                <Form.Group as={Col} xs={3}>
                  <Button variant="outline-success" onClick={() => loadCompletedWorkDetails()}>Search</Button>
                </Form.Group>

                <Form.Group as={Col} xs={4}>
                </Form.Group>
              </Row>
            <br />
            </>
            }
            </>
            :
            <>
                <Form.Group as={Col} xs={3}>
                  <Button variant="primary" onClick={() =>  window.location.reload()}>Search Again</Button>
                </Form.Group>
                <br />
            </>
            }

            {/* completed work details Area */}
            { data.length != 0 ?
            <Table responsive striped bordered hover size="xl" style={{background:'whitesmoke'}}>
                <thead>
                    <tr>
                    <th>vehicle_id</th>
                    <th>model</th>
                    <th>Customer_Name</th>
                    <th>dept_id</th>
                    <th>dept_name</th>
                    <th>inspection_comment</th>
                    <th>dept_work_status</th>  
                    </tr>
                </thead>
                <tbody>
                {data.map((data) => {
                    return <CompletedWork data={data} />
                })} 
                </tbody>        
            </Table>
            :
            <>
              {'Waiting for Data Loading'}<br /><br />
            </>
            }
        </div>
    )

}

export default Completedworkinfo