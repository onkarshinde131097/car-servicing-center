import React from 'react'
import { useState,useEffect } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import axios from 'axios'
import { useNavigate } from 'react-router'
import { Form,Col,Row,Button,Table } from 'react-bootstrap'
import { URL } from './../../../../config';
import { formatDate, formatDateAgo } from './../../../../Utils';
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

const WorkerVehicleMapping = () => {
    const [data, setData] = useState([])
    const [vid, setvid] = useState([])
    const [sid, setSid] = useState([])
    const [dname, setDName] = useState([])
    const [inspdata, setInspData] = useState([])
    const [dept_id, setDept_id] = useState('')
    const [vidata, setVIData] = useState([])
    const [videtails, setVIDetails] = useState([])
    const [vehicle_id, setVehicle_Id] = useState()
    const [flag, setFlag] = useState(false)
    const [flag2, setFlag2] = useState(false)
    const [flag3, setFlag3] = useState(false)
    const [vehicle_inspection_id, setVehicle_Inspection_Id] = useState(0)
    const [staff_id, setStaff_Id] = useState(0)
    const navigate = useNavigate()

    let token = localStorage.getItem('token')
    console.log(token);
    
    const loadvehicledetails =() =>{
        const url = `${URL}/vehicle/V_cuvehicledetailsbyVid/${vehicle_id}`
        const options = {
            method: 'GET',
            headers: { 'token': token },
            url,
        };
        axios(options).then((response) => {
        const result = response.data
        if(result['status'] == 'success') {
            setData(result['data'])
                console.log(result)
                toast.success('data fetched successfully...')
                setFlag(true)
                loadvehicleinspectionid()
            }
            else
            {
                console.log(result)
                toast.warning('error')
            }
        })
    }

    const loadvehicledetailsid =() =>{
        const url = `${URL}/vehicle/V_vdetailsidlist`
        const options = {
            method: 'GET',
            headers: { 'token': token },
            url,
        };
        axios(options).then((response) => {
            const result = response.data
            if(result['status'] == 'success') {
                console.log(result)
                setvid(result['data'])
            }
            else
            {
                console.log(result)
                toast.warning('error')
            }
        })
    }

    const loaddeptidlist=() =>{
        const url = `${URL}/department/D_deptnamelist`
        const options = {
            method: 'GET',
            headers: { 'token': token },
            url,
        };
        axios(options).then((response) => {
            const result = response.data
            if(result['status'] == 'success') {
                console.log(result)
                setDName(result['data'])
            }
            else
            {
                console.log(result)
                toast.warning('error')
            }
        })
    }

    const loadvehicleinspectionid =() =>{
        const url = `${URL}/vehicle/V_vinspectionidlist/${vehicle_id}`
        const options = {
            method: 'GET',
            headers: { 'token': token },
            url,
        };
        axios(options).then((response) => {
            const result = response.data
            if(result['status'] == 'success') {
                console.log(result)
                setVIData(result['data'])
            }
            else
            {
                console.log(result)
                toast.warning('error')
            }
        })
    }

    const loadvehicleinspectiondetails =() =>{
        const url = `${URL}/admin/V_vehicleinspectionfinalworkstatus/${vehicle_inspection_id}`
        const options = {
            method: 'GET',
            headers: { 'token': token },
            url,
        };
        axios(options).then((response) => {
            const result = response.data
            if(result['status'] == 'success') {
                console.log(result)
                setVIDetails(result['data'])
                loadvehicleinspectionhistory()
            }
            else
            {
                console.log(result)
                toast.warning('error')
            }
        })
    }

    const loadvehicleinspectionhistory =() =>{
        if(sessionStorage.getItem('role') == 'worker' || sessionStorage.getItem('role') == 'admin')
        {
            const url = `${URL}/worker/W_vehicleinspectionhistory/${vehicle_inspection_id}`
            const options = {
                method: 'GET',
                headers: { 'token': token },
                url,
            };
            axios(options).then((response) => {
                const result = response.data
                if(result['status'] == 'success') {
                    console.log(result)
                    setInspData(result['data'])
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
            const url = `${URL}/worker/W_vehicleinspectionhistorybyid/${vehicle_inspection_id}/${sessionStorage.getItem('staff_id')}`
            const options = {
                method: 'GET',
                headers: { 'token': token },
                url,
            };
            axios(options).then((response) => {
                const result = response.data
                if(result['status'] == 'success') {
                    console.log(result)
                    setInspData(result['data'])
                }
                else
                {
                    console.log(result)
                    toast.warning('error')
                }
            })
        }
    }

    const MappingVehicleWithdept =() =>{
        setFlag3(true)
        const url = `${URL}/admin/A_vehicleworkermapping/${vehicle_inspection_id}/${dept_id}`
        const options = {
            method: 'POST',
            headers: { 'token': token },
            url,
        };
        axios(options).then((response) => {
            const result = response.data
            if(result['status'] == 'success') {
                console.log(result)
                loadvehicleinspectionhistory()
                loadstaffidlist()
            }
            else
            {
                console.log(result)
                toast.warning('error')
            }
        })
    }

    const loadstaffidlist =() =>{
        const url = `${URL}/department/D_deptwisestaff/${dept_id}`
        const options = {
            method: 'GET',
            headers: { 'token': token },
            url,
        };
        axios(options).then((response) => {
            const result = response.data
            if(result['status'] == 'success') {
                console.log(result)
                setSid(result['data'])
            }
            else
            {
                console.log(result)
                toast.warning('error')
            }
        })
    }

    const assignworkerfromassigneddept =() =>{
        const url = `${URL}/admin/A_assignworkerforassigneddept/${vehicle_inspection_id}/${dept_id}/${staff_id}`
        const options = {
            method: 'PUT',
            headers: { 'token': token },
            url,
        };
        axios(options).then((response) => {
            const result = response.data
            if(result['status'] == 'success') {
                console.log(result)
                loadvehicleinspectionhistory()
            }
            else
            {
                console.log(result)
                toast.warning('error')
            }
        })
    }

    const deleteperticulardeptinspectiondetails =(data) =>{
        const url = `${URL}/admin/A_deleteperticulardeptinspectiondetails/${data}`
        const options = {
            method: 'DELETE',
            headers: { 'token': token },
            url,
        };
        axios(options).then((response) => {
            const result = response.data
            if(result['status'] == 'success') {
                console.log(result)
                loadvehicleinspectionhistory()
            }
            else
            {
                console.log(result)
                toast.warning('error')
            }
        })
    }

    const handlechange=()=>{
        setFlag(false)
        window.location.reload()
    }
    
    useEffect(() => {
        if(sessionStorage.getItem('loginStatus') != 1)
        {
            navigate('/signin')
        }
        loadvehicledetailsid()
        loadvehicledetails()
        loadvehicleinspectionid()
        loaddeptidlist()
        if(setInspData.length != 0)
        {
            loadvehicleinspectionhistory()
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
                        <h1 style={styles.heading2}>Vehicle Details</h1>
                        <h4>(Please Enter Vehicle_id and click button to Fetch Data)</h4>
                        </Typography>
                        </CardContent>
                    </Box>
                    </CardActionArea>
                </Card>
            <br />
        {/* Vehicle Details By Vehicle_id */}
        <Row className="mb-3">
            <Button onClick={handlechange} style={{width:'20%',margin:'0 0 0 5%'}} className='btn btn-warning'>Reset form cleck me</Button>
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
                    <Form.Control type='text' value={`${formatDate(videtails.request_date)}  ${formatDateAgo(videtails.request_date)}`}/>
                    </Form.Group>
                </Row>
                </Form.Group>

                <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
                    <Form.Label>Customer Requirement</Form.Label>
                    <Form.Control as="textarea" rows={1} value={videtails.cust_req}/>
                </Form.Group>

                <Row className="mb-3" >
                    <Form.Group as={Col} xs={4} controlId="formGridCity">
                    <Form.Label>Final Work Status</Form.Label>
                    <Form.Control type='text' value={videtails.final_work_status}/>
                    </Form.Group>
                </Row>
                { videtails.final_work_status == 'pending' ? 
                <Button variant="primary" type="submit" onClick={() => setFlag2(true)}>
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
    <br />
    <br />
    { flag2 == true ?
        <>
            <h1 style={{ marginTop:'20px',padding:' 1% 0 1% 10%',border:'1px solid black'}}>Vehicle Departmental Mapping And Dept_Work_History</h1><br />
            <h6 style={{textAlign:'center'}}>(Please Select Dept_Name from list and Press button 'confirm' to Assign the Vehicle To selected Departent)</h6>
            <Row>
                <Col xs={12} style={{padding:'3%'}}>
                    <div style={{border:'2px solid black',padding:'20px'}}>
                    { sessionStorage.getItem('role') == 'admin' ?
                    <>
                    { videtails.final_work_status == 'pending' ? 
                        <Row className="mb-3">
                            <Form.Group as={Col} xs={4}>
                            <Form.Label>Dept_Name</Form.Label>
                                <Form.Select onChange={(e) => setDept_id(e.target.value)}>
                                <option>...other</option>
                                {dname.map((e) => {
                                    return(
                                        <option value={e.dept_id}>{e.dept_name}</option>
                                    )
                                })}
                                </Form.Select>
                            </Form.Group>
                            
                            <Form.Group as={Col} xs={4}>
                                <Form.Label>(Click me to Fetch Data)</Form.Label><br />
                                <Button variant="primary" type="submit" as={Col} onClick={(e) => {MappingVehicleWithdept()}}>
                                    Assign Department
                                </Button><br />    
                            </Form.Group>
                        </Row>
                        :
                        <>
                            <Form.Label><h4>Work Completed {formatDateAgo(videtails.request_date)}</h4></Form.Label>
                            <br />
                        </>
                    }
                    { flag3 != false ?
                    <>
                        <Row className="mb-3">
                            <Form.Group as={Col} xs={4}>
                            <Form.Label>Vehicle_Id</Form.Label>
                                <Form.Select onChange={(e) => setStaff_Id(e.currentTarget.value)}>
                                <option>...other</option>
                                {sid.map((e) => {
                                    return(
                                        <option>{e.staff_id}</option>
                                    )
                                })}
                                </Form.Select>
                            </Form.Group>
                            
                            <Form.Group as={Col} xs={4}>
                                <Form.Label>(Click me to Fetch Data)</Form.Label><br />
                                <Button variant="primary" type="submit" as={Col} onClick={(e) => {assignworkerfromassigneddept()}}>
                                    Assign Worker
                                </Button><br />    
                            </Form.Group>
                        </Row>
                    </>
                    :
                    <>
                        <Form.Label>(Give details and press button for mapping)</Form.Label>
                        <br />
                    </>    
                    }
                    </>
                    :
                    <>
                        { sessionStorage.getItem('role') == 'worker' ?
                        <>
                            <Button className='btn btn-success' onClick={() => navigate('/vehicleservicemapping')} style={{margin:'2%'}}>Inspect and add servicess</Button>
                        </>
                        :
                        <></>
                        }
                    </>
                    }

                        <Table striped bordered hover responsive size="xl" style={{background:'white',textAlign:'center'}}>
                            <thead>
                                <tr>
                                <th>Inspection_Details_Id</th>
                                <th>Dept_Name</th>
                                <th>Staff_Name</th>
                                <th>Dept_Work_Status</th>
                                <th>Inspection_Comment</th>
                                <th>Inspection_Date</th>
                                { sessionStorage.getItem('role') == 'admin' ?
                                    <th>Delete_Operation</th>
                                    :
                                    <></>
                                }
                                </tr>
                            </thead>
                            <tbody>
                                {inspdata.map((data) => {
                                    return(
                                        <tr>
                                            <td>{data.inspection_details_id}</td>
                                            <td>{data.dept_name}</td>
                                            <td>{'Mr/Mrs '}{data.staff_fname}{' '}{data.staff_lname}</td>
                                            <td>{data.dept_work_status}</td>
                                            <td>{data.inspection_comment}</td>
                                            <td>{formatDate(data.createdTimestamp)}{' '}{formatDateAgo(data.createdTimestamp)}</td>
                                            {sessionStorage.getItem('role') == 'admin' ? 
                                                <td style={{margin:'0 0 0 1%'}}>
                                                    <Button variant="danger" type="submit" as={Col} onClick={() => deleteperticulardeptinspectiondetails(data.inspection_details_id)}>
                                                        delete
                                                    </Button>
                                                </td>
                                                :
                                                <>
                                                    <Form.Label>Not Authorized</Form.Label><br />
                                                </>
                                            }
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </Table>
                    </div>
                </Col>
            </Row>
        </>
        :
        <>
            <input value={'Waiting for vehicle_inspection_details'} style={{width:'22%'}}/>
            <br />
        </>
    }
    <br />
    </div>
  )
}


export default WorkerVehicleMapping



