import React from 'react'
import { useState,useEffect } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import axios from 'axios'
import { useNavigate } from 'react-router'
import { Form,Col,Row,Button } from 'react-bootstrap'
import { URL } from './../../../../config';
import AdminNavbar from './../../../../component/Navbar/AdminNavbar/AdminNavbar';

const WorkerVehicleMapping = () => {
    const [data, setData] = useState([])
    const [vid, setvid] = useState([])
    const [vidata, setVIData] = useState([])
    const [videtails, setVIDetails] = useState([])
    const [dept_id, setDept_Id] = useState(0)
    const [vehicle_id, setVehicle_Id] = useState()
    const [flag, setFlag] = useState(false)
    const [vehicle_inspection_id, setVehicle_Inspection_Id] = useState(0)
    const navigate = useNavigate()
    
    const loadvehicledetails =() =>{
        const url = `${URL}/vehicle/V_cuvehicledetailsbyVid/${vehicle_id}`
          axios.get(url).then((response) => {
          const result = response.data
          if(result['status'] == 'success') {
            setData(result['data'])
                console.log(result)
                toast.success('data fetched successfully...')
                console.log(vehicle_inspection_id);
                setFlag(true)
                loadvehicleinspectionid()
            }
        })
    }

    const loadvehicledetailsid =() =>{
        const url = `${URL}/vehicle/V_vdetailsidlist`
          axios.get(url).then((response) => {
          const result = response.data
          if(result['status'] == 'success') {
            setvid(result['data'])
                console.log(vehicle_inspection_id);
                console.log(result)
            }
        })
    }

    const loadvehicleinspectionid =() =>{
        const url = `${URL}/vehicle/V_vinspectionidlist/${vehicle_id}`
          axios.get(url).then((response) => {
          const result = response.data
          if(result['status'] == 'success') {
            setVIData(result['data'])
                console.log(vehicle_inspection_id);
                console.log(result)
            }
        })
    }

    const loadvehicleinspectiondetails =() =>{
        const url = `${URL}/admin/V_vehicleinspectionfinalworkstatus/${vehicle_inspection_id}`
          axios.get(url).then((response) => {
          const result = response.data
          if(result['status'] == 'success') {
            setVIDetails(result['data'])
                console.log(vehicle_inspection_id);
                console.log(result)
            }
        })
    }

    const handlechange=()=>{
        setFlag(false)
        window.location.reload()
    }
    
    useEffect(() => {
        loadvehicledetailsid()
        loadvehicledetails()
        loadvehicleinspectionid()
    }, []);

    return (
        <div>
        <AdminNavbar />
        {/* Vehicle Details By Vehicle_id */}
        <h1 style={{ marginTop:'20px',margin:'0 10% 0 10%',padding:' 1% 0 1% 29%',border:'1px solid black'}}>Vehicle Details</h1><br />
        <h6 style={{textAlign:'center'}}>(Please Enter Vehicle_id and click button to Fetch Data)</h6>
        <Row className="mb-3">
            <Button onClick={handlechange} style={{width:'20%',margin:'0 0 -2% 5%'}} className='btn btn-warning'>Reset form cleck me</Button>
        <Col xs={12} style={{padding:'3%'}}>
            <div style={{border:'2px solid black',padding:'20px'}}>
                <Row className="mb-3">
                    <Form.Group as={Col} xs={4}>
                    <Form.Label>Vehicle_Id</Form.Label>
                        <Form.Select onChange={(e) => setVehicle_Id(e.currentTarget.value)}>
                        <option>...other</option>
                        {vid.map((e) => {
                            return(
                                <option>{e.vehicle_id}</option>
                            )
                        })}
                        </Form.Select>
                    </Form.Group>
                    
                    
                    <Form.Group as={Col} xs={4}>
                        <Form.Label>(Click me to Fetch Data)</Form.Label><br />
                        <Button variant="primary" type="submit" as={Col} onClick={(e) => {loadvehicledetails()}}>
                            Fetch Data
                        </Button><br />    
                    </Form.Group>
                </Row>

                <Row className="mb-3">
                    <Form.Group as={Col}>
                    <Form.Label>Company Name</Form.Label>
                    <Form.Control type="text" value={data.company_name} placeholder='Enter Company Name..' />
                    </Form.Group>

                    <Form.Group as={Col}>
                    <Form.Label>Model</Form.Label>
                    <Form.Control type="text" value={data.model} placeholder='Enter Model..' />
                    </Form.Group>

                    <Form.Group as={Col}>
                    <Form.Label>Chasis_No</Form.Label>
                    <Form.Control type="text" value={data.chasis_no} placeholder='Enter Chasis_No..' />
                    </Form.Group>
                </Row>

                <Form.Group className="mb-3" controlId="formGridCountry">
                <Row className="mb-3">
                    <Form.Group as={Col}>
                    <Form.Label>Battery_No</Form.Label>
                    <Form.Control type="text" value={data.battery_no} placeholder='Enter Battery_No..' />
                    </Form.Group>

                    <Form.Group as={Col}>
                    <Form.Label>Engine_No</Form.Label>
                    <Form.Control type="text" value={data.engine_no} placeholder='Enter Engine_No..' />
                    </Form.Group>

                    <Form.Group as={Col}>
                    <Form.Label>RTO_Reg_No</Form.Label>
                    <Form.Control type="text" value={data.rto_reg_no} placeholder='Enter RTO_Reg_No..' />
                    </Form.Group>
                </Row>
                </Form.Group>
                <br />
                <Row>
                <Form.Group as={Col}>
                    <img src={'http://localhost:4000/' + data.vehicle_pic} alt="onkar shinde" style={{border:'2px solid black',bordeCollapse: 'collapse'}} height={350} width={600} />
                </Form.Group>
                </Row>
                <br />
            </div>
        </Col>
    </Row>

    { flag == false ? 
    
    <input className='FormControl' value={'Waiting for Vehicle Details'} />
    : 
    <>
    {/* Vehicle Inspection Details and Customer Requirements */}
    <h1 style={{ marginTop:'20px',margin:'0 10% 0 10%',padding:' 1% 0 1% 22%',border:'1px solid black'}}>Vehicle Inspection Details</h1><br />
    <h6 style={{textAlign:'center'}}>(Please select anyone inspection_id and click button to Fetch Data)</h6>
    <Row>
        <Col xs={12} style={{padding:'3%'}}>
            <div style={{border:'2px solid black',padding:'20px'}}>
                <Row className="mb-3">
                    <Form.Group as={Col} xs={4}>
                    <Form.Label>Vehicle_Inspection_id</Form.Label>
                        <Form.Select onChange={(e) => setVehicle_Inspection_Id(e.currentTarget.value)}>
                        <option>...other</option>
                        {vidata.map((e) => {
                            return(
                                <option>{e.vehicle_inspection_id}</option>
                            )
                        })}
                        </Form.Select>
                    </Form.Group>
                    
                    <Form.Group as={Col} xs={4}>
                        <Form.Label>(Click me to Fetch Data)</Form.Label><br />
                        <Button variant="primary" type="submit" as={Col} onClick={(e) => {loadvehicleinspectiondetails()}}>
                            Fetch Data
                        </Button><br />    
                    </Form.Group>
                </Row>

                <Form.Group className="mb-3">
                <Row className="mb-3">
                    <Form.Group as={Col}>
                    <Form.Label>Vehicle_id</Form.Label>
                    <Form.Control type="text" value={videtails.vehicle_id} />
                    </Form.Group>

                    <Form.Group as={Col}>
                    <Form.Label>Milage_In</Form.Label>
                    <Form.Control type="text" defaultValue={0} value={videtails.milage_in} />
                    </Form.Group>

                    <Form.Group as={Col}>
                    <Form.Label>Milage_Out</Form.Label>
                    <Form.Control type="text" value={videtails.milage_out} />
                    </Form.Group>
                </Row>
                </Form.Group>

                <Form.Group className="mb-3">
                <Row className="mb-3">
                    <Form.Group as={Col}>
                    <Form.Label>Customer Full Name</Form.Label>
                    <Form.Control type="text" value={`Mr/Mrs  ${videtails.cust_fname} ${videtails.cust_lname}`}/>
                    </Form.Group>

                    <Form.Group as={Col} controlId="formGridHouseNo">
                    <Form.Label>Customer Requested On.</Form.Label>
                    <Form.Control type='text' value={videtails.request_date}/>
                    </Form.Group>
                </Row>
                </Form.Group>

                <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
                    <Form.Label>Customer Requirement</Form.Label>
                    <Form.Control as="textarea" rows={3} value={videtails.cust_req}/>
                </Form.Group>

                <Row className="mb-3" >
                    <Form.Group as={Col} controlId="formGridCity">
                    <Form.Label>Final Work Status</Form.Label>
                    <Form.Control type='text' value={videtails.final_work_status}/>
                    </Form.Group>
                </Row>
                { videtails.final_work_status == 'pending' ? <Button variant="primary" type="submit" >
                    Assign Dept for work
                </Button> 
                : 
                <Button variant="primary" type="submit" >
                    Work Over Click to Back
                </Button>
                }
            </div>
        </Col>
    </Row>
    </>
    }
    </div>
  )
}


export default WorkerVehicleMapping



