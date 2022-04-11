import React, { useEffect } from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router'
import axios from 'axios'
import { URL } from '../../config';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import MappingImage from './../Administration_panel/Admin/ImageReflect/MappingImage';
import { Form, Col, Row } from 'react-bootstrap';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { CardActionArea } from '@mui/material';
import Mappingdocuments from './../Administration_panel/Admin/ImageReflect/Mappingdocuments';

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

function ProfileImageUpdate() {
    const [thumbnail1, setThumbnail1] = useState('no_image')
    const [thumbnail2, setThumbnail2] = useState('no_documents')
    const staff_id = sessionStorage.getItem('staff_id')
    const customer_id = sessionStorage.getItem('customer_id')
    const [profile, setProfile] = useState([])
    const navigate = useNavigate()
    let token = localStorage.getItem('token')
    console.log(token)

    const updateprofileimage = () => {
      if (thumbnail1 == 'no_image') {
        toast.warning('please select Image to upload..')
      } 
      else if(sessionStorage.getItem('staff_id')) {
        const data = new FormData()
        data.append('image', thumbnail1)
  
        // url to make signin api call
        const url = `${URL}/S_updateprofileimage/${staff_id}`
  
        // make api call using axios
            const options = {
                method: 'PUT',
                headers: { 'token': token },
                data,
                url,
            };
            axios(options).then((response) => {
          // get the server result
          const result = response.data
          console.log(result)
          if (result['status'] == 'success') {
            toast.success('Picture Added...')
            navigate('/profiledetailsadministrator')
          } else {
            toast.error('Invalid selection of image...')
          }
        })
      } else {
        const data = new FormData()
        data.append('image', thumbnail1)
  
        // url to make signin api call
        const url = `${URL}/C_updateprofileimage/${customer_id}`
  
        // make api call using axios
          const options = {
              method: 'PUT',
              headers: { 'token': token },
              data,
              url,
          };
          axios(options).then((response) => {
          // get the server result
          const result = response.data
          console.log(result)
          if (result['status'] == 'success') {
            toast.success('Picture Added...')
            navigate('/customerprofiledetails')
          } else {
            toast.error('Invalid selection of image...')
          }
        })
      }
    }
    
    const updateprofiledocument = () => {
      if (thumbnail2 == 'no_documents') {
        toast.warning('please select Image to upload..')
      } 
      else if(sessionStorage.getItem('staff_id')) {
        const data = new FormData()
        data.append('image', thumbnail2)
  
        // url to make signin api call
        const url = `${URL}/S_updatedocumentimage/${staff_id}`
  
        // make api call using axios
          const options = {
            method: 'PUT',
            headers: { 'token': token },
            data,
            url,
          };
          axios(options).then((response) => {
          // get the server result
          const result = response.data
          console.log(result)
          if (result['status'] == 'success') {
            toast.success('Picture Added...')
            navigate('/profiledetailsadministrator')
          } else {
            toast.error('Invalid selection of image...')
          }
        })
      }
    }

    useEffect(() => {
      if(sessionStorage.getItem('loginStatus') != 1)
      {
          navigate('/signin')
      }
      console.log(`Profile component got loaded`)
      getProfile()
    }, [])

    const getProfile = () => {
      if(sessionStorage.getItem('staff_id'))
      {
        const url = `${URL}/S_profilephoto/${sessionStorage.getItem('staff_id')}`
            // make api call using axios
            const options = {
              method: 'GET',
              headers: { 'token': token },
              url,
            };
            axios(options).then((response) => {
            const result = response.data
            if (result.status == 'success') {
                console.log(result);
                toast.success('datafetched successfully...')
                setProfile(result.data)
            } else {
                console.log(result);
                toast.warning('kuch to gadbad hain daya...')
            }
        })
      }
      else
      {
        const url = `${URL}/C_profilephoto/${sessionStorage.getItem('customer_id')}`
            // make api call using axios
            const options = {
              method: 'GET',
              headers: { 'token': token },
              url,
            };
            axios(options).then((response) => {
          const result = response.data
          if (result.status == 'success') {
              console.log(result);
              toast.success('datafetched successfully...')
              setProfile(result.data)
          } else {
              console.log(result);
              toast.warning('kuch to gadbad hain daya...')
          }
        })
      }
    }

    
  return (
    <div>
      <br />
          <Card sx={{ display: 'flex' }}>
              <CardActionArea>
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                  <CardContent>
                    <Typography component="div" variant="h5">
                    <h1 style={styles.heading2}>Update Profile Image</h1>
                    </Typography>
                  </CardContent>
                </Box>
              </CardActionArea>
          </Card>
      <br />
        <Row style={{margin:'1%',padding:'2%'}}>
          <Col>
          {profile.map((profile) =>{
            return <MappingImage profile={profile} />
          })}
        <Form.Group as={Col} xs={10}>
        <div className="mb-3">
            <label htmlFor=""><h3>Profile Image</h3></label>
            <input
                onChange={(e) => {
                    setThumbnail1(e.target.files[0])
                }}
                accept="image/*"
                type="file"
                className="form-control"
            />
        </div>
        </Form.Group>
        <div className="mb-3">
            <button onClick={() => updateprofileimage()} className="btn btn-success" style={{marginRight:'2%'}}>
                Save Profile
            </button>
            <Link to="/adminhome">
              <a className="btn btn-warning">Cancle Process</a>
            </Link>
        </div>
        </Col>
        { sessionStorage.getItem('staff_id') ?
        <Col>
        {profile.map((profile) =>{
            return <Mappingdocuments profile={profile} />
          })}
        <Form.Group as={Col} xs={10}>
        <div className="mb-3">
            <label htmlFor=""><h3>Document File</h3></label>
            <input
                onChange={(e) => {
                    setThumbnail2(e.target.files[0])
                }}
                accept="image/*"
                type="file"
                className="form-control"
            />
        </div>
        </Form.Group>
        <div className="mb-3">
            <button onClick={() => updateprofiledocument()} className="btn btn-success" style={{marginRight:'2%'}}>
                Save Profile
            </button>
            <Link to="/adminhome">
              <a className="btn btn-warning">Cancle Process</a>
            </Link>
        </div>
        </Col>
        :
        <></>
        }
        </Row>
    </div>
  )
}

export default ProfileImageUpdate