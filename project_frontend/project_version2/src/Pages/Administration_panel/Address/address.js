import React, { useEffect } from 'react'
import axios from 'axios'
import { Form, Col, Row } from 'react-bootstrap'
import { useState } from 'react'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router'
import { URL } from './../../../config';

import 'bootstrap/dist/css/bootstrap.min.css';
import './address.css'
import AdminNavbar from '../../../component/Navbar/AdminNavbar/AdminNavbar'

const AdministratorAddress = () => {
  const [country, setCountry] = useState('India')
  const [state, setState] = useState('Maharashtra')
  const [district, setDistrict] = useState('')
  const [city, setCity] = useState('')
  const [area, setArea] = useState('')
  const [house_no, setHouse_no] = useState(0)
  const [postal_code, setPostal_code] = useState(0)

  // used to navigate from one component to another
  const navigate = useNavigate()

  const AddressRegistration = () => {
    if (country.length === 0) {
      toast.warning('Please enter first name')
    } else if (state.length === 0) {
      toast.warning('Please enter last name')
    } else if (district.length === 0) {
      toast.warning('Please enter district')
    } else if (city.length === 0) {
      toast.warning('Please enter city')
    } else if (area.length === 0) {
      toast.warning('Please enter area')
    } else if (house_no === 0) {
      toast.warning('Please enter house no.')
    } else if (postal_code === 0) {
      toast.warning('Please enter postalCode')
    } else {
      const body = {
        staff_id : sessionStorage.getItem('staff_id'),
        country,
        state,
        district,
        city,
        area,
        house_no,
        postal_code,
      }

      // url to call the api
      const url = `${URL}/admin/S_uaddress`

      // http method: post
      // body: contains the data to be sent to the API
      axios.put(url, body).then((response) => {
        // get the data from the response
        const result = response.data
        console.log(result)
        if (result['status'] === 'success') {
          toast.success('Successfully signed up new user')

          // get the data sent by server
          const { country, state, district, city, area, house_no, postal_code } = body

          // persist the logged in user's information for future use
          sessionStorage['country'] = country
          sessionStorage['state'] = state
          sessionStorage['district'] = district
          sessionStorage['city'] = city
          sessionStorage['area'] = area
          sessionStorage['house_no'] = house_no
          sessionStorage['postal_code'] = postal_code

          // navigate to the signin page
          navigate('/adminhome')
        } else {
          toast.error(result['error'])
        }
      })
    }
  }

  useEffect((e) => {
    if(sessionStorage.getItem('loginStatus') != 1)
    {
      navigate('/signin')
    }
  },[])

  const handlechange = () => {
    navigate('/home')
  }

  return (
    <div>
    <AdminNavbar />
    <div id='wholepage' style={{backgroundImage:`url('https://images5.alphacoders.com/912/912044.jpg')`,opacity:'0.8',backgroundRepeat:'no-repeat',backgroundAttachment:'fixed',backgroundSize:'100% 100%'}}>
      <Row style={{color:'white'}}>
          <Col xs={12} style={{padding:'3%'}}>
              <div style={{border:'2px solid white',padding:'5%',margin:'2% 10% 2% 10%'}}>
              <h1 id='fontcolorH1'>Admistrator Add Address</h1><br />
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
                  <br />
                <Row>
                  <Form.Group as={Col} xs={1}>
                  </Form.Group>

                  <Form.Group as={Col} xs={4}>
                    <button className="btn btn-success"  onClick={(e) => { AddressRegistration()}}>
                      Add Address
                    </button>
                  </Form.Group>

                  <Form.Group as={Col} xs={4}>
                  </Form.Group>

                  <Form.Group as={Col} xs={2}>
                    <button onClick={() => handlechange()} className="btn btn-warning" style={{color:'white'}}>
                      Skip To Home
                    </button>
                  </Form.Group>

                  <Form.Group as={Col} xs={1}>
                  </Form.Group>
                </Row>
              </div>
          </Col>
      </Row>
    </div>
  </div>
  )
}

export default AdministratorAddress