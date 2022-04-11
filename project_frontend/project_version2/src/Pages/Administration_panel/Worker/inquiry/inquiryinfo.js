import React from 'react';
import { useState, useEffect } from 'react'
import Inquiry from './inquiry'
import axios from 'axios';
import { URL } from '../../../../config';
import { Table, Form, Button, Col, Row } from 'react-bootstrap';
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

function Inquiryinfo() {
    const [data, setData] = useState([])
    const [customerlist,setCustomerList] = useState([])
    const [customer_id,setCustomer_id] = useState(0)

    const navigate = useNavigate()

    let token = localStorage.getItem('token')
    console.log(token);

    const loadinquiryDetails = () => {
      if(sessionStorage.getItem('customer_id'))
      {
        const url = `${URL}/inquiry/C_getallinquiries/${sessionStorage.getItem('customer_id')}`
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

    const loadcustominquirydetails = () => {
      const url = `${URL}/inquiry/C_getallinquiries/${customer_id}`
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

    const loadallinquirydetails = () => {
      const url = `${URL}/inquiry/A_allinquiries`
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

    const handlechange = () => {
      if(customer_id != 0)
      {
        loadcustominquirydetails()
      }
    }

    useEffect(() => {
      if(sessionStorage.getItem('loginStatus') != 1)
      {
        navigate('/signin')
      }
      loadcustomeridlist()
      if(sessionStorage.getItem('customer_id'))
      {
      loadinquiryDetails()
      }
    }, []);

    return (
        <div>
          <br />
              <Card sx={{ display: 'flex' }}>
                  <CardActionArea>
                    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                      <CardContent>
                        <Typography component="div" variant="h5">
                          <h1 style={styles.heading2}>Customer Inquiry Details</h1>
                        </Typography>
                      </CardContent>
                    </Box>
                  </CardActionArea>
              </Card>
          <br />

             {/* customer list */}
             { !sessionStorage.getItem('customer_id') ?
              <Row className="mb-3">
                <Form.Group as={Col} xs={2}>
                  <Form.Label style={{fontSize:'120%',fontFamily:'serif',marginLeft:'30%'}}>Customer_Id</Form.Label>
                </Form.Group>
                <Form.Group as={Col} xs={2}>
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
                  <Button variant="outline-success" onClick={() => handlechange()} style={{margin:'0 5% 0 0'}}>Custom Search</Button>
                  <Button variant="outline-success" onClick={() => loadallinquirydetails()}>All inquiry</Button>
                </Form.Group>

                <Form.Group as={Col} xs={3}>
                    <Button variant="outline-primary" onClick={() => navigate('/editinquiry')} style={{color:'black'}}>Edit_inquiry_data</Button>
                  </Form.Group>
              </Row>
              :
              <>
                <Row className="mb-3">
                  <Form.Group as={Col} xs={2}>
                    <Form.Label><b>Customer_ID</b></Form.Label>
                  </Form.Group>

                  <Form.Group as={Col} xs={3}>
                    <Form.Control type="text" value={sessionStorage.getItem('customer_id')} style={{fontFamily:'sans-serif'}}/>
                  </Form.Group>

                  <Form.Group as={Col} xs={3}>
                    <Button variant="outline-success" onClick={() => loadinquiryDetails()}>Get_data</Button>
                  </Form.Group>

                  <Form.Group as={Col} xs={1}>
                  </Form.Group>

                  <Form.Group as={Col} xs={1} style={{marginRight:'3%'}}>
                    <Button variant="outline-primary" onClick={() => navigate('/addnewinquiry')} style={{color:'black'}}>add_new_inquiry</Button>
                  </Form.Group>

                  <Form.Group as={Col} xs={1}>
                    <Button variant="outline-primary" onClick={() => navigate('/editinquiry')} style={{color:'black'}}>Edit_inquiry_data</Button>
                  </Form.Group>
                </Row>
              </>
            }
            <br />
            <Table responsive striped bordered hover size="xl" style={{background:'white'}}>
                <thead>
                    <tr>
                    <th>customer_id</th>
                    <th>customer_name</th>
                    <th>email</th>
                    <th>mobile_no</th>
                    <th>inquiry_data</th>
                    <th>Staff_Commented</th>
                    <th>Inquiry On</th>
                    {sessionStorage.getItem('customer_id') ?
                      <>
                          <th>Operation</th>
                      </>
                      :
                      <></>
                      }
                    </tr>
                </thead>
                <tbody>
                {data.map((data) => {
                    return <Inquiry data={data} />
                })} 
                </tbody>        
            </Table>
        </div>
    )

}

export default Inquiryinfo;