import React from 'react'
import axios from 'axios';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Form, Button, Col, Row } from 'react-bootstrap';
import CustomerNavbar from '../../../component/Navbar/CustomerNavbar/CustomerNavbar';
import { URL } from './../../../config';
import { toast } from 'react-toastify';

function Addnewinquiry() {
    const customer_id = sessionStorage.getItem('customer_id')
    const [data,setData] = useState('')
    const navigate = useNavigate()

    let token = localStorage.getItem('token')
    console.log(token);

    const addinquiry = () => {
        const url = `${URL}/inquiry/C_addnewinquiry/${customer_id}`
        if(data.length === 0)
        {
            toast.warning('please fill Inquiry text to Update')
        }
        else 
        {
            const body = {
                inquiry_data : data,
            }
            const options = {
                method: 'POST',
                headers: { 'token': token },
                data : body,
                url,
              };
              axios(options).then((Response) => {
                const result = Response.data
                if(result.status === 'success')
                {
                    toast.success('Inquiry raised successfully')
                    navigate('/inquirydetails')
                }
            })
        }
    }

    useEffect((e) => {
        if(sessionStorage.getItem('loginStatus') != 1)
        {
            navigate('/signin')
        }
    })

  return (
    <div>
        <CustomerNavbar />
        <br />
            <h2 style={{fontFamily:'serif',textAlign:'center',fontSize:'400%',border:'2px solid black',borderRadius:'5px',margin:'0 30% 2% 30%',background:'orange',color:'white'}}>Add New Inquiry</h2>
        <br />
        <div style={{border:'2px solid black',margin:'0 10% 1% 10%',padding:'1% 1% 1% 1%'}}>
        <Row className="mb-3">
            <Form.Group as={Col} xs={12}>
            <Form.Label><b>Customer_ID</b></Form.Label>
            </Form.Group>

            <Form.Group as={Col} xs={12}>
            <Form.Control type="text" value={sessionStorage.getItem('customer_id')} style={{fontFamily:'sans-serif'}}/>
            </Form.Group>
        </Row>
        <Row className="mb-3">
            <Form.Group as={Col} xs={12}> 
                <Form.Label><b>Customer_name</b></Form.Label>
                <Form.Control type="text" value={`${sessionStorage.getItem('first_name')}${' '}${sessionStorage.getItem('last_name')}`}/>
            </Form.Group>
        </Row>
        <Row className="mb-3">
            <Form.Group as={Col} xs={12}> 
                <Form.Label><b>Enter New Inquiry</b></Form.Label>
                <Form.Control as="textarea" rows={5} onChange={(e) => setData(e.target.value)} placeholder='Enter the inquiry text here...'/>
            </Form.Group>
        </Row>
        <Row className="mb-3">
            <Form.Group as={Col} xs={5} style={{margin:'3% 0 0 1%'}}>
                <Button variant="outline-success" onClick={() => addinquiry()}>Update_Data</Button>
            </Form.Group>
        </Row>
        <br />
        </div>
    </div>
  )
}

export default Addnewinquiry