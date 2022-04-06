import React from 'react';
import { useState, useEffect } from 'react'
import axios from 'axios';
import { Form, Button, Row, Col } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';
import AdminNavbar from './../Navbar/AdminNavbar/AdminNavbar';
import { CardActionArea } from '@mui/material';
import { URL } from './../../config';

function AdminProfileDetails() {
    const [data, setData] = useState([])
    const [firstname,setFirstname] = useState('')
    const [lastname,setLastname] = useState('')
    const [email,setEmail] = useState('')
    const [profileImage,setProfileImage] = useState('no-image')
    const [mobileno,setMobileno]= useState('')
    const [country,setCountry]= useState('')
    const [state,setState]= useState('')
    const [district,setDistrict]= useState('')
    const [city,setCity]= useState('')
    const [area,setArea]= useState('')
    const [houseno,setHouseno]= useState(0)
    const [postalcode,setPostalcode]= useState(0)
    const [flag,setFlag] = useState(false)
    const navigate = useNavigate()
    
    const loadCompletedprofileDetails = () => {
        const url = `${URL}/admin/A_profile/${sessionStorage.getItem('staff_id')}`
        let token = localStorage.getItem('token')
        console.log(token);
        const options = {
            method: 'GET',
            headers: { 'token': token },
            url,
        };
        axios(options).then((Response) => {
            const result = Response.data
            console.log(result['data'])
            if (result['status'] == 'success') {
              setData(result.data)
              console.log(result)
            }
            else
            {
                console.log(result);
            }
        })
    }

  const updateprofile = () => {
    const body = {
        firstname,
        lastname,
        email,
        profileImage,
        mobileno,
        country,
        state,
        district,
        city,
        area,
        houseno,
        postalcode
    }  
    const url = `${URL}/admin/A_uprofile/${sessionStorage.getItem('staff_id')}` 
    let token = localStorage.getItem('token')
        console.log(token);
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
        toast.success('data fetched successfully...')
      } 
      else
      {
        console.log(result);
        toast.warning('Error while fetching data')
      }
    })
  }

  const handlechange = () => {
    setFlag(true)
  }

  useEffect(() => {
    if(sessionStorage.getItem('loginStatus') != 1)
    {
        navigate('/signin')
    }
    loadCompletedprofileDetails()
  }, []);

    return (
        <div>
        <AdminNavbar />
        <br />
        <h2 style={{fontFamily:'serif',textAlign:'center',fontSize:'400%',border:'2px solid black',borderRadius:'5px',margin:'0 20% 0 20%',background:'orange',color:'white'}}>Upadate Admin profile</h2>
        <br />
        <div style={{border:'2px solid black',margin:'1% 5% 1% 5%',padding:'2% 1% 2% 10%',background:'white'}}>
        <Row  className="mb-3">
            <Form.Group as={Col} xs={12}> 
                <Form.Label><b>Profile Image</b></Form.Label>
                {flag == false ?
                <>
                <CardActionArea onClick={handlechange}>
                    <img src={'http://localhost:4000/' + data.profile_photo} class="img-responsive" alt={data.profile_photo} />
                </CardActionArea>
                </>
                :
                <>
                    <input accept="image/*" type="file" className="form-control" onChange={(e) => setProfileImage(e.target.value)}/>
                    <Button onClick={() => setFlag(false)}>save profile</Button>
                </> 
                // onChange={(e) => {setThumbnail(e.target.files[0])}}
                }
            </Form.Group>

            <Form.Group as={Col} xs={12}> 
                <Form.Label><b>Email</b></Form.Label>
                <Form.Control type="text"  defaultValue={data.email} 
                onChange={(e) => setEmail(e.target.value)}
                />
            </Form.Group>

            <Form.Group as={Col} xs={12}> 
                <Form.Label><b>FirstName</b></Form.Label>
                <Form.Control type="text" defaultValue={data.first_name} 
                onChange={(e) => setFirstname(e.target.value)}
                /> 
            </Form.Group>

            <Form.Group as={Col} xs={12}> 
                <Form.Label><b>LastName</b></Form.Label>
                <Form.Control type="text" defaultValue={data.last_name} 
                onChange={(e) => setLastname(e.target.value)}
                /> 
            </Form.Group>

            <Form.Group as={Col} xs={12}> 
                <Form.Label><b>Mobile Number</b></Form.Label>
                <Form.Control type="text"  defaultValue={data.mobile_no} 
                onChange={(e) => setMobileno(e.target.value)}
                />
            </Form.Group>

            <Form.Group as={Col} xs={12}> 
                <Form.Label><b>Country</b></Form.Label>
                <Form.Control type="text"  defaultValue={data.country} 
                onChange={(e) => setCountry(e.target.value)}
                />
            </Form.Group>

            <Form.Group as={Col} xs={12}> 
                <Form.Label><b>State</b></Form.Label>
                <Form.Control type="text"  defaultValue={data.state} 
                onChange={(e) => setState(e.target.value)}
                />
            </Form.Group>

            <Form.Group as={Col} xs={12}> 
                <Form.Label><b>District</b></Form.Label>
                <Form.Control type="text"  defaultValue={data.district} 
                onChange={(e) => e.target.value == null ? setDistrict(data.district) : setDistrict(e.target.value)}
                />
            </Form.Group>

            <Form.Group as={Col} xs={12}> 
                <Form.Label><b>City</b></Form.Label>
                <Form.Control type="text"  defaultValue={data.city} 
                onChange={(e) => setCity(e.target.value)}
                />
            </Form.Group>

            <Form.Group as={Col} xs={12}> 
                <Form.Label><b>Area</b></Form.Label>
                <Form.Control type="text"  defaultValue={data.area} 
                onChange={(e) => setArea(e.target.value)}
                />
            </Form.Group>

            <Form.Group as={Col} xs={12}> 
                <Form.Label><b>House No</b></Form.Label>
                <Form.Control type="text"  defaultValue={data.house_no} 
                onChange={(e) => setHouseno(e.target.value)}
                />
            </Form.Group>

            <Form.Group as={Col} xs={12}> 
                <Form.Label><b>Postal Code</b></Form.Label>
                <Form.Control type="text"  defaultValue={data.postal_code} 
                onChange={(e) => setPostalcode(e.target.value)}
                /> 
            </Form.Group>
            <hr />
            <Form.Group as={Col} xs={12}> 
            <button className='btn btn-primary' onClick={() => updateprofile()}>Update</button> 
            '{       }'
            <button className='btn btn-danger'>Cancle</button> 
            </Form.Group>
            </Row>    
        </div>
    </div>
    )

}

export default AdminProfileDetails