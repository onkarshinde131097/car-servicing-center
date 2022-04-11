import React from 'react'
import { useNavigate } from 'react-router'
import { Row, Form, Col, Button } from 'react-bootstrap';
import { toast } from 'react-toastify';
import axios from 'axios';
import { URL } from './../../../config';
import { useState, useEffect } from 'react';
import { formatDate,formatDateAgo } from './../../../Utils';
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

function TakeAService() {
    const navigate = useNavigate()
    const [data,setData] = useState([])
    const [vehiclelist,setVehiclelist] = useState([])
    const [vehicleinspectionlist,setVehicleinspectionlist] = useState([])
    const [vehicle_id, setVehicle_id] = useState(0)
    const [vehicle_inspection_id, setVehicle_inspection_id] = useState(0)
    const [cust_req,setCust_req] = useState('')
    const [milagestatus,setMilagestatus] = useState('')
    const [milagevalue,setMilagevalue] = useState(0)

    let token = localStorage.getItem('token')
    console.log(token);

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
            setVehicleinspectionlist(result.data)
          } 
          else
          {
            console.log(result);
            toast.warning('Error while fetching data')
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
            const url = `${URL}/vehicle/V_vdetailsidlist`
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

    const updatepaymentdetails = () => {
        const url = `${URL}/admin/P_updatepayment/${vehicle_id}/${sessionStorage.getItem('customer_id')}`
        const options = {
            method: 'POST',
            headers: { 'token': token },
            url,
        };
        axios(options).then((response) => {
            const result = response.data
            if (result.status == 'success') 
            {
                console.log(result);
                toast.success('Payment Invoice Generated...')
            } 
            else
            {
                console.log(result);
                toast.warning('Error')
            }
        })
    }

    const getvehicledetailsofcustomer = () => {
        const url = `${URL}/vehicle/V_cuvehicledetailsbyVid/${vehicle_id}`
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
                setData(result.data)
                getvehicleinspectionlist()
            } 
            else
            {
                console.log(result);
                toast.warning('Error while fetching data')
            }
        })
    }

    const addrequestforservice = () => {
        if(cust_req.length == 0)
        {
            toast.warning('please add requirement details')
        }
        else
        {
            const body =
            {
                cust_req,
            }
            const url = `${URL}/vehicle/V_cinsertinspectionrequirements/${vehicle_id}/${sessionStorage.getItem('customer_id')}`
            const options = {
                method: 'POST',
                headers: { 'token': token },
                data : body,
                url,
            };
            axios(options).then((response) => {
                const result = response.data
                if (result.status == 'success') 
                {
                    console.log(result);
                    toast.success('Service requested successfully...')
                    updatepaymentdetails()
                    navigate('/paymentdetails')
                } 
                else
                {
                    console.log(result);
                    toast.warning('Error while updating data')
                }
            })
        }
    }

    const addinspectedmilagereading = () => {
        if(milagestatus.length == 0)
        {
            toast.warning('please select Milage Status for suitable record')
        } 
        else if(milagevalue == 0)
        {
            toast.warning('please enter Milage readings for suitable record')
        }
        else if(vehicle_inspection_id == 0)
        {
            toast.warning('please select vehicle_inspection_id for suitable record')
        }
        else
        {
            const body =
            {
                milagestatus,
                milagevalue,
            }
            const url = `${URL}/vehicle/V_waddinspectiondetails/${vehicle_id}/${vehicle_inspection_id}`
            const options = {
                method: 'PUT',
                headers: { 'token': token },
                data : body,
                url,
            };
            axios(options).then((response) => {
                const result = response.data
                if (result.status == 'success') 
                {
                    console.log(result);
                    toast.success('Service requested successfully...')
                    navigate('/mastertable')
                } 
                else
                {
                    console.log(result);
                    toast.warning('Error while updating data')
                }
            })
        }
    }

    useEffect((e) => {
        if(sessionStorage.getItem('loginStatus') != 1)
        {
            navigate('/signin')
        }
        getvehiclelistaspercustomer()
    },[])

  return (
    <div>
        { sessionStorage.getItem('customer_id') ?
        <>
            <br />
                <Card sx={{ display: 'flex' }}>
                    <CardActionArea>
                    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                        <CardContent>
                        <Typography component="div" variant="h5">
                        <h1 style={styles.heading2}>Customer Service Requisition Form</h1>
                        </Typography>
                        </CardContent>
                    </Box>
                    </CardActionArea>
                </Card>
            <br />
        <div >
        <Row>
            <Form.Group as={Col} xs={4}>
              <Form.Label><b>Customer ID</b></Form.Label>
              <Form.Control type="text" value={sessionStorage.getItem('customer_id')} style={{fontFamily:'sans-serif'}}/>
            </Form.Group>

            <Form.Group as={Col} xs={4}>
            <Form.Label><b>Vehicle ID</b></Form.Label>
                <Form.Select onChange={(e) => setVehicle_id(e.target.value)}>
                <option>...other</option>
                {vehiclelist.map((e) => {
                    return(
                        <option>{e.vehicle_id}</option>
                    )
                })}
                </Form.Select>
            </Form.Group>
            
            <Form.Group as={Col} xs={4}>
                <Form.Label>(Click me to Fetch Data)</Form.Label><br />
                <Button variant="primary" type="submit" as={Col} onClick={() => getvehicledetailsofcustomer()}>
                    Fetch vehicle details
                </Button><br />    
            </Form.Group>
        </Row>
        </div>
        <br />
        <div>
        { data.length == 0 ?
        <div style={{border:'1px solid black',margin:'1% 70% 1% 1%',padding:'1% 1% 1% 10%'}}>
            {'Waiting for Data'}
        </div>
        :
        <>
        <h4 style={{fontFamily:'serif',textAlign:'center',fontSize:'200%',border:'1px solid black',borderRadius:'2px',padding:'1%',margin:'1% 30% 1% 30%'}}>Vehicle Details</h4>
        <br />
        <div style={{border:'1px solid black',margin:'1%',padding:'1%'}}>
            <Row >
                <Col as={Col} xs={6}>
                    <Row>
                        <Form.Group as={Col}>
                            <Form.Label><b>Vehicle_Id</b></Form.Label>
                            <Form.Control type="text" value={data.vehicle_id} />
                        </Form.Group>
                    </Row>
                    <Row>
                        <Form.Group as={Col}>
                            <Form.Label><b>chasis_no</b></Form.Label>
                            <Form.Control type="text" value={data.chasis_no} />
                        </Form.Group>
                    </Row>
                    <Row>
                        <Form.Group as={Col}>
                            <Form.Label><b>company_name</b></Form.Label>
                            <Form.Control type="text" value={data.company_name} />
                        </Form.Group>
                    </Row>
                    <Row>
                        <Form.Group as={Col}>
                            <Form.Label><b>engine_no</b></Form.Label>
                            <Form.Control type="text" value={data.engine_no} />
                        </Form.Group>
                    </Row>
                    <Row>
                        <Form.Group as={Col}>
                            <Form.Label><b>model</b></Form.Label>
                            <Form.Control type="text" value={data.model} />
                        </Form.Group>
                    </Row>
                    <Row>
                        <Form.Group as={Col}>
                            <Form.Label><b>Registration Date</b></Form.Label>
                            <Form.Control type="text" value={`${formatDate(data.createdTimestamp)}${' '}${formatDateAgo(data.createdTimestamp)}`} />
                        </Form.Group>
                    </Row>
                </Col>
                <Col as={Col} xs={6}>
                    <br />
                    <Row>
                        <img src={'http://localhost:4000/' + data.vehicle_pic} width='100%'/>
                    </Row>
                    <Row>
                        <Form.Group as={Col}>
                            <Form.Label><b>rto_reg_no</b></Form.Label>
                            <Form.Control type="text" value={data.rto_reg_no} />
                        </Form.Group>
                    </Row>
                    <Row>
                        <Form.Group as={Col}>
                        </Form.Group>
                    </Row>
                </Col>
            </Row>
            <br />
            <div style={{border:'1px solid black',margin:'5%',padding:'1%'}}>
            <Row >
                <Form.Group as={Col}> 
                    <Form.Label style={{fontSize:'150%'}}><b>Customer Service Requirement</b></Form.Label>
                    <Form.Control as="textarea" rows={5} onChange={(e) => setCust_req(e.target.value)} style={{background:'white'}}/>
                </Form.Group>
            </Row>
            <br />
            <Row >
                <Form.Group as={Col}> 
                    <Button className='btn btn-primary' onClick={() => addrequestforservice()}>Add Service Request</Button>
                </Form.Group>

                <Form.Group as={Col} xs={2}>
                </Form.Group>
            </Row>
            </div>
        </div>
        </>
        }
        <br />
        </div>
        </>
        :
        <>
        <br />
            <Card sx={{ display: 'flex' }}>
                <CardActionArea>
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                    <CardContent>
                    <Typography component="div" variant="h5">
                    <h1 style={styles.heading2}>Vehicle Milage Registration</h1>
                    </Typography>
                    </CardContent>
                </Box>
                </CardActionArea>
            </Card>
        <br />
        <div >
        <Row>
            <Form.Group as={Col} xs={4}>
            <Form.Label><b>Vehicle ID</b></Form.Label>
                <Form.Select onChange={(e) => setVehicle_id(e.currentTarget.value)}>
                <option>...other</option>
                {vehiclelist.map((e) => {
                    return(
                        <option>{e.vehicle_id}</option>
                    )
                })}
                </Form.Select>
            </Form.Group>
            
            <Form.Group as={Col} xs={4}>
                <Form.Label>(Click me to Fetch Data)</Form.Label><br />
                <Button variant="primary" type="submit" as={Col} onClick={() => getvehicledetailsofcustomer()}>
                    Fetch vehicle details
                </Button><br />    
            </Form.Group>
        </Row>
        </div>
        <br />
        <div>
        { data.length == 0 ?
        <div style={{border:'1px solid black',margin:'1% 70% 1% 1%',padding:'1% 1% 1% 10%'}}>
            {'Waiting for Data'}
        </div>
        :
        <>
        <h4 style={{fontFamily:'serif',textAlign:'center',fontSize:'200%',border:'1px solid black',borderRadius:'2px',padding:'1%',margin:'1% 30% 1% 30%'}}>Vehicle Details</h4>
        <br />
        <div style={{border:'1px solid black',margin:'1%',padding:'1%'}}>
            <Row >
                <Col as={Col} xs={6}>
                    <Row>
                        <Form.Group as={Col}>
                            <Form.Label><b>Vehicle_Id</b></Form.Label>
                            <Form.Control type="text" value={data.vehicle_id} />
                        </Form.Group>
                    </Row>
                    <Row>
                        <Form.Group as={Col}>
                            <Form.Label><b>chasis_no</b></Form.Label>
                            <Form.Control type="text" value={data.chasis_no} />
                        </Form.Group>
                    </Row>
                    <Row>
                        <Form.Group as={Col}>
                            <Form.Label><b>company_name</b></Form.Label>
                            <Form.Control type="text" value={data.company_name} />
                        </Form.Group>
                    </Row>
                    <Row>
                        <Form.Group as={Col}>
                            <Form.Label><b>engine_no</b></Form.Label>
                            <Form.Control type="text" value={data.engine_no} />
                        </Form.Group>
                    </Row>
                    <Row>
                        <Form.Group as={Col}>
                            <Form.Label><b>model</b></Form.Label>
                            <Form.Control type="text" value={data.model} />
                        </Form.Group>
                    </Row>
                    <Row>
                        <Form.Group as={Col}>
                            <Form.Label><b>Registration Date</b></Form.Label>
                            <Form.Control type="text" value={`${formatDate(data.createdTimestamp)}${' '}${formatDateAgo(data.createdTimestamp)}`} />
                        </Form.Group>
                    </Row>
                </Col>
                <Col as={Col} xs={6}>
                    <br />
                    <Row>
                        <img src={'http://localhost:4000/' + data.vehicle_pic} width='100%'/>
                    </Row>
                    <Row>
                        <Form.Group as={Col}>
                            <Form.Label><b>rto_reg_no</b></Form.Label>
                            <Form.Control type="text" value={data.rto_reg_no} />
                        </Form.Group>
                    </Row>
                    <Row>
                        <Form.Group as={Col}>
                        </Form.Group>
                    </Row>
                </Col>
            </Row>
            <br />
            <div style={{border:'1px solid black',margin:'5%',padding:'1%'}}>
                <Row>
                <Form.Group as={Col} xs={4}>
                <Form.Label><b>Vehicle ID</b></Form.Label>
                    <Form.Select onChange={(e) => setVehicle_inspection_id(e.target.value)}>
                    <option>...other</option>
                    {vehicleinspectionlist.map((e) => {
                        return(
                            <option>{e.vehicle_inspection_id}</option>
                        )
                    })}
                    </Form.Select>
                </Form.Group>
            </Row>
            <Row >
                <Form.Group as={Col} xs={4}>
                <Form.Label><b>Milage_Status</b></Form.Label>
                    <Form.Select onChange={(e) => setMilagestatus(e.target.value)}>
                        <option>...select</option>
                        <option>milage_in</option>
                        <option>milage_out</option>
                    </Form.Select>
                </Form.Group>

                <Form.Group as={Col}>
                    <Form.Label><b>Milage_Value</b></Form.Label>
                    <Form.Control type="number" placeholder='Enter Vehicle Initial Milage' onChange={(e) => setMilagevalue(e.target.value)}/>
                </Form.Group>
            </Row>
            <br />
            <Row >
                <Form.Group as={Col}> 
                    <Button className='btn btn-primary' onClick={() => addinspectedmilagereading()}>Add Inspected Milage</Button>
                </Form.Group>

                <Form.Group as={Col} xs={2}>
                </Form.Group>
            </Row>
            </div>
        </div>
        </>
        }
        <br />
        </div>
        </>
        }
    </div>
  )
}

export default TakeAService