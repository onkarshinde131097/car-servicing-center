import React from 'react';
import { useState, useEffect } from 'react'
import CustomerFeedbackDetails from './customerFeedback'
import axios from 'axios';
import { URL } from '../../../../config';
import { Form, FormControl, Button, Col, Row } from 'react-bootstrap';
import WorkerNavbar from './../../../../component/Navbar/WorkerNavbar/WorkerNavbar';
import Sessionfeedbackbox from '../../../../component/Sessions/Sessionfeedbackbox';
import Sessioncustomerbox from './../../../../component/Sessions/Sessioncustomerbox';
import SessionPositiveFeedbackBox from './../../../../component/Sessions/SessionPositiveFeedbackBox';
import SessionNegativeFeedbackBox from './../../../../component/Sessions/SessionNegativeFeedbackBox';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';

function CustomerFeedbackInfo() {
    const [data, setData] = useState([])
    const navigate = useNavigate()
    
    let token = localStorage.getItem('token')
    console.log(token);

    const loadCustomerFeedbackDetails = () => {
      if(sessionStorage.getItem('role') == 'admin' || sessionStorage.getItem('role') == 'worker')
      { 
        const url = `${URL}/worker/W_viewallratings`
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
      else if(sessionStorage.getItem('customer_id'))
      {
          const customer_id = sessionStorage.getItem('customer_id')
          const url = `${URL}/worker/W_viewallratingsofcustomerid/${customer_id}`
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
          toast.warning('Sorry, I think Ypu dont have any Feedback given to services or May be Not sign in yet...')
      }
  }

  useEffect(() => {
    if(sessionStorage.getItem('loginStatus') != 1)
    {
      navigate('/signin')
    }
    loadCustomerFeedbackDetails()
  }, []);

    return (
        <div>
          <WorkerNavbar />
            <br />
            <Row>
              <Col xs={3}><Sessioncustomerbox /></Col>
              <Col xs={3}><Sessionfeedbackbox /></Col>
              <Col xs={3}><SessionPositiveFeedbackBox /></Col>
              <Col xs={3}><SessionNegativeFeedbackBox /></Col>
            </Row>
            <br />
            <Form className="d-flex">
              <FormControl
                type="search"
                placeholder="Search"
                className="me-2"
                aria-label="Search"
              />
              <Button variant="outline-success">Search</Button>
            </Form>
            <br />
            <div>
                {data.map((data) => {
                    return <CustomerFeedbackDetails data={data} />
                })}
            </div>
        </div>
    )

}

export default CustomerFeedbackInfo;