import React from 'react';
import { useState, useEffect } from 'react'
import axios from 'axios';
import { Form, Row, Col } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { useNavigate, useLocation } from 'react-router';
import { CardActionArea, Button } from '@mui/material';
import { URL } from '../../config';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Image from '../../Assets/images/admindefaultprofile.jpg'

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

function UpdateCustomerProfileDetails() {
    const { state } = useLocation()
    const { data } = state
    const { address } = state
    const [firstname,setFirstname] = useState(data.first_name)
    const [lastname,setLastname] = useState(data.last_name)
    const [email,setEmail] = useState(data.email)
    const [mobileno,setMobileno]= useState(data.mobile_no)
    // const [country,setCountry]= useState(address.country)
    // const [State,setState]= useState(address.state)
    // const [district,setDistrict]= useState(address.district)
    // const [city,setCity]= useState(address.city)
    // const [area,setArea]= useState(address.area)
    // const [houseNo,setHouseno]= useState(address.house_no)
    // const [postalCode,setPostalcode]= useState(address.postal_code )

    const navigate = useNavigate()
    
    let token = localStorage.getItem('token')

    const updateprofile = () => {
        const body = {
            firstname,
            lastname,
            email,
            mobileno,
        }  
        const url = `${URL}/customer/C_updatedetails/${sessionStorage.getItem('customer_id')}` 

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
                toast.success('data fetched successfully...')
            } 
            else
            {
                toast.warning('Error while fetching data')
            }
        })
    }

    // const updatcustomereprofileaddress = () => {
    //     const body = {
    //         country,
    //         State,
    //         district,
    //         city,
    //         area,
    //         houseNo,
    //         postalCode
    //     }  
    //     const url = `${URL}/customer/C_addcustomerprofileupdateaddress/${sessionStorage.getItem('customer_id')}` 

    //     const options = {
    //         method: 'POST',
    //         headers: { 'token': token },
    //         data : body,
    //         url,
    //     };
    //     axios(options).then((response) => {
    //     const result = response.data
    //         if (result.status == 'success') 
    //         {
    //             toast.success('data fetched successfully...')
    //         } 
    //         else
    //         {
    //             toast.warning('Error while fetching data')
    //         }
    //     })
    // }

//   const handlechange = () => {
//     navigate()
//   }

  useEffect(() => {
    if(sessionStorage.getItem('loginStatus') != 1)
    {
        navigate('/signin')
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
                                <h1 style={styles.heading2}> Update Profile Page </h1>
                            </Typography>
                        </CardContent>
                    </Box>
                </CardActionArea>
            </Card>
        <br />
        <div style={{border:'2px solid black',margin:'1%',padding:'3%',background:'white'}}>
        <Row className="mb-3">
            <Form.Label><b>Profile Image</b></Form.Label>
            <Form.Group as={Col} xs={12}> 
                { data.profile_photo != 'no_image' ?
                <>
                    <CardActionArea onClick={() => navigate('/profileimageupdate')}>
                        <img src={`${URL}/` + data.profile_photo} height='250' className="img-responsive" alt={data.profile_photo} />
                    </CardActionArea>
                </>
                :
                <>
                    <CardActionArea onClick={() => navigate('/profileimageupdate')}>
                        <img src={Image} height='250' className="img-responsive" alt={data.profile_photo} style={{padding:'2%'}}/>
                    </CardActionArea>
                </> 
                // onChange={(e) => {setThumbnail(e.target.files[0])}}
                }
            </Form.Group>
        </Row>
        <hr />
        <Row className="mb-3">
            <Form.Group as={Col} xs={1}> 
                <button className='btn btn-danger' onClick={() => navigate('/customerprofiledetails')}>Cancle_Updating</button> 
            </Form.Group>
        </Row><hr />
        <Form.Label><b>Profile Details</b></Form.Label><hr />
        <Row className="mb-3">
            <Form.Group as={Col} xs={6}> 
                <Form.Label><b>FirstName</b></Form.Label>
                <Form.Control type="text" defaultValue={data.first_name} 
                onChange={(e) => setFirstname(e.target.value)}
                /> 
            </Form.Group>

            <Form.Group as={Col} xs={6}> 
                <Form.Label><b>LastName</b></Form.Label>
                <Form.Control type="text" defaultValue={data.last_name} 
                onChange={(e) => setLastname(e.target.value)}
                /> 
            </Form.Group>
        </Row>
        <Row className="mb-3">
            <Form.Group as={Col} xs={6}> 
                <Form.Label><b>Email</b></Form.Label>
                <Form.Control type="text"  defaultValue={data.email} 
                onChange={(e) => setEmail(e.target.value)}
                />
            </Form.Group>

            <Form.Group as={Col} xs={6}> 
                <Form.Label><b>Mobile Number</b></Form.Label>
                <Form.Control type="text"  defaultValue={data.mobile_no} 
                onChange={(e) => setMobileno(e.target.value)}
                />
            </Form.Group>
        </Row>
        <hr />
        <Row>
            <Form.Group as={Col} xs={2}> 
                <Button onClick={() => updateprofile()}>Update_Personal_Details</Button>
            </Form.Group>
        </Row>
        <hr />
        { address ?
        <>
        {/* <Row className="mb-3">
            <Form.Group as={Col} xs={4}> 
                <Form.Label><b>Country</b></Form.Label>
                <Form.Control type="text"  defaultValue={address.country} 
                onChange={(e) => setCountry(e.target.value)}
                />
            </Form.Group>

            <Form.Group as={Col} xs={4}> 
                <Form.Label><b>State</b></Form.Label>
                <Form.Control type="text"  defaultValue={address.state} 
                onChange={(e) => setState(e.target.value)}
                />
            </Form.Group>

            <Form.Group as={Col} xs={4}> 
                <Form.Label><b>District</b></Form.Label>
                <Form.Control type="text"  defaultValue={address.district} 
                onChange={(e) => setDistrict(address.district)}
                />
            </Form.Group>
        </Row>
        <Row className="mb-3">
            <Form.Group as={Col} xs={12}> 
                <Form.Label><b>Area</b></Form.Label>
                <Form.Control type="text"  defaultValue={address.area} 
                onChange={(e) => setArea(e.target.value)}
                />
            </Form.Group>
        </Row>
        <Row className="mb-3">
            <Form.Group as={Col} xs={4}> 
                <Form.Label><b>City</b></Form.Label>
                <Form.Control type="text"  defaultValue={address.city} 
                onChange={(e) => setCity(e.target.value)}
                />
            </Form.Group>

            <Form.Group as={Col} xs={4}> 
                <Form.Label><b>House No</b></Form.Label>
                <Form.Control type="text"  defaultValue={address.house_no} 
                onChange={(e) => setHouseno(e.target.value)}
                />
            </Form.Group>

            <Form.Group as={Col} xs={4}> 
                <Form.Label><b>Postal Code</b></Form.Label>
                <Form.Control type="text"  defaultValue={address.postal_code} 
                onChange={(e) => setPostalcode(e.target.value)}
                /> 
            </Form.Group>
        </Row>
        <Row>
            <Form.Group as={Col} xs={2}> 
                <Button onClick={() => updatcustomereprofileaddress()}>Update_{address.status}_Address</Button>
            </Form.Group>
        </Row> */}
            <Address address={address}/>
        <hr />
        </>
        :
        <>
        </>
        }
        </div>
    </div>
    )

}

export default UpdateCustomerProfileDetails

function Address({address}){
    const [country,setCountry]= useState(address.country)
    const [State,setState]= useState(address.state)
    const [district,setDistrict]= useState(address.district)
    const [city,setCity]= useState(address.city)
    const [area,setArea]= useState(address.area)
    const [houseNo,setHouseno]= useState(address.house_no)
    const [postalCode,setPostalcode]= useState(address.postal_code)
    
    let token = localStorage.getItem('token')

    const updatcustomereprofileaddress = () => {
        const body = {
            country,
            State,
            district,
            city,
            area,
            houseNo,
            postalCode
        }  
        const url = `${URL}/customer/C_addcustomerprofileupdateaddress/${sessionStorage.getItem('customer_id')}` 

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
                toast.success('data fetched successfully...')
            } 
            else
            {
                toast.warning('Error while fetching data')
            }
        })
    }

    return(
        <div>
            <Row className="mb-3">
                <Form.Group as={Col} xs={4}> 
                    <Form.Label><b>Country</b></Form.Label>
                    <Form.Control type="text"  defaultValue={address.country} 
                    onChange={(e) => setCountry(e.target.value)}
                    />
                </Form.Group>

                <Form.Group as={Col} xs={4}> 
                    <Form.Label><b>State</b></Form.Label>
                    <Form.Control type="text"  defaultValue={address.state} 
                    onChange={(e) => setState(e.target.value)}
                    />
                </Form.Group>

                <Form.Group as={Col} xs={4}> 
                    <Form.Label><b>District</b></Form.Label>
                    <Form.Control type="text"  defaultValue={address.district} 
                    onChange={(e) => setDistrict(address.district)}
                    />
                </Form.Group>
            </Row>
            <Row className="mb-3">
                <Form.Group as={Col} xs={12}> 
                    <Form.Label><b>Area</b></Form.Label>
                    <Form.Control type="text"  defaultValue={address.area} 
                    onChange={(e) => setArea(e.target.value)}
                    />
                </Form.Group>
            </Row>
            <Row className="mb-3">
                <Form.Group as={Col} xs={4}> 
                    <Form.Label><b>City</b></Form.Label>
                    <Form.Control type="text"  defaultValue={address.city} 
                    onChange={(e) => setCity(e.target.value)}
                    />
                </Form.Group>

                <Form.Group as={Col} xs={4}> 
                    <Form.Label><b>House No</b></Form.Label>
                    <Form.Control type="text"  defaultValue={address.house_no} 
                    onChange={(e) => setHouseno(e.target.value)}
                    />
                </Form.Group>

                <Form.Group as={Col} xs={4}> 
                    <Form.Label><b>Postal Code</b></Form.Label>
                    <Form.Control type="text"  defaultValue={address.postal_code} 
                    onChange={(e) => setPostalcode(e.target.value)}
                    /> 
                </Form.Group>
            </Row>
            <Row>
                <Form.Group as={Col} xs={2}> 
                    <Button onClick={() => updatcustomereprofileaddress()}>Update_{address.status}_Address</Button>
                </Form.Group>
            </Row>
        </div>
    )
}