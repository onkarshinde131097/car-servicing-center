import * as React from 'react';
import Box from '@mui/material/Box';
import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import axios from 'axios';
import { useState, useEffect } from 'react'
import { Form, FormControl, Button, Col, Row } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { URL } from './../../../../config';
import { formatDate, formatDateAgo } from './../../../../Utils';
import { useNavigate } from 'react-router';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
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

function MasterTable() {
    const [data, setData] = useState([])
    const [chasis_no, setChasis_No] = useState('')
    const [service_name,setService_Name] = useState('')
    const [customer_id, setCustomer_Id] = useState(0)
    const [vehicle_id, setVehicle_Id] = useState(0)
    const [staff_id, setStaff_Id] = useState(0)
    const [model, setModel] = useState('')
    const [company_name, setCompany_Name] = useState('')
    const [check, setCheck] = useState(false)
    const [customerlist,setCustomerlist] = useState([])
    const [vehiclelist,setVehiclelist] = useState([])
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
          setCustomerlist(result.data)
        } 
        else
        {
          console.log(result);
          toast.warning('Error while fetching data')
        }
      })
    }

    const getvehiclelistaspercustomer = () => {

      if(sessionStorage.getItem('customer_id'))
      {
        const customer_id = sessionStorage.getItem('customer_id')
        const url = `${URL}/admin/A_vehicleidlistbycustomer/${customer_id}`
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
            setVehiclelist(result.data)
          } 
          else
          {
            console.log(result);
            toast.warning('Error while fetching data')
          }
        })
      }
      else
      {
        const url = `${URL}/admin/A_vehicleidlistbycustomer/${customer_id}`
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
            setVehiclelist(result.data)
          } 
          else
          {
            console.log(result);
            toast.warning('Error while fetching data')
          }
        })
      } 
    }

    const loadVehicleDetails = () => {
      if(sessionStorage.getItem('customer_id'))
      {
        const url = `${URL}/admin/master/${sessionStorage.getItem('customer_id')}/${vehicle_id}`
        const options = {
          method: 'GET',
          headers: { 'token': token },
          url,
        };
        axios(options).then((response) => {
          const result = response.data
          if (result['status'] == 'success') {
              setData(result['data'])
              console.log(result)
          }
          else
          {
            console.log(result)
          }
        })
      }
      else
      {
        const url = `${URL}/admin/master/${customer_id}/${vehicle_id}`
        const options = {
          method: 'GET',
          headers: { 'token': token },
          url,
        };
        axios(options).then((response) => {
          const result = response.data
          if (result['status'] == 'success') {
              setData(result['data'])
              console.log(result)
          }
        })
      }
    }

    const loadMasterDetails = () => {
      const data = new FormData()
      console.log(data);
      if(chasis_no.length !== 0)
      {
        data.append('chasis_no',chasis_no)
      }
      if(service_name.length !== 0)
      {
        data.append('service_name',service_name)
      }
      if(customer_id !== 0)
      {
        data.append('customer_id',customer_id)
      }
      if(staff_id !== 0)
      {
        data.append('staff_id',staff_id)
      }
      if(model.length !== 0)
      {
        data.append('model',model)
      }
      if(company_name.length !== 0)
      {
        data.append('company_name',company_name)
      }

      if(( chasis_no.length != 0 || service_name.length != 0 || customer_id != 0 || staff_id != 0 || model.length != 0 || company_name.length != 0 ) && check === true)
      {
        console.log(check);
        console.log(...data);
        const url = `${URL}/admin/conditionalmaster`
        const options = {
          method: 'GET',
          headers: { 'token': token },
          data,
          url,
        };
        axios(options).then((response) => {
            const result = response.data
            if (result['status'] == 'success') {
                setData(result['data'])
                console.log(result)
                toast.success('data fetched')
            }
            else
            {
              console.log(result)
              toast.warning('error')
            }
        })
      }
      else
      {
        console.log(check);
        toast.warning('For using Master Search Please Unable Checkbox Also put any value for as input...')
        // window.location.reload()
      }
    }
  
    useEffect(() => {
      if(sessionStorage.getItem('loginStatus') != 1)
      {
          navigate('/signin')
      }

      if(!check)
      {
        loadVehicleDetails()
      }
      else
      {
        loadMasterDetails()
      }
      if(sessionStorage.getItem('customer_id'))
      {
        getvehiclelistaspercustomer()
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
                      <h1 style={styles.heading2}>Master Vehicle Details</h1>
                      </Typography>
                    </CardContent>
                  </Box>
                </CardActionArea>
            </Card>
          <br />
            ( Note : Click on checkbox to Unable Master Search )
            <table>
              <tr>
              <td xs={4}>
                  <label>
                    <input type="checkbox" value="" placeholder='Master Search' onChange={(e) => {
                        setCheck(!check)
                      }}/>
                    Check
                  </label>
              </td>
                <td xs={4}>
                  <Form className="d-flex">
                    <FormControl
                      type="text"
                      placeholder="Search by chasis_no"
                      className="me-2"
                      aria-label="Search"
                      onChange={(e) => {
                        setChasis_No(e.target.value)
                      }}
                    />
                  </Form>
                </td>
                <td xs={4}>
                  <Form className="d-flex">
                    <FormControl
                      type="text"
                      placeholder="Search by service_name"
                      className="me-2"
                      aria-label="Search"
                      onChange={(e) => {
                        setService_Name(e.target.value)
                      }}
                    />
                  </Form>
                </td>
                <td xs={4}>
                  <Form className="d-flex">
                    <FormControl
                      type="number"
                      placeholder="Search by Customer_id"
                      className="me-2"
                      aria-label="Search"
                      title='Search by Customer_id'
                      onChange={(e) => {
                        setCustomer_Id(e.target.value)
                      }}
                    />
                  </Form>
                </td>
                <td xs={4}>
                  <Form className="d-flex">
                    <FormControl
                      type="number"
                      placeholder="Search by Staff_id"
                      className="me-2"
                      aria-label="Search"
                      onChange={(e) => {
                        setStaff_Id(e.target.value)
                      }}
                    />
                  </Form>
                </td>
                <td xs={4}>
                  <Form className="d-flex">
                    <FormControl
                      type="text"
                      placeholder="Search by Model"
                      className="me-2"
                      aria-label="Search"
                      onChange={(e) => {
                        setModel(e.target.value)
                      }}
                    />
                  </Form>
                </td>
                <td xs={4}>
                  <Form className="d-flex">
                    <FormControl
                      type="text"
                      placeholder="Search by Company_Name"
                      className="me-2"
                      aria-label="Search"
                      title='Search by Company_Name'
                      onChange={(e) => {
                        setCompany_Name(e.target.value)
                      }}
                    />
                    <Button variant="outline-success" style={{marginRight:'10%'}} onClick={loadMasterDetails}>Search</Button>
                  </Form>
                </td>
              </tr>
            </table>
          <br />
        <Row>
          { sessionStorage.getItem('customer_id') ?
          <>
            <Form.Group as={Col}>
              <Form.Label><b>Customer ID</b></Form.Label>
              <Form.Control type="text" value={sessionStorage.getItem('customer_id')} style={{fontFamily:'sans-serif'}}/>
            </Form.Group>
          </>
          :
          <>
            <Form.Group as={Col}>
            <Form.Label><b>Customer ID</b></Form.Label>
                <Form.Select onChange={(e) => setCustomer_Id(e.target.value)}>
                <option>select customer...</option>
                {customerlist.map((e) => {
                    return(
                        <option>{e.customer_id}</option>
                    )
                })}
                </Form.Select>
            </Form.Group>

            <Form.Group as={Col}>
              <Form.Label>(Click me to Fetch Data)</Form.Label><br />
              <Button variant="primary" type="submit" as={Col} onClick={(e) => {getvehiclelistaspercustomer()}}>
                  Fetch vehicle details
              </Button><br />    
            </Form.Group>
          </>
          }
          { customer_id != 0 || sessionStorage.getItem('customer_id') ?
          <>
            <Form.Group as={Col}>
            <Form.Label><b>Vehicle ID</b></Form.Label>
                <Form.Select onChange={(e) => setVehicle_Id(e.currentTarget.value)}>
                <option>...other</option>
                {vehiclelist.map((e) => {
                    return(
                        <option>{e.vehicle_id}</option>
                    )
                })}
                </Form.Select>
            </Form.Group>
            
            <Form.Group as={Col} xs={4}>
                <Form.Label>(Click me to Fetch Data)</Form.Label><br />
                <Button variant="primary" type="submit" as={Col} onClick={(e) => {loadVehicleDetails()}}>
                    Fetch vehicle details
                </Button><br />    
            </Form.Group>
          </>
          :
          <>
            {'Waiting for customer_id'}
          </>
          }
        </Row>
        <br />
    <TableContainer component={Paper}>
      <Table aria-label="collapsible table">
        <TableHead>
          <TableRow>
            <TableCell />
            <TableCell align="center">Customer_Id</TableCell>
            <TableCell align="center">Vehicle_Id</TableCell>
            <TableCell align="center">Vehicle_Inspection_Id</TableCell>
            <TableCell align="center">Customer_Name</TableCell>
            <TableCell align="center">Company_Name</TableCell>
            <TableCell align="center">Model</TableCell>
            <TableCell align="center">Chasis_No.</TableCell>
            <TableCell align="center">RTO_Reg_No.</TableCell>
            <TableCell align="center">Final_Work_Details</TableCell>
            <TableCell align="center">Vehicle_Registered_On</TableCell>
            <TableCell />
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((data) => (
            <Details data={data} />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
    <br />
    </div>
  )
}

export default MasterTable

function Details({data}) {
    const [open, setOpen] = useState(false);

    return (
    <React.Fragment>
      <TableRow sx={{ '& > *': { borderBottom: 'unset' }}}>
        <TableCell>
          <IconButton
            aria-label="expand row"
            size="small"
            onClick={() => setOpen(!open)}
          >
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
        <TableCell align="center">{data.customer_id}</TableCell>
        <TableCell align="center">{data.vehicle_id}</TableCell>
        <TableCell align="center">{data.vehicle_inspection_id}</TableCell>
        <TableCell align="center">{`${data.first_name}${' '}${data.last_name}`}</TableCell>
        <TableCell align="center">{data.company_name}</TableCell>
        <TableCell align="center">{data.model}</TableCell>
        <TableCell align="center">{data.chasis_no}</TableCell>
        <TableCell align="center">{data.rto_reg_no}</TableCell>
        <TableCell align="center">{data.final_work_status}</TableCell>
        <TableCell align="center">{`${formatDate(data.createdTimestamp)}${' '}${formatDateAgo(data.createdTimestamp)}`}</TableCell>
      </TableRow>
      <TableRow>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={9}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ margin: 1 }}>
              <Typography variant="h6" gutterBottom component="div" style={styles.heading2}>
               Service Detailing
              </Typography>
              <Table>
                <TableHead>
                  <TableRow>
                  <TableCell />
                    <TableCell align="center">Staff_Id</TableCell>
                    <TableCell align="center">Staff_Contact</TableCell>
                    <TableCell align="center">Staff_Name</TableCell>
                    <TableCell align="center">Dept_Name</TableCell>
                    <TableCell align="center">Dept Work_Status</TableCell>
                    <TableCell align="center">Inspection Date</TableCell>
                    <TableCell align="center">Service_Id</TableCell>
                    <TableCell align="center">Service_Name</TableCell>
                    <TableCell align="center">Service_Cost</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                    {data.servicedetails.map((e) => {
                      return(
                        <TableRow>
                            <TableCell />
                            <TableCell component="th" scope="row" align="center">{e.Staff_id}</TableCell>
                            <TableCell align="center">{e.mobile_no}</TableCell>
                            <TableCell align="center">{`${e.First_name}${' '}${e.Last_name}`}</TableCell>
                            <TableCell align="center">{e.dept_name}</TableCell>
                            <TableCell align="center">{e.dept_work_status}</TableCell>
                            <TableCell align="center">{`${formatDate(data.createdTimestamp)}${' '}${formatDateAgo(data.createdTimestamp)}`}</TableCell>
                            <TableCell align="center">{e.service_id}</TableCell>
                            <TableCell align="center">{e.service_name}</TableCell>
                            <TableCell align="center">{e.service_cost}</TableCell>
                            {/* moment(e.inspection_date).format('MMM DD, YYYY')}({moment(e.inspection_date).fromNow() */}
                        </TableRow>
                      )
                    })}
                </TableBody>
              </Table>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </React.Fragment>
  );
}

