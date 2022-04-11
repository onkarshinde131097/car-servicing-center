import React from 'react'
import axios from 'axios';
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router';
import { Button, Form, Table, FormControl, Row, Col } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { URL } from './../../../../../config';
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

function MasterPaymentStatus() {
    const [data, setData] = useState([])
    const [customeridlist, setCustomeridlist] = useState([])
    const [customer_id, setCustomerid] = useState(0)
    const navigate = useNavigate()
    let token = localStorage.getItem('token')
    console.log(token);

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
            setCustomeridlist(result.data)
          } 
          else
          {
            console.log(result);
            toast.warning('Error while fetching data')
          }
        })
      }

    const loadMasterPaymentStatusbyid = () => {
        if(sessionStorage.getItem('customer_id'))
        {
            const url = `${URL}/admin/P_masterpaymentstatus/${sessionStorage.getItem('customer_id')}`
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
            const url = `${URL}/admin/P_masterpaymentstatus/${customer_id}`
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
        getcustomerlist()
    }, []);

  return (
    <div>
        <br />
            <Card sx={{ display: 'flex' }}>
                <CardActionArea>
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                    <CardContent>
                    <Typography component="div" variant="h5">
                    <h1 style={styles.heading2}>Master Status of Payment</h1>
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
            <Row>
            <Form.Group as={Col} xs={4}>
            <Form.Label><b>Customer ID</b></Form.Label>
                <Form.Select onChange={(e) => setCustomerid(e.currentTarget.value)}>
                <option>...other</option>
                {customeridlist.map((e) => {
                    return(
                        <option>{e.customer_id}</option>
                    )
                })}
                </Form.Select>
            </Form.Group>

            <Form.Group as={Col} xs={4}>
              <Form.Label>(Click me to Fetch Data)</Form.Label><br />
              <Button variant="primary" type="submit" as={Col} onClick={(e) => loadMasterPaymentStatusbyid()}>
                  Fetch vehicle details
              </Button><br />    
            </Form.Group>
            </Row>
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
                <Row>
                    <Form.Group as={Col} xs={10}>
                    </Form.Group>

                    <Form.Group as={Col} xs={2}>
                    <Button className='btn-warning' onClick={() => navigate('/mastertable')}>Check Service Details</Button>
                    </Form.Group>
                </Row>
            </>
            }
            <br />
            <Table responsive striped bordered hover size="xl" style={{background:'white',textAlign:'center'}}>
                <thead>
                    <tr>
                      <th>Customer_Id</th>
                      <th>Customer_Name</th>
                      <th>Mobile_No</th>
                      <th>email</th>
                      <th>RTO_Reg_No</th>
                      <th>Vehicle_Inspection_Id</th>
                      <th>Final_Work_Status</th>
                      <th>Invoice No</th>
                      <th>Payment Status</th>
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
                        return (
                            <tr>
                                <td>{data.customer_id}</td>
                                <td>{`${data.first_name}${' '}${data.last_name}`}</td>
                                <td>{data.mobile_no}</td>
                                <td>{data.email}</td>
                                <td>{data.rto_reg_no}</td>
                                <td>{data.vehicle_inspection_id}</td>
                                <td>{data.final_work_status}</td>
                                <td>{data.invoice_no}</td>
                                <td>{data.status == 'unpaid' && data.final_work_status == 'completed' ?
                                    <>
                                        <Button className='btn btn-danger' onClick={() => navigate('/paymentdetails')}>{data.status}</Button>
                                    </>
                                    :
                                    <>
                                        { data.status == 'unpaid' ?
                                            <>
                                                <Button className='btn btn-danger'>{data.status}</Button>
                                            </>
                                            :
                                            <>
                                                <Button className='btn btn-success'>{data.status}</Button>
                                            </>
                                        }
                                    </>
                                }</td>
                            </tr>
                        )
                    })} 
                </tbody>        
            </Table>
        </div>
    )
}

export default MasterPaymentStatus