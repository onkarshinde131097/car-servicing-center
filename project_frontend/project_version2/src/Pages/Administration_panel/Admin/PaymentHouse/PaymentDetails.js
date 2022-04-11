import React from 'react';
import axios from 'axios';
import { URL } from '../../../../config';
import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { Row, Form, Col, Button } from 'react-bootstrap';
import { formatDate,formatDateAgo } from './../../../../Utils';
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


function PaymentDetails() {
  const [data, setData] = useState([])
  const [customerlist,setCustomerlist] = useState([])
  const [vehiclelist,setVehiclelist] = useState([])
  const [vehicleinspectionlist,setVehicleInspectionlist] = useState([])
  const [customer_id, setCustomer_id] = useState(0)
  const [vehicle_id, setVehicle_id] = useState(0)
  const [vehicle_inspection_id, setVehicle_Inspection_id] = useState(0)
  const [flag, setFlag] = useState(false)
  const [flag2, setFlag2] = useState(false)
  const navigate = useNavigate()
  
  let token = localStorage.getItem('token')
  console.log(token);

  let sum = 0
  
  useEffect(() => {
    if(sessionStorage.getItem('loginStatus') != 1)
    {
        navigate('/signin')
    }

    console.log(`customer list component got loaded`)
    
    if(sessionStorage.getItem('customer_id'))
    {
      getvehiclelistaspercustomer()
    }
    else
    {
      getcustomerlist()
    }
  }, [])

  const getPaymentDetails = () => {
    setFlag(true)
    const url = `${URL}/admin/A_paymentdetails/${vehicle_inspection_id}`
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
      } 
      else
      {
        console.log(result);
        toast.warning('Error while fetching data')
      }
    })
  }

  const getcustomerlist = () => {
    const url = `${URL}/admin/A_customeridlist`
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
        setCustomerlist(result.data)
        getvehiclelistaspercustomer()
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
    setFlag2(true)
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
        getvehiclelistaspercustomer()
      } 
      else
      {
        console.log(result);
        toast.warning('Error while fetching data')
      }
    })
  }

  return (
    <div style={{backgroundImage:`url('https://wallpaperaccess.com/full/1177739.jpg')`,backgroundRepeat:'no-repeat',backgroundSize:'300% 100%',color:'white'}}>
    <br />
        <Card sx={{ display: 'flex' }}>
            <CardActionArea>
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <CardContent>
                  <Typography component="div" variant="h5">
                  <h1 style={styles.heading2}>Payment Details</h1>
                  </Typography>
                </CardContent>
              </Box>
            </CardActionArea>
        </Card>
    <br /> 
    <div style={{border:'2px solid gray',padding:'2%',margin:'1%'}}>
      <Row className="mb-3">
        <Form.Group>
          <Form.Label style={{fontFamily:'-moz-initial',fontSize:'250%',border:'2px solid gray',padding:'1%'}}>Vehicle Servicing Center</Form.Label>
        </Form.Group>
      </Row><hr />
      <Row className="mb-3">
        { sessionStorage.getItem('customer_id') ?
          <>
            <Form.Group as={Col} xs={4}>
              <Form.Label><b>Customer ID</b></Form.Label>
              <Form.Control type="text" value={sessionStorage.getItem('customer_id')} style={{fontFamily:'sans-serif'}}/>
            </Form.Group>
          </>
          :
          <>
            <Form.Group as={Col} xs={4}>
            <Form.Label><b>Customer ID</b></Form.Label>
                <Form.Select onChange={(e) => setCustomer_id(e.currentTarget.value)}>
                <option>...other</option>
                {customerlist.map((e) => {
                    return(
                        <option>{e.customer_id}</option>
                    )
                })}
                </Form.Select>
            </Form.Group>

            <Form.Group as={Col} xs={4}>
              <Form.Label>(Click me to Fetch Data)</Form.Label><br />
              <Button variant="primary" type="submit" as={Col} onClick={(e) => {getvehiclelistaspercustomer()}}>
                  Fetch vehicle details
              </Button><br />    
            </Form.Group>
          </>
        }
      </Row>
      <Row className="mb-3">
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
              <Button variant="primary" type="submit" as={Col} onClick={(e) => {getvehicleinspectionlist()}}>
                  Fetch vehicle details
              </Button><br />    
          </Form.Group>
      </Row>
      { flag2 == true ?
      <>
      <Row className="mb-3">
          <Form.Group as={Col} xs={4}>
          <Form.Label><b>Service Details and Payment Details</b></Form.Label>
              <Form.Select onChange={(e) => setVehicle_Inspection_id(e.currentTarget.value)}>
              <option>...other</option>
              {vehicleinspectionlist.map((e) => {
                  return(
                      <option>{e.vehicle_inspection_id}</option>
                  )
              })}
              </Form.Select>
          </Form.Group>
          
          <Form.Group as={Col} xs={4}>
              <Form.Label>(Click me to Fetch Data)</Form.Label><br />
              <Button variant="primary" type="submit" as={Col} onClick={(e) => {getPaymentDetails()}}>
                  Fetch vehicle details
              </Button><br />    
          </Form.Group>
      </Row>
      <hr />
      </>
      :
      <>
        {'Waiting for Vehical details'}
      </>
      }
      { flag == true ?
      <>
      <h3 style={{fontFamily:'sans-serif',border:'1px solid black',padding:'1% 2% 1% 2%',marginRight:'50%'}}>Customer Details</h3>
      <hr />
      <Row className="mb-3">
        <Form.Group as={Col} xs={2}>
          <Form.Label><b>Customer ID</b></Form.Label>
          <Form.Control type="text" value={data.customer_id} style={{fontSize:'150%',fontFamily:'sans-serif'}}/>
        </Form.Group>
        
        <Form.Group as={Col}>
          <Form.Label><b>Customer Name</b></Form.Label>
          <Form.Control type="text" value={`Mr/Mrs.${' '}${data.first_name}${' '}${data.last_name}`} style={{fontSize:'150%',fontFamily:'sans-serif'}}/>
        </Form.Group>
      </Row>
      <hr />
      <Row className="mb-3">
        <Form.Group as={Col} xs={4}>
          <Form.Label><b>Mobile Number</b></Form.Label>
          <Form.Control type="text" value={data.mobile_no} style={{fontSize:'150%',fontFamily:'sans-serif'}}/>
        </Form.Group>

        <Form.Group as={Col}>
          <Form.Label><b>Customer Email</b></Form.Label>
          <Form.Control type="text" value={data.email} style={{fontSize:'150%',fontFamily:'sans-serif'}}/>
        </Form.Group>
      </Row><hr />
      <address style={{marginLeft:'2%',fontSize:'140%'}}>
      <h3 style={{fontFamily:'sans-serif',border:'1px solid black',padding:'1% 2% 1% 2%',marginRight:'50%'}}>{data.status} Address of {data.first_name}{' '}{data.last_name}</h3><hr />
          <i><b>Written by {data.first_name}{' '}{data.last_name}.</b></i><br />
          <i>Visit us at : <a class="btn btn-link" href="#">{data.email}</a></i><br />
          <i>A/P.{data.city},</i><br />
          <i>{data.area},</i><br />
          <i>house_no. {data.house_no},</i><br />
          <i>Dist. {data.district}, {data.postal_code},</i><br />
          <i>{data.state}, {data.country}</i>
          <hr />
      </address>
      <h3 style={{fontFamily:'sans-serif',border:'1px solid black',padding:'1% 2% 1% 2%',marginRight:'50%'}}>Customer vehicle details</h3>
      <hr />
      <Row className="mb-3">
        <Form.Group as={Col} xs={4}>
          <Form.Label><b>Chasis Number</b></Form.Label>
          <Form.Control type="text" value={data.chasis_no} style={{fontSize:'110%',fontFamily:'sans-serif'}}/>
        </Form.Group>

        <Form.Group as={Col} xs={4}>
          <Form.Label><b>Engine Number</b></Form.Label>
          <Form.Control type="text" value={data.engine_no} style={{fontSize:'110%',fontFamily:'sans-serif'}}/>
        </Form.Group>

        <Form.Group as={Col} xs={4}>
          <Form.Label><b>Battery Number</b></Form.Label>
          <Form.Control type="text" value={data.battery_no} style={{fontSize:'110%',fontFamily:'sans-serif'}}/>
        </Form.Group>
      </Row>
      <Row className="mb-3">
        <h3 style={{color:'darkgoldenrod',fontSize:'300%',textAlign:'center',fontWeight:'bolder'}}>{data.rto_reg_no}</h3>
      </Row><hr />
      <h3 style={{fontFamily:'sans-serif',border:'1px solid black',padding:'1% 2% 1% 2%',marginRight:'50%'}}>Servicing Details</h3>
      <Row>
        <Form.Group as={Col} xs={6}>
          <Form.Label><b>Payment Details of Servicing Date</b></Form.Label>
          <Form.Control type="text" value={`${formatDate(data.cust_reqTimestamp)} - ${formatDateAgo(data.cust_reqTimestamp)}`} style={{fontSize:'150%',fontFamily:'sans-serif'}}/>
        </Form.Group>
      </Row>
      <Row className="mb-3">
            <Form.Group as={Col} xs={2}>
            </Form.Group>
            <Form.Group as={Col} xs={2}>
              <Form.Label style={{fontSize:'110%',fontFamily:'sans-serif',fontWeight:'bolder'}}><b>Service ID</b></Form.Label>
            </Form.Group>

            <Form.Group as={Col} xs={6}>
              <Form.Label style={{fontSize:'110%',fontFamily:'sans-serif',fontWeight:'bolder'}}><b>Service Name</b></Form.Label>
            </Form.Group>

            <Form.Group as={Col} xs={2}>
              <Form.Label style={{fontSize:'110%',fontFamily:'sans-serif',fontWeight:'bolder'}}><b>Service Cost</b></Form.Label>
            </Form.Group>
      </Row>
      {data.length != 0 ?
      <>
      {data.servicedetails.map((e) => {
        return(
          <Row className="mb-3">
            <Form.Group as={Col} xs={2}>
            </Form.Group>
            <Form.Group as={Col} xs={2}>
              <Form.Control type="text" value={e.service_id} style={{fontSize:'110%',fontFamily:'sans-serif',textAlign:'end',fontWeight:'bolder'}}/>
            </Form.Group>

            <Form.Group as={Col} xs={6}>
              <Form.Control type="text" value={e.service_name} style={{fontSize:'110%',fontFamily:'sans-serif',textAlign:'center',fontWeight:'bolder'}}/>
            </Form.Group>

            <Form.Group as={Col} xs={2}>
              <Form.Control type="text" value={`${'$'}${'  '}${e.service_cost}`} style={{fontSize:'110%',fontFamily:'sans-serif',fontWeight:'bolder'}}/>
            </Form.Group>
            <noscript>{sum = sum + e.service_cost}</noscript>
          </Row>
        )
      })}
      <hr />
      <Row className="mb-3">
        <Form.Group as={Col} xs={5}>
        </Form.Group>

        <Form.Group as={Col} xs={3}>
          <Form.Label style={{color:'blue'}}><h3>Total Service cost</h3></Form.Label>
        </Form.Group>

        <Form.Group as={Col} xs={4}>
          <Form.Control type="text" value={`${'$'}${'  '}${sum}`} style={{fontSize:'130%',fontFamily:'sans-serif'}}/>
        </Form.Group>
      </Row>
      <Row className="mb-3">
        <Form.Group as={Col} xs={5}>
        </Form.Group>

        <Form.Group as={Col} xs={3}>
          <Form.Label style={{color:'blue'}}><h3>Labour Charges</h3></Form.Label>
        </Form.Group>

        <Form.Group as={Col} xs={4}>
          <Form.Control type="text" value={`${'$'}${'  '}${Math.round(647)}`} style={{fontSize:'130%',fontFamily:'sans-serif'}}/>
        </Form.Group>
      </Row>
      <Row className="mb-3">
        <Form.Group as={Col} xs={5}>
        </Form.Group>

        <Form.Group as={Col} xs={3}>
          <Form.Label style={{color:'blue'}}><h3>GST Taxes : 9%</h3></Form.Label>
        </Form.Group>

        <Form.Group as={Col} xs={4}>
          <Form.Control type="text" value={`${'$'}${'  '}${Math.round(((sum) + 647)*(9/100))}`} style={{fontSize:'130%',fontFamily:'sans-serif'}}/>
        </Form.Group>
      </Row><hr />
      <Row className="mb-3">
        <Form.Group as={Col} xs={4}>
        </Form.Group>

        <Form.Group as={Col} xs={3}>
          <Form.Label><h3  style={{color:'green',fontSize:'300%'}}>Grand Total</h3></Form.Label>
        </Form.Group>

        <Form.Group as={Col} xs={5}>
          <Form.Control type="text" value={`${'$'}${'  '}${Math.round(sum + 647 + ((sum)*(9/100)))}`} style={{fontSize:'280%',fontFamily:'sans-serif'}}/>
          <noscript>{sum = Math.round(sum + 647 + ((sum)*(9/100)))} </noscript>
        </Form.Group>
      </Row><hr />
      <Row>
        <Form.Group as={Col} xs={7}>
          <Form.Label><h3>Payment Status</h3></Form.Label>
        </Form.Group>
        { data.payment_status == 'unpaid' ?
        <>
          <Form.Group as={Col} xs={5}>
            <Form.Control type="text" value={data.payment_status} style={{fontSize:'280%',fontFamily:'sans-serif',background:'red',color:'whitesmoke'}}/>
          </Form.Group>
        </>
        :
        <>
          <Form.Group as={Col} xs={5}>
            <Form.Control type="text" value={data.payment_status} style={{fontSize:'280%',fontFamily:'sans-serif',background:'green',color:'whitesmoke'}}/>
          </Form.Group>
        </>
        }
        </Row>
        <hr />
        <Row>
        { data.payment_status == 'unpaid' && sessionStorage.getItem('customer_id') ?
        <>
          <Form.Group as={Col} xs={3}>
          </Form.Group>
           { data.final_work_status == 'pending' ?
           <>
           <Form.Group as={Col} xs={6}>
            <Form.Control type="text" value={` Final work status is ${data.final_work_status} now, payment accepted after complition of work`} style={{fontFamily:'sans-serif',background:'green',color:'whitesmoke',padding:'2%'}}/>
            </Form.Group> 
           </>
           :
          <Form.Group as={Col} xs={6}>
            <Button variant="success" type="submit" size='lg' as={Col} style={{padding:'1% 35% 1% 35%'}} onClick={() => navigate('/paymentprocess',{state : { data : data,sum : sum}})}>
              Start Payment
            </Button><br />    
          </Form.Group>
          }
          <Form.Group as={Col} xs={3}>
          </Form.Group>
        </>
        :
        <>
        </>
        }
        </Row>
        <hr />
        </> 
      :
      <>
        {'waiting for data'}
      </>
      }
      </>
      :
      <>
        {'waiting for vehicle details'}<hr />
      </>
      }
    </div>
  </div>
  );
}

export default PaymentDetails
