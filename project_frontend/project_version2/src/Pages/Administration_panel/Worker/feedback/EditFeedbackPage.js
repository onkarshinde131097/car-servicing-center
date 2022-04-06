import React from 'react'
import { useState, useEffect } from 'react';
import { Form, Row, Col, Button } from 'react-bootstrap';
import CustomerNavbar from '../../../../component/Navbar/CustomerNavbar/CustomerNavbar';
import { useLocation, useNavigate } from 'react-router';
import { URL } from './../../../../config';
import { toast } from 'react-toastify';
import axios from 'axios';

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
        <CustomerNavbar />
        <br />
        <h2 style={{fontFamily:'serif',textAlign:'center',fontSize:'400%',border:'2px solid black',borderRadius:'5px',margin:'0 20% 0 20%',background:'orange',color:'white'}}>Upadate Feedback Details</h2>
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
// createdTimestamp: "2022-03-03T21:35:29.000Z"
// cust_fname: "Mahesh"
// cust_lname: "kale"
// customer_id: 2
// dept_id: 10
// dept_name: "Car Pick-up"
// feedback_data: "Pick-up team is lazy, Worst experience with both pick-up & drop team"
// feedback_id: 5
// rating: 1
export default EditFeedbackPage