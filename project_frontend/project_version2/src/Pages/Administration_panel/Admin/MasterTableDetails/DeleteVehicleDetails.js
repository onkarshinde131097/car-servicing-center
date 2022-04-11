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

function DeleteMasterTable() {
    const [data, setData] = useState([])
    const [chasis_no, setChasis_No] = useState('')
    const [customerlist,setCustomerlist] = useState([])
    const [vehiclelist,setVehiclelist] = useState([])
    const [customer_id, setCustomer_Id] = useState(0)
    const [vehicle_id, setVehicle_Id] = useState(0)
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

    useEffect(() => {
      if(sessionStorage.getItem('loginStatus') != 1)
      {
        navigate('/signin')
      }
      getcustomerlist()
      loadVehicleDetails()
    }, []);

    return (
        <div>
          <br />
              <Card sx={{ display: 'flex' }}>
                  <CardActionArea>
                    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                      <CardContent>
                        <Typography component="div" variant="h5">
                        <h1 style={styles.heading2}>Delete from Master Details</h1>
                        </Typography>
                      </CardContent>
                    </Box>
                  </CardActionArea>
              </Card>
            <br />
            ( <b>Note</b> : If you want to delete whole vehicle details Use below <b>Method by entering correct chasis_no</b> OR you can <b>delete details by service with delete service button</b>... )
            <table>
              <tr>
                <td xs={1}>
                  <Form className="d-flex" style={{width:'200%'}}>
                    <FormControl
                      type="text"
                      placeholder="Search by chasis_no"
                      className="me-2"
                      aria-label="Search"
                      title='Search by Company_Name'
                      onChange={(e) => {
                        setChasis_No(e.target.value)
                      }}
                    />
                    <Button variant="outline-success" style={{marginRight:'10%'}}>Search</Button>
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
            <TableCell align="center">Customer_Name</TableCell>
            <TableCell align="center">Company_Name</TableCell>
            <TableCell align="center">Model</TableCell>
            <TableCell align="center">Chasis_No.</TableCell>
            <TableCell align="center">RTO_Reg_No.</TableCell>
            <TableCell align="center">Final_Work_Details</TableCell>
            <TableCell align="center">Vehicle Registered On</TableCell>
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

export default DeleteMasterTable

function Details({data}) {
    const [open, setOpen] = useState(false);
    let token = localStorage.getItem('token')
    console.log(token);
    
    function DeleteVehicleService(data){
      console.log(data);
      const inspection_details_id = data.inspection_details_id
      const service_id = data.service_id
      console.log(inspection_details_id);
      console.log(service_id);

      const url = `${URL}/admin/A_deleteservicehistoryofvehicle/${inspection_details_id}/${service_id}`
      const options = {
        method: 'DELETE',
        headers: { 'token': token },
        url,
      };
      axios(options).then((response) => {
        const result = response.data
        if (result['status'] == 'success') {
          toast.success(`${data.service_id} is deleted for vehicle_id : ${data.vehicle_id} successfully...`)
          console.log(result)
          window.location.reload()
        }
        else
        {
          console.log(result)
          toast.warning('Error occured, vehicle details are not deleted...')
        }
      })
    }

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
               Service History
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
                    <TableCell align="center">Delete Service</TableCell>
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
                            <TableCell align="center"><Button onClick={()=>DeleteVehicleService(e)} style={{backgroundColor:'red',fontSize:'13px',textOrientation:'mixed'}}>Delete_Service</Button></TableCell>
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




