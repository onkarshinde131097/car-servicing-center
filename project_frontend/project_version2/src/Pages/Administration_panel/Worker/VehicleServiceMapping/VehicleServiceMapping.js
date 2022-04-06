import React from 'react'
import { useState, useEffect } from 'react';
import { Row, Form, Col, Button } from 'react-bootstrap';
import axios from 'axios';
import { toast } from 'react-toastify';
import CustomerNavbar from '../../../../component/Navbar/CustomerNavbar/CustomerNavbar';
import { URL } from './../../../../config';
import { useNavigate } from 'react-router';

function VehicleServiceMapping() {
    const [data,setData] = useState('')
    const [vehiclelist,setVehiclelist] = useState([])
    const [vehicleinspectionlist,setVehicleInspectionlist] = useState([])
    const [servicelist,setServicelist] = useState([])
    const [vehicle_id, setVehicle_id] = useState(0)
    const [vehicle_inspection_id, setVehicle_Inspection_id] = useState(0)
    const [service, setService] = useState(0)
    const [servicecomment, setServicecomment] = useState('')
    const navigate = useNavigate()

    let token = localStorage.getItem('token')
    console.log(token);

    const getvehiclelistaspercustomer = () => {
        const url = `${URL}/vehicle/V_vdetailsidlist`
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

    const getservicedetails = () => {
        const url = `${URL}/S_getservices`
        const options = {
            method: 'GET',
            headers: { 'token': token },
            url,
        };
        axios(options).then((response) => {
            const result = response.data
            if (result.status == 'success') 
            {
                console.log(result.data);
                toast.success('datafetched successfully...')
                setServicelist(result.data)
            } 
            else
            {
                console.log(result);
                toast.warning('Error while fetching data')
            }
        })
    }
    
    const getvehicleinspectioncomment = () => {
        const url = `${URL}/vehicle/V_inspectionComment/${sessionStorage.getItem('dept_id')}/${vehicle_inspection_id}`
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
                setData(result.data)
            } 
            else
            {
                console.log(result);
                toast.warning('Error while fetching data')
            }
        })
    }

    const handlechange = () => {
        if(service === 0)
        {
            toast.warning('select service from service list')
        }
        else if(servicecomment.length === 0)
        {
            toast.warning('Please add service advantage and need in inspection_comment')
        }
        else
        {
            updatevehicleservicedetails()
            updatevehicleinspectioncomment()
        }
    }

    const updatevehicleservicedetails = () => {
        const body =
        {
            service,
        }
        const url = `${URL}/vehicle/V_addservicingdetails/${sessionStorage.getItem('dept_id')}/${vehicle_inspection_id}`
        const options = {
            method: 'POST',
            headers: { 'token': token },
            data : body,
            url,
        };
        axios(options).then((response) => {
            const result = response.data
            if (result.status == 'success')
            {
                console.log(result);
                toast.success('datafetched successfully...')
            } 
            else
            {
                console.log(result);
                toast.warning('Error while fetching data')
            }
        })
    }

    const updatevehicleinspectioncomment = () => {
        const body =
        {
            servicecomment,
        }
        const url = `${URL}/vehicle/V_updateinspectionComment/${sessionStorage.getItem('dept_id')}/${vehicle_inspection_id}`
        const options = {
            method: 'PUT',
            headers: { 'token': token },
            data : body,
            url,
        };
        axios(options).then((response) => {
            const result = response.data
            if (result.status == 'success')
            {
                console.log(result);
                toast.success('datafetched successfully...')
            } 
            else
            {
                console.log(result);
                toast.warning('Error while fetching data')
            }
        })
    }

    
    const getvehicleinspectionlist = () => {
        // setFlag2(true)
        const url = `${URL}/vehicle/V_vehicleinspectionidlist/${vehicle_id}`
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
                setVehicleInspectionlist(result.data)
            } 
            else
            {
                console.log(result);
                toast.warning('Error while fetching data')
            }
        })
    }

    useEffect((e) => {
        if(sessionStorage.getItem('loginStatus') != 1)
        {
            navigate('/signin')
        }
        getvehiclelistaspercustomer()
        getservicedetails()
    },[])

  return (
    <div>
        <CustomerNavbar />
        <br />
            <h2 style={{fontFamily:'serif',textAlign:'center',fontSize:'400%',border:'2px solid black',borderRadius:'5px',margin:'0 20% 3% 20%',background:'orange',color:'white'}}>Service Inspection Mapping</h2>
        <br />
        <div style={{margin:'0 12% 1% 8%'}}>
        <div style={{padding:'1% 1% 1% 20%',border:'2px solid black'}}>
        <Row  className="mb-3">
            <Form.Group as={Col} xs={6}>
            <Form.Label><b>Vehicle ID</b></Form.Label>
                <Form.Select onChange={(e) => setVehicle_id(e.target.value)}>
                <option>...other</option>
                {vehiclelist.map((e) => {
                    return(
                        <option>{e.vehicle_id}</option>
                    )
                })}
                </Form.Select>
            </Form.Group>
            
            <Form.Group as={Col} xs={6}>
                <Form.Label>(Click me to Fetch Data)</Form.Label><br />
                <Button variant="primary" type="submit" as={Col} onClick={() => getvehicleinspectionlist()}>
                    Fetch Data
                </Button><br />    
            </Form.Group>
        </Row>
        <Row className="mb-3">
          <Form.Group as={Col} xs={6}>
          <Form.Label><b>Vehicle_Inspection_Details</b></Form.Label>
              <Form.Select onChange={(e) => setVehicle_Inspection_id(e.currentTarget.value)}>
              <option>...other</option>
              {vehicleinspectionlist.map((e) => {
                  return(
                      <option>{e.vehicle_inspection_id}</option>
                  )
              })}
              </Form.Select>
          </Form.Group>
          
          <Form.Group as={Col} xs={6}>
              <Form.Label>(Click me to Fetch Data)</Form.Label><br />
              <Button variant="primary" type="submit" as={Col} onClick={() => getvehicleinspectioncomment()}>
                  Fetch Data
              </Button><br />    
          </Form.Group>
      </Row>
      <Row className="mb-3">
            <Form.Group as={Col} xs={5}> 
                <Form.Label><b>staff_id</b></Form.Label>
                <Form.Control type="text" value={sessionStorage.getItem('staff_id')}/>
            </Form.Group>
            
            <Form.Group as={Col} xs={5}> 
                <Form.Label><b>dept_id</b></Form.Label>
                <Form.Control type="text" value={sessionStorage.getItem('dept_id')}/>
            </Form.Group>
      </Row>
      <Row className="mb-3">
            <Form.Group as={Col} xs={10}>
            <Form.Label><b>Required Service</b></Form.Label>
                <Form.Select onChange={(e) => setService(e.target.value)}>
                <option value={0}>select service...</option>
                {servicelist.map((e) => {
                    return(
                        <option value={e.service_id}>{e.service_name}</option>
                    )
                })}
                </Form.Select>
            </Form.Group>
      </Row>
      <Row>
            <Form.Group as={Col} xs={10}> 
                <Form.Label><b>Add Inspection Details</b></Form.Label><br />
                <Form.Label>( Please add Inspection details at next line as per service added...)</Form.Label>
                <Form.Control as="textarea" rows={5} defaultValue={data.inspection_comment} onChange={(e) => setServicecomment(e.target.value)}/>
            </Form.Group>
      </Row>
      <br />
      <Row>
        <Form.Group as={Col}>
            <Button variant="primary" type="submit" as={Col} onClick={() => handlechange()}>
                Add service
            </Button><br />    
          </Form.Group>
      </Row>
      </div>
      </div>
      <br />
    </div>
  )
}

export default VehicleServiceMapping

