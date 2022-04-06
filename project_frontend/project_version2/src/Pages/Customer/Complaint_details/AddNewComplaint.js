import React from 'react'
import axios from 'axios';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Form, Button, Col, Row } from 'react-bootstrap';
import CustomerNavbar from '../../../component/Navbar/CustomerNavbar/CustomerNavbar';
import { URL } from './../../../config';
import { toast } from 'react-toastify';

function AddNewComplaint() {
    const customer_id = sessionStorage.getItem('customer_id')
    const [data,setData] = useState('')
    const [dept_name,setDept_name] = useState('')
    const [deptlist,setDeptlist] = useState([])

    const navigate = useNavigate()

    let token = localStorage.getItem('token')
    console.log(token);

    const addcomplaint = () => {
        const url = `${URL}/work/C_addnewcomplaint/${customer_id}`
        if(data.length === 0)
        {
            toast.warning('please fill Inquiry text to Update')
        }
        else 
        {
            const body = {
                complaint_data : data,
                dept_name,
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
                    navigate('/mastercomplaint')
                }
                else
                {
                    console.log(result)
                }
            })
        }
    }

    const loaddeptlist = () => {
        const url = `${URL}/department/D_deptnamelist`

        const options = {
            method: 'GET',
            headers: { 'token': token },
            url,
        };
        axios(options).then((Response) => {
            const result = Response.data
            if(result.status === 'success')
            {
                console.log(result.data)
                toast.success('fetched')
                setDeptlist(result.data)
            }
        })
    }

    useEffect((e) => {
        if(sessionStorage.getItem('loginStatus') != 1)
        {
            navigate('/signin')
        }
        loaddeptlist()
    },[])

  return (
    <div>
        <CustomerNavbar />
        <br />
            <h2 style={{fontFamily:'serif',textAlign:'center',fontSize:'400%',border:'2px solid black',borderRadius:'5px',margin:'0 20% 2% 20%',background:'orange',color:'white'}}>Add New Complaint</h2>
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
        <Row  className="mb-3">
            <Form.Group as={Col} xs={8}>
                <Form.Label >Dept_name</Form.Label>
            </Form.Group>
            <Form.Group as={Col} xs={8}>
                <Form.Select onChange={(e) => setDept_name(e.currentTarget.value)}>
                    <option>...other</option>
                    {deptlist.map((e) => {
                        return(
                          <option>{e.dept_name}</option>
                        )
                    })}
                </Form.Select>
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
                <Button variant="outline-success" onClick={() => addcomplaint()}>Update_Data</Button>
            </Form.Group>
        </Row>
        <br />
        </div>
    </div>
  )
}

export default AddNewComplaint