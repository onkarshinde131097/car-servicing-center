import React from 'react'
import { useState,useEffect } from 'react';
import { URL } from './../../../config';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Form, Button, Col, Row, Table } from 'react-bootstrap';
import Complaint from './Complaint';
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

function MasterComplaint() {
    const [deptlist,setDeptlist] = useState([])
    const [data,setData] = useState([])
    const [dept_name,setDept_name] = useState('')

    const navigate = useNavigate()

    let token = localStorage.getItem('token')
    console.log(token);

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

    const loadallcomplaintlist = () => {
        const url = `${URL}/work/A_viewcomplaints`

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
              setData(result.data)
          }
        })
    }

    const loadcustomcomplaintlist = () => {
        const url = `${URL}/work/A_viewcustomcomplaints/${dept_name}`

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
              setData(result.data)
          }
        })
    }

    const loadcustomercomplaintlist = () => {
      const url = `${URL}/work/A_viewcustomercomplaints/${sessionStorage.getItem('customer_id')}`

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
            setData(result.data)
        }
      })
    }

    useEffect((e) => {
        if(sessionStorage.getItem('loginStatus') != 1)
        {
            navigate('/signin')
        }
        loaddeptlist()
        if(sessionStorage.getItem('customer_id'))
        {
          loadcustomercomplaintlist()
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
                          <h1 style={styles.heading2}>Customer Complaints</h1>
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
                  <Form.Label style={{fontSize:'120%',fontFamily:'serif',marginLeft:'30%'}}>Dept_name</Form.Label>
                </Form.Group>
                <Form.Group as={Col} xs={2}>
                    <Form.Select onChange={(e) => setDept_name(e.currentTarget.value)}>
                    <option>...other</option>
                    {deptlist.map((e) => {
                        return(
                          <option>{e.dept_name}</option>
                        )
                    })}
                    </Form.Select>
                </Form.Group>
                
                <Form.Group as={Col} xs={3}>
                  <Button variant="outline-success" style={{margin:'0 5% 0 0'}} onClick={() => loadcustomcomplaintlist()}>Custom Search</Button>
                  <Button variant="outline-success" onClick={() => loadallcomplaintlist()}>All_Complaints</Button>
                </Form.Group>
                

                <Form.Group as={Col} xs={3}>
                    <Button variant="outline-primary" style={{color:'black'}} onClick={() => navigate('/editcomplaintdata')}>Edit_Complaint_data</Button>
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

                  <Form.Group as={Col} xs={2}>
                  </Form.Group>

                  <Form.Group as={Col} xs={2}>
                    <Button variant="outline-primary" onClick={() => navigate('/addnewcomplaint')}>Add_New_Complaint</Button>
                  </Form.Group>

                  <Form.Group as={Col} xs={1}>
                    <Button variant="outline-primary" onClick={() => navigate('/editcomplaintdata')}>Edit_Complaint_data</Button>
                  </Form.Group>
                </Row>
              </>
            }
            <br />
            <Table responsive striped bordered hover size="xl" style={{background:'white'}}>
                <thead>
                    <tr>
                        <th>complaint_id</th>
                        <th>customer_id</th>
                        <th>customer_name</th>
                        <th>email</th>
                        <th>mobile_no</th>
                        <th>complaint_data</th>
                        <th>Organizational_comment</th>
                        <th>Dept_name</th>
                        <th>Complaint_Submission_Date</th>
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
                    return <Complaint data={data} />
                })} 
                </tbody>        
            </Table>

    </div>
  )
}

export default MasterComplaint