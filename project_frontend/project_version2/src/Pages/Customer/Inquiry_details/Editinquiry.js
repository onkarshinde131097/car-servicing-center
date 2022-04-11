import React from 'react'
import axios from 'axios';
import { useState,useEffect } from 'react'; 
import { Form, Row, Col, Button } from 'react-bootstrap';
import { URL } from '../../../config';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';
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

function Editinquiry() {
    const [data, setData] = useState([])
    const [customerlist,setCustomerList] = useState([])
    const [inquirylist,setInquiryList] = useState([])
    const [customer_id,setCustomer_id] = useState(0)
    const [inquiry_id,setInquiry_id] = useState(0)
    const [inquiry_data,setInquiry_data] = useState('')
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

    const updatecustominquirydetails = () => {
        if(inquiry_data.length === 0)
        {
            toast.warning('please enter data to Update')
        }
        else 
        {
            const body = {
                inquiry_data,
            }
            const url = `${URL}/inquiry/C_updateinquiry/${inquiry_id}`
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
                    setData(result['data'])
                    console.log(result)
                    navigate('/inquirydetails')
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
            const url = `${URL}/inquiry//A_comment/${inquiry_id}`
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
                    navigate('/inquirydetails')
                }
            })
        }
    }

    const loadcustominquirydetails = () => {
        const url = `${URL}/inquiry/C_getallinquiriesbyid/${inquiry_id}`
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

    const loadinquiryidlist = () => {
        if(sessionStorage.getItem('customer_id'))
        {
            const url = `${URL}/inquiry/I_allinquiriesids/${sessionStorage.getItem('customer_id')}`
            const options = {
                method: 'GET',
                headers: { 'token': token },
                url,
            };
            axios(options).then((response) => {
                const result = response.data
                console.log(result)
                if (result['status'] == 'success') {
                    setInquiryList(result['data'])
                    console.log(result)
                }
            })
        }
        else
        {
            const url = `${URL}/inquiry/I_allinquiriesids/${customer_id}`
            const options = {
                method: 'GET',
                headers: { 'token': token },
                url,
            };
            axios(options).then((response) => {
                const result = response.data
                console.log(result)
                if (result['status'] == 'success') {
                    setInquiryList(result['data'])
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
            loadinquiryidlist()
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
                        <h1 style={styles.heading2}>Inquiry Edit Here</h1>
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
                        <Button variant="outline-success" onClick={() => loadinquiryidlist()}>Get Inquiry Data</Button>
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
                    <Form.Label  style={{fontSize:'120%',fontFamily:'serif',marginLeft:'30%'}}><b>Inquiry_Id</b></Form.Label>
                    </Form.Group>
                    <Form.Group as={Col} xs={3}>
                        <Form.Select onChange={(e) => setInquiry_id(e.currentTarget.value)}>
                        <option>...other</option>
                        {inquirylist.map((e) => {
                            return(
                                <option>{e.inquiry_id}</option>
                            )
                        })}
                        </Form.Select>
                    </Form.Group>

                    <Form.Group as={Col} xs={3}>
                        <Button variant="outline-success" onClick={() => loadcustominquirydetails()}>Update_Data</Button>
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
                    <Form.Label><b>Inquiry_id</b></Form.Label>
                    <Form.Control type="text" value={data.inquiry_id}/>
                </Form.Group>

                <Form.Group as={Col} xs={8}> 
                    <Form.Label><b>Customer_name</b></Form.Label>
                    <Form.Control type="text" value={`${data.first_name}${' '}${data.last_name}`}/>
                </Form.Group>
                
                <Form.Group as={Col} xs={8}> 
                    <Form.Label><b>Old Inquiry</b></Form.Label>
                    <Form.Control as="textarea" rows={5} value={data.inquiry_data}/>
                </Form.Group>

                <Form.Group as={Col} xs={8}> 
                    <Form.Label><b>New Inquiry</b></Form.Label>
                    <Form.Control as="textarea" rows={5} onChange={(e) => setInquiry_data(e.target.value)}/>
                </Form.Group>
                
                <Form.Group as={Col} xs={8}></Form.Group>

                <Form.Group as={Col} xs={5} style={{marginTop:'1%'}}>
                    <Button variant="outline-success" onClick={() => updatecustominquirydetails()}>Update_Inquiry</Button>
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
                        <Form.Label><b>Inquiry_id</b></Form.Label>
                        <Form.Control type="text" value={data.inquiry_id}/>
                    </Form.Group>

                    <Form.Group as={Col} xs={8}> 
                        <Form.Label><b>Customer_name</b></Form.Label>
                        <Form.Control type="text" value={`${data.first_name}${' '}${data.last_name}`}/>
                    </Form.Group>

                    <Form.Group as={Col} xs={8}> 
                        <Form.Label><b>Inquiry on</b></Form.Label>
                        <Form.Control type='text' value={`${formatDate(data.createdTimestamp)}${','}${formatDateAgo(data.createdTimestamp)}`}/>
                    </Form.Group>
                    
                    <Form.Group as={Col} xs={8}> 
                        <Form.Label><b>Inquiry Details</b></Form.Label>
                        <Form.Control as="textarea" rows={3} value={data.inquiry_data}/>
                    </Form.Group>

                    <Form.Group as={Col} xs={8}> 
                        <Form.Label><b>Old Reply details</b></Form.Label>
                        <Form.Control as="textarea" rows={3} value={data.organisational_comment}/>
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

export default Editinquiry