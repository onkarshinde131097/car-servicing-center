import React from 'react'
import axios from 'axios';
import { useState,useEffect } from 'react';
import { URL } from '../../../config';
import { Form, Button, Col, Row, Table } from 'react-bootstrap';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';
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

function EditComplaintData() {
    const [data, setData] = useState([])
    const [customerlist,setCustomerList] = useState([])
    const [complaintlist,setComplaintList] = useState([])
    const [customer_id,setCustomer_id] = useState(0)
    const [complaint_id,setComplaint_id] = useState(0)
    const [complaint_data,setComplaint_data] = useState('')
    const [organizational_comment,setOrganisational_comment] = useState('')

    const navigate = useNavigate()

    let token = localStorage.getItem('token')
    console.log(token);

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

    const updatecustomcomplaintdetails = () => {
        if(complaint_data.length === 0)
        {
            toast.warning('please enter data to Update')
        }
        else 
        {
            const body = {
                complaint_data,
            }
            const url = `${URL}/work/A_updatecomplaints/${complaint_id}`
            const options = {
                method: 'PUT',
                headers: { 'token': token },
                data : body,
                url,
            };
            axios(options).then((response) => {
                const result = response.data
                console.log(result)
                if (result['status'] == 'success') {
                    console.log(result)
                    navigate('/mastercomplaint')
                }
            })
        }
    }

    const updateorganizationalcommentdetails = () => {
        if(organizational_comment.length === 0)
        {
            toast.warning('please enter text to Update reply')
        }
        else 
        {
            const body = {
                organizational_comment,
            }
            const url = `${URL}/work/A_commentcomplaints/${complaint_id}`
            const options = {
                method: 'PUT',
                headers: { 'token': token },
                data : body,
                url,
            };
            axios(options).then((response) => {
                const result = response.data
                console.log(result)
                if (result['status'] == 'success') {
                    toast.success('Replied successfully...')
                    console.log(result);
                    navigate('/mastercomplaint')
                }
            })
        }
    }

    const loadcustomcomplaintdetails = () => {
        const url = `${URL}/work/A_viewcomplaintsdata/${complaint_id}`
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

    const loadcomplaintidlist = () => {
        if(sessionStorage.getItem('customer_id'))
        {
            const url = `${URL}/work/C_getallcomplaintidlist/${sessionStorage.getItem('customer_id')}`
            const options = {
                method: 'GET',
                headers: { 'token': token },
                url,
            };
            axios(options).then((response) => {
                const result = response.data
                console.log(result)
                if (result['status'] == 'success') {
                    setComplaintList(result['data'])
                    console.log(result)
                }
            })
        }
        else
        {
            const url = `${URL}/work/C_getallcomplaintidlist/${customer_id}`
            const options = {
                method: 'GET',
                headers: { 'token': token },
                url,
            };
            axios(options).then((response) => {
                const result = response.data
                console.log(result)
                if (result['status'] == 'success') {
                    setComplaintList(result['data'])
                    console.log(result)
                }
            })
        }
    }

    useEffect((e) => {
        if(sessionStorage.getItem('loginStatus') != 1)
        {
            navigate('/signin')
        }
        loadcustomeridlist()
        if(sessionStorage.getItem('customer_id'))
        {
            loadcomplaintidlist()
        }
    }, [])


  return (
    <div>
            <br />
                <Card sx={{ display: 'flex' }}>
                    <CardActionArea>
                    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                        <CardContent>
                        <Typography component="div" variant="h5">
                        <h1 style={styles.heading2}>Update Complaint Details</h1>
                        </Typography>
                        </CardContent>
                    </Box>
                    </CardActionArea>
                </Card>
            <br />
            <div style={{border:'2px solid black',margin:'1% 5% 1% 5%'}}>
            <div style={{margin:'1% 0 1% 25%'}}>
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
                        <Button variant="outline-success" onClick={() => loadcomplaintidlist()}>Get Inquiry Data</Button>
                    </Form.Group>

                    <Form.Group as={Col} xs={4}>
                    </Form.Group>
                </Row>
                :
                <>
                <Row className="mb-3">
                    <Form.Group as={Col} xs={2}>
                    <Form.Label style={{fontSize:'120%',fontFamily:'serif',marginLeft:'30%'}}><b>Customer_ID</b></Form.Label>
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
            { customer_id != 0 || sessionStorage.getItem('customer_id') ?
                <Row className="mb-3">
                    <Form.Group as={Col} xs={2}>
                    <Form.Label  style={{fontSize:'120%',fontFamily:'serif',marginLeft:'30%'}}><b>Complaint_Id</b></Form.Label>
                    </Form.Group>
                    <Form.Group as={Col} xs={3}>
                        <Form.Select onChange={(e) => setComplaint_id(e.currentTarget.value)}>
                        <option>...other</option>
                        {complaintlist.map((e) => {
                            return(
                                <option>{e.complaint_id}</option>
                            )
                        })}
                        </Form.Select>
                    </Form.Group>

                    <Form.Group as={Col} xs={3}>
                        <Button variant="outline-success" onClick={() => loadcustomcomplaintdetails()}>Update_Data</Button>
                    </Form.Group>

                    <Form.Group as={Col} xs={4}>
                    </Form.Group>
                </Row>
                :
                <>
                    {'Waiting for Customer_id'}
                </>
            }
            <br />
            { data.length != 0 && sessionStorage.getItem('customer_id') ?
            <Row  className="mb-3">
                <Form.Group as={Col} xs={4}> 
                    <Form.Label><b>Customer_id</b></Form.Label>
                    <Form.Control type="text" value={data.customer_id}/>
                </Form.Group>

                <Form.Group as={Col} xs={4}> 
                    <Form.Label><b>Complaint_id</b></Form.Label>
                    <Form.Control type="text" value={data.complaint_id}/>
                </Form.Group>

                <Form.Group as={Col} xs={8}> 
                    <Form.Label><b>Customer_name</b></Form.Label>
                    <Form.Control type="text" value={`${data.first_name}${' '}${data.last_name}`}/>
                </Form.Group>
                
                <Form.Group as={Col} xs={8}> 
                    <Form.Label><b>Old Complaint Data</b></Form.Label>
                    <Form.Control as="textarea" rows={5} value={data.complaint_data}/>
                </Form.Group>

                <Form.Group as={Col} xs={8}> 
                    <Form.Label><b>New Complaint Data</b></Form.Label>
                    <Form.Control as="textarea" rows={5} onChange={(e) => setComplaint_data(e.target.value)}/>
                </Form.Group>
                
                <Form.Group as={Col} xs={8}></Form.Group>

                <Form.Group as={Col} xs={5} style={{marginTop:'1%'}}>
                    <Button variant="outline-success" onClick={() => updatecustomcomplaintdetails()}>Update_Inquiry</Button>
                </Form.Group>
            </Row>
            :
            <>
            { data.length != 0 ?
                <Row  className="mb-3">
                    <Form.Group as={Col} xs={4}> 
                        <Form.Label><b>Customer_id</b></Form.Label>
                        <Form.Control type="text" value={data.customer_id}/>
                    </Form.Group>

                    <Form.Group as={Col} xs={4}> 
                        <Form.Label><b>Complaint_id</b></Form.Label>
                        <Form.Control type="text" value={data.complaint_id}/>
                    </Form.Group>

                    <Form.Group as={Col} xs={8}> 
                        <Form.Label><b>Customer_name</b></Form.Label>
                        <Form.Control type="text" value={`${data.first_name}${' '}${data.last_name}`}/>
                    </Form.Group>

                    <Form.Group as={Col} xs={8}> 
                        <Form.Label><b>Customer_Contact_no</b></Form.Label>
                        <Form.Control type="text" value={data.mobile_no}/>
                    </Form.Group>

                    <Form.Group as={Col} xs={8}> 
                        <Form.Label><b>Customer_email</b></Form.Label>
                        <Form.Control type="text" value={data.email}/>
                    </Form.Group>

                    <Form.Group as={Col} xs={8}> 
                        <Form.Label><b>Complaint Submission Date</b></Form.Label>
                        <Form.Control type='text' value={`${formatDate(data.createdTimestamp)}${','}${formatDateAgo(data.createdTimestamp)}`}/>
                    </Form.Group>
                    
                    <Form.Group as={Col} xs={8}> 
                        <Form.Label><b>Complaint Details</b></Form.Label>
                        <Form.Control as="textarea" rows={3} value={data.complaint_data}/>
                    </Form.Group>

                    <Form.Group as={Col} xs={8}> 
                        <Form.Label><b>Old Reply details</b></Form.Label>
                        <Form.Control as="textarea" rows={3} value={data.organizational_comment}/>
                    </Form.Group>

                    <Form.Group as={Col} xs={8}> 
                        <Form.Label><b>Enter New Reply</b></Form.Label>
                        <Form.Control as="textarea" rows={5} onChange={(e) => setOrganisational_comment(e.target.value)}/>
                    </Form.Group>
                    
                    <Form.Group as={Col} xs={8}></Form.Group>

                    <Form.Group as={Col} xs={5} style={{marginTop:'1%'}}>
                        <Button variant="outline-success" onClick={() => updateorganizationalcommentdetails()}>Update_Reply</Button>
                    </Form.Group>
                </Row>
                :
                <>
                    {'Waiting for Data'}
                </>
                }
            </>
            }
            </div>
        </div>
    </div>
  )
}

export default EditComplaintData