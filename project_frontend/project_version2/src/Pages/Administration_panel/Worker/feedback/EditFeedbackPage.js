import React from 'react'
import { useState, useEffect } from 'react';
import { Form, Row, Col, Button } from 'react-bootstrap';
import { useLocation, useNavigate } from 'react-router';
import { URL } from './../../../../config';
import { toast } from 'react-toastify';
import axios from 'axios';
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

function EditFeedbackPage() {
    const [feedback_data,setFeedback_data] = useState('')
    const { state } = useLocation()
    const navigate = useNavigate()
    const { data } = state

    let token = localStorage.getItem('token')
    console.log(token);

    const updatefeedbackdata = () => {
        const url = `${URL}/work/C_updatefeedback/${data.feedback_id}`
        if(feedback_data.length === 0)
        {
            toast.warning('Please enter any data')
        }
        else
        {
            const body = {
                feedback_data,
            }
                const options = {
                    method: 'PUT',
                    headers: { 'token': token },
                    data : body,
                    url,
                };
                axios(options).then((Response) => {
                const result = Response.data
                if(result.status === 'success')
                {
                    toast.success('Data Updated')
                    navigate('/departmentalfeedback')
                }
                else
                {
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
    },[])

  return (
    <div>
        <br />
            <Card sx={{ display: 'flex' }}>
                <CardActionArea>
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                    <CardContent>
                    <Typography component="div" variant="h5">
                    <h1 style={styles.heading2}>Edit Your Feedbacks !</h1>
                    </Typography>
                    </CardContent>
                </Box>
                </CardActionArea>
            </Card>
        <br />
        <div style={{border:'2px solid black',margin:'1% 5% 1% 5%',padding:'2% 1% 2% 10%',background:'white'}}>
        <Row  className="mb-3">
            <Form.Group as={Col} xs={5}> 
                <Form.Label><b>Customer_id</b></Form.Label>
                <Form.Control type="text"  value={data.customer_id}/>
            </Form.Group>

            <Form.Group as={Col} xs={5}> 
                <Form.Label><b>Feedback_id</b></Form.Label>
                <Form.Control type="text"  value={data.feedback_id}/>
            </Form.Group>

            <Form.Group as={Col} xs={5}> 
                <Form.Label><b>Customer_name</b></Form.Label>
                <Form.Control type="text" value={`${data.cust_fname}${' '}${data.cust_lname}`}/> 
                {/* value={`${data.first_name}${' '}${data.last_name}`} */}
            </Form.Group>

            <Form.Group as={Col} xs={5}> 
                <Form.Label><b>Dept_Name</b></Form.Label>
                <Form.Control type="text" value={data.dept_name}/> 
                {/* value={`${data.first_name}${' '}${data.last_name}`} */}
            </Form.Group>

            <Form.Group as={Col} xs={10}> 
                <Form.Label><b>Feedback Date</b></Form.Label>
                <h6>( Please made changes )</h6>
                <Form.Control as="textarea" rows={3} defaultValue={data.feedback_data} onChange={(e) => setFeedback_data(e.target.value)}/>
                {/* value={`${formatDate(data.createdTimestamp)}${','}${formatDateAgo(data.createdTimestamp)}`} */}
            </Form.Group>

            <Form.Group as={Col} xs={5} style={{marginTop:'1%'}}>
                <Button variant="outline-success" onClick={() => updatefeedbackdata()}>Update_Reply</Button>
            </Form.Group>
        </Row>
    </div>
    </div>
  )
}

export default EditFeedbackPage