import React from 'react'
import axios from 'axios';
import { useState } from 'react';
import { Tab,Tabs,Form, Col, Row, Button } from 'react-bootstrap'
import CustomizedTimeline from './../timeline/timelineMap';
import { toast } from 'react-toastify';
import { URL } from './../../config';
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

function RegistrationTabs({}) {
    const [country, setCountry] = useState('')
    const [state, setState] = useState('')
    const [district, setDistrict] = useState('')
    const [city, setCity] = useState('')
    const [area, setArea] = useState('')
    const [house_no, setHouse_no] = useState(0)
    const [postal_code, setPostal_code] = useState(0)
    const [company_name, setCompany_name] = useState('')
    const [status, setStatus] = useState('')
    const [model, setModel] = useState('')
    const [chasis_no, setChasis_no] = useState('')
    const [engine_no, setEngine_no] = useState('')
    const [battery_no, setBattery_no] = useState('')
    const [rto_reg_no, setRTO_reg_no] = useState('')
    const [thumbnail, setThumbnail] = useState(undefined)
    const customer_id = sessionStorage.getItem('customer_id')
    
    const SavevehicleDetails= () =>{
        if (company_name.length === 0) {
            toast.warning('Please enter company_name')
        } else if (model.length === 0) {
            toast.warning('Please enter model')
        } else if (chasis_no.length === 0) {
            toast.warning('Please enter chasis_no')
        } else if (engine_no.length === 0) {
            toast.warning('Please enter engine_no')
        } else if (battery_no.length === 0) {
            toast.warning('Please enter battery_no')
        } else if (rto_reg_no.length === 0) {
            toast.warning('Please enter rto_reg_no')
        } else if (!thumbnail) {
            toast.warning('please select Image to upload..') 
        } else {
            const data = new FormData()
            data.append('image', thumbnail)
            data.append('customer_id',customer_id)
            data.append('company_name',company_name)
            data.append('model',model)
            data.append('chasis_no',chasis_no)
            data.append('engine_no',engine_no)
            data.append('battery_no',battery_no)
            data.append('rto_reg_no',rto_reg_no) 
    
            // url to call the api
            const url = `${URL}/V_updatevehicleprofileimage`
    
            // http method: post
            // body: contains the data to be sent to the API
            let token = localStorage.getItem('token')
            console.log(token);
            const options = {
                method: 'POST',
                headers: { 'token': token },
                data,
                url,
            };
            axios(options).then((response) => {
            // get the data from the response
                const result = response.data
                console.log(result)
                if (result['status'] === 'success') {
                    toast.success(`Vehicle with ${rto_reg_no} this number registered successfully..`)
                    console.log(result)
                } else {
                    console.log(result)
                    toast.error(result['error'])
                }
            })
        }
    }

    const AddressReg = () => {
        if (country.length === 0) {
        toast.warning('Please enter country name')
        } else if (state.length === 0) {
        toast.warning('Please enter state name')
        } else if (district.length === 0) {
        toast.warning('Please enter district name')
        } else if (city.length === 0) {
        toast.warning('Please enter city name')
        } else if (area.length === 0) {
        toast.warning('Please enter area name')
        } else if (house_no === 0) {
        toast.warning('Please enter house no.')
        } else if (postal_code === 0) {
        toast.warning('Please enter postalCode')
        } else if (status.length === 0) {
        toast.warning('Please select status')
        } else {
        const body = {
            country,
            state,
            district,
            city,
            area,
            house_no,
            postal_code,
            status,
        }

        // url to call the api
        const url = `${URL}/customer/C_addvehicleaddress/${customer_id}`

        // http method: post
        // body: contains the data to be sent to the API
        let token = localStorage.getItem('token')
        console.log(token);
        const options = {
            method: 'POST',
            headers: { 'token': token },
            data : body,
            url,
        };
        axios(options).then((response) => {
            // get the data from the response
            const result = response.data
            console.log(result)
            if (result['status'] === 'success') 
            {
                toast.success('Successfully signed')
                console.log(result)
            } else {
                console.log(result)
                toast.error(result['error'])
            }
        })
        }
    }

  return (
    <div>
        <Tabs defaultActiveKey='helpMap' id="uncontrolled-tab-example" className="mb-3">
            {/* Help Timeline Map */}
            <Tab eventKey="helpMap" title="ProcessMap">
                <div style={{border:'1px solid black',background:'black',padding:'50px 0 50px 0'}}>
                    <CustomizedTimeline />
                </div>
                <br />
            </Tab>

            {/* Vehicle Registration */}
            <Tab eventKey="vehicle" title="Add Vehicle">
            <br />
                <Card sx={{ display: 'flex' }}>
                    <CardActionArea>
                    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                        <CardContent>
                        <Typography component="div" variant="h5">
                            <h1 style={styles.heading2}>Vehicle Registration</h1>
                        </Typography>
                        </CardContent>
                    </Box>
                    </CardActionArea>
                </Card>
            <br />
                <Row className="mb-3">
                    <Col xs={12} style={{padding:'3%'}}>
                        <div style={{border:'2px solid black',padding:'20px'}}>
                            <Row className="mb-3">
                                <Form.Group as={Col}>
                                <Form.Label>Customer_id</Form.Label>
                                <Form.Control type="text" value={customer_id} />
                                </Form.Group>

                                <Form.Group as={Col}></Form.Group>
                            </Row>

                            <Row className="mb-3">
                                <Form.Group as={Col}>
                                <Form.Label>Company Name</Form.Label>
                                <Form.Control type="text" placeholder='Enter Company Name..' onChange={(e) => { setCompany_name(e.target.value)}}/>
                                </Form.Group>

                                <Form.Group as={Col}>
                                <Form.Label>Model</Form.Label>
                                <Form.Control type="text" placeholder='Enter Model..' onChange={(e) => { setModel(e.target.value)}}/>
                                </Form.Group>
                            </Row>

                            <Form.Group className="mb-3" controlId="formGridCountry">
                            <Row className="mb-3">
                                <Form.Group as={Col}>
                                <Form.Label>Chasis_No</Form.Label>
                                <Form.Control type="text" placeholder='Enter Chasis_No..' onChange={(e) => { setChasis_no(e.target.value)}}/>
                                </Form.Group>

                                <Form.Group as={Col}>
                                <Form.Label>Battery_No</Form.Label>
                                <Form.Control type="text" placeholder='Enter Battery_No..' onChange={(e) => { setBattery_no(e.target.value)}}/>
                                </Form.Group>
                            </Row>
                            </Form.Group>

                            <Row>
                            <Form.Group as={Col}>
                                <Form.Label>Engine_No</Form.Label>
                                <Form.Control type="text" placeholder='Enter Engine_No..' onChange={(e) => { setEngine_no(e.target.value)}}/>
                            </Form.Group>
                            </Row>
                            <br />
                            <Form.Group className="mb-3" controlId="formGridCountry">
                            <Row className="mb-3">
                            <Form.Group as={Col}>
                                <Form.Label>RTO_Reg_No</Form.Label>
                                <Form.Control type="text" placeholder='Enter RTO_Reg_No..' onChange={(e) => { setRTO_reg_no(e.target.value)}}/>
                                </Form.Group>
                            </Row>
                            </Form.Group>

                            <Row>
                            <Form.Group as={Col}>
                                <Form.Label>Add Vehicle picture ( Please ensure your rto number should be in picture )</Form.Label><br />
                                {/* <Form.Control accept="image/*" type="file" onChange={(e) => { setThumbnail(e.target.value)}}/> */}
                                    <input type="file" className="form-control" onChange={(e) => { setThumbnail(e.target.files[0])}} style={{border:'1px solid black',padding:'0.5% 70% 0.5% 1%',marginRight:'20%'}}/>
                                </Form.Group>
                            </Row>
                            <br />
                            <Button variant="primary" type="submit" onClick={(e) => { SavevehicleDetails()}}>
                                REGISTER VEHICLE DETAILS
                            </Button><br />
                        </div>
                    </Col>
                </Row>
            </Tab>

            {/* Add Address */}
            <Tab eventKey="Address" title="Add Address" id='address'>
            <br />
                <Card sx={{ display: 'flex' }}>
                    <CardActionArea>
                    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                        <CardContent>
                        <Typography component="div" variant="h5">
                        <h1 style={styles.heading2}>Vehicle Address Registration</h1>
                        </Typography>
                        </CardContent>
                    </Box>
                    </CardActionArea>
                </Card>
            <br />
                <Row>
                    <Col xs={12} style={{padding:'3%'}}>
                        <div style={{border:'2px solid black',padding:'20px'}}>
                            <Row className="mb-3">
                                <Form.Group as={Col}>
                                <Form.Label>Customer_id</Form.Label>
                                <Form.Control type="text" value={customer_id} />
                                </Form.Group>

                                <Form.Group as={Col}>
                                <Form.Label>Vehicle Address Status</Form.Label>
                                    <Form.Select onChange={(e) =>{setStatus(e.target.value)}}>
                                        <option>...select</option>
                                        <option>drop</option>
                                        <option>pick_Up</option>
                                    </Form.Select>
                                </Form.Group>
                            </Row>

                            <Form.Group className="mb-3" controlId="formGridCountry">
                            <Row className="mb-3">
                                <Form.Group as={Col}>
                                <Form.Label>Country</Form.Label>
                                    <Form.Select onChange={(e) => { setCountry(e.target.value)}}>
                                        <option>other..</option>
                                        <option>China</option>
                                        <option>India</option>
                                        <option>United States</option>
                                        <option>Indonesia</option>
                                        <option>Pakistan</option>
                                        <option>Brazil</option>
                                        <option>Nigeria</option>
                                        <option>Bangladesh</option>
                                        <option>Russia</option>
                                        <option>Mexico</option>
                                    </Form.Select>
                                </Form.Group>

                                <Form.Group as={Col} controlId="formGridState">
                                <Form.Label>State</Form.Label>
                                <Form.Select onChange={(e) => { setState(e.target.value)}}>
                                    <option>other..</option>
                                    { country == 'India' ?
                                    <>
                                    <option>Andhra Pradesh</option>
                                    <option>Assam</option>
                                    <option>Bihar</option>
                                    <option>Chandigarh</option>
                                    <option>Dadra and Nagar Haveli</option>
                                    <option>Daman and Diu</option>
                                    <option>Delhi</option>
                                    <option>Goa</option>
                                    <option>Gujarat</option>
                                    <option>Haryana</option>
                                    <option>Himachal Pradesh</option>
                                    <option>Jammu and Kashmir</option>
                                    <option>Jharkhand</option>
                                    <option>Karnataka</option>
                                    <option>Kerala</option>
                                    <option>Lakshadweep</option>
                                    <option>Madhya Pradesh</option>
                                    <option>Maharashtra</option>
                                    <option>Manipur</option>
                                    <option>Meghalaya</option>
                                    <option>Mizoram</option>
                                    <option>Nagaland</option>
                                    <option>Orissa</option>
                                    <option>Puducherry</option>
                                    <option>Punjab</option>
                                    <option>Rajasthan</option>
                                    <option>Sikkim</option>
                                    <option>Tamil Nadu</option>
                                    <option>Telangana</option>
                                    <option>Tripura</option>
                                    <option>Uttar Pradesh</option>
                                    <option>Uttarakhand</option>
                                    <option>West Bengal</option>
                                    </>
                                    :
                                    <>
                                    </>
                                    }
                                </Form.Select>
                                </Form.Group>

                                <Form.Group as={Col} controlId="formGridDistrict">
                                <Form.Label>District</Form.Label>
                                <Form.Select onChange={(e) => { setDistrict(e.target.value)}}>
                                    <option>other..</option>
                                    { state == 'Maharashtra' ?
                                    <>
                                    <option>Ahmednagar</option>
                                    <option>Akola</option>
                                    <option>Amravati</option>
                                    <option>Aurangabad</option>
                                    <option>Beed</option>
                                    <option>Bhandara</option>
                                    <option>Buldhana</option>
                                    <option>Chandrapur</option>
                                    <option>Dhule</option>
                                    <option>Gadchiroli</option>
                                    <option>Gondia</option>
                                    <option>Jalgaon</option>
                                    <option>Jalna</option>
                                    <option>Kolhapur</option>
                                    <option>Latur</option>
                                    <option>Mumbai City</option>
                                    <option>Mumbai Suburban</option>
                                    <option>Nagpur</option>
                                    <option>Nanded</option>
                                    <option>Nandurbar</option>
                                    <option>Nashik</option>
                                    <option>Osmanabad</option>
                                    <option>Palghar</option>
                                    <option>Parbhani</option>
                                    <option>Pune</option>
                                    <option>Raigad</option>
                                    <option>Ratnagiri</option>
                                    <option>Sangli</option>
                                    <option>Satara</option>
                                    <option>Sindhudurg</option>
                                    <option>Solapur</option>
                                    <option>Thane</option>
                                    <option>Wardha</option>
                                    <option>Washim</option>
                                    <option>Yavatmal</option>
                                    </>
                                    :
                                    <>
                                    </>
                                    }
                                </Form.Select>
                                </Form.Group>
                            </Row>
                            </Form.Group>

                            <Form.Group className="mb-3" controlId="formGridAddress2">
                                <Form.Label>Area</Form.Label>
                                <Form.Control placeholder="Apartment, studio, or floor" onChange={(e) => { setArea(e.target.value)}}/>
                            </Form.Group>

                            <Row className="mb-3">
                                <Form.Group as={Col} controlId="formGridCity">
                                <Form.Label>City</Form.Label>
                                <Form.Control type='text' onChange={(e) => { setCity(e.target.value)}}/>
                                </Form.Group>

                                <Form.Group as={Col} controlId="formGridHouseNo">
                                <Form.Label>House_No.</Form.Label>
                                <Form.Control onChange={(e)=>{setHouse_no(e.target.value)}}/>
                                </Form.Group>

                                <Form.Group as={Col} controlId="formGridZip">
                                <Form.Label>PostalCode_no.</Form.Label>
                                <Form.Control onChange={(e)=>{setPostal_code(e.target.value)}} />
                                </Form.Group>
                            </Row>

                            <Button variant="primary" type="submit" onClick={(e) => { AddressReg() }}>
                                Add Address
                            </Button>
                        </div>
                    </Col>
                </Row>
            </Tab>
        </Tabs>
    </div>
  )
}

export default RegistrationTabs